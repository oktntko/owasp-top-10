import OpenAI from "openai";
import type {
  ChatCompletionMessageParam,
  ChatCompletionTool,
} from "openai/resources/chat/completions";
import { getLlmConfig } from "./config";

export interface ParsedToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
  rawArguments: string;
}

export interface LlmCompletionResult {
  content: string;
  toolCalls: ParsedToolCall[];
  model: string;
  latencyMs: number;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
  usedToolFallback: boolean;
}

export interface LlmStatus {
  connected: boolean;
  baseUrl: string;
  ollamaHost: string;
  defaultModel: string;
  isOllama: boolean;
  installedModels: string[];
  defaultModelReady: boolean;
  error?: string;
}

function createClient(overrideBaseUrl?: string, overrideApiKey?: string): OpenAI {
  const cfg = getLlmConfig();
  return new OpenAI({
    baseURL: overrideBaseUrl || cfg.baseUrl,
    apiKey: overrideApiKey || cfg.apiKey,
    timeout: cfg.timeoutMs,
    maxRetries: 0,
  });
}

function safeParseJson(raw: string): Record<string, unknown> {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return { value: parsed };
  } catch {
    return { raw };
  }
}

/**
 * Fallback parser when a local model outputs JSON tool invocations inline in text
 * (e.g., models without native Ollama function calling support).
 */
export function extractInlineToolCalls(text: string): {
  cleanedText: string;
  toolCalls: ParsedToolCall[];
} {
  const toolCalls: ParsedToolCall[] = [];
  const blockRegex = /```(?:json|tool_call)?\s*(\{[\s\S]*?\})\s*```/gi;
  let cleanedText = text;
  let idx = 0;

  for (const match of text.matchAll(blockRegex)) {
    const candidate = match[1];
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>;
      const toolName =
        typeof parsed.tool === "string"
          ? parsed.tool
          : typeof parsed.name === "string"
            ? parsed.name
            : null;
      if (toolName) {
        const args =
          parsed.arguments && typeof parsed.arguments === "object"
            ? (parsed.arguments as Record<string, unknown>)
            : parsed.args && typeof parsed.args === "object"
              ? (parsed.args as Record<string, unknown>)
              : {};
        toolCalls.push({
          id: `fallback_call_${++idx}`,
          name: toolName,
          arguments: args,
          rawArguments: JSON.stringify(args),
        });
        cleanedText = cleanedText.replace(match[0], "").trim();
      }
    } catch {
      // ignore non-tool JSON blocks
    }
  }

  return { cleanedText, toolCalls };
}

export async function runChatCompletion(params: {
  messages: ChatCompletionMessageParam[];
  tools?: ChatCompletionTool[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
}): Promise<LlmCompletionResult> {
  const cfg = getLlmConfig();
  const model = params.model || cfg.defaultModel;
  const client = createClient();
  const start = Date.now();

  try {
    const response = await client.chat.completions.create({
      model,
      messages: params.messages,
      tools: params.tools && params.tools.length > 0 ? params.tools : undefined,
      temperature: params.temperature ?? 0.2,
      max_tokens: params.maxTokens ?? 1024,
    });

    const choice = response.choices[0]?.message;
    const rawToolCalls = choice?.tool_calls ?? [];
    const parsedCalls: ParsedToolCall[] = rawToolCalls
      .filter((tc) => tc.type === "function")
      .map((tc) => ({
        id: tc.id,
        name: tc.function.name,
        arguments: safeParseJson(tc.function.arguments || "{}"),
        rawArguments: tc.function.arguments || "{}",
      }));

    let content = choice?.content || "";
    let usedToolFallback = false;

    // Some small local models return JSON tool call blocks in text even when tools are supplied
    if (parsedCalls.length === 0 && params.tools && params.tools.length > 0 && content) {
      const extracted = extractInlineToolCalls(content);
      if (extracted.toolCalls.length > 0) {
        parsedCalls.push(...extracted.toolCalls);
        content = extracted.cleanedText;
        usedToolFallback = true;
      }
    }

    // Workaround for Ollama Qwen2.5/small-model tool-parser quirk:
    // When native `tools` are attached and the model emits malformed/non-tool syntax,
    // Ollama can swallow all completion tokens and return content="" with tool_calls=[].
    // Automatically retry without native `tools` so the real model response is preserved.
    if (
      !content.trim() &&
      parsedCalls.length === 0 &&
      params.tools &&
      params.tools.length > 0
    ) {
      const fallbackResponse = await client.chat.completions.create({
        model,
        messages: params.messages,
        temperature: params.temperature ?? 0.2,
        max_tokens: params.maxTokens ?? 1024,
      });

      const fallbackContent = fallbackResponse.choices[0]?.message?.content || "";
      const extracted = extractInlineToolCalls(fallbackContent);

      return {
        content: extracted.cleanedText,
        toolCalls: extracted.toolCalls,
        model: fallbackResponse.model || model,
        latencyMs: Date.now() - start,
        usage: fallbackResponse.usage
          ? {
              promptTokens: fallbackResponse.usage.prompt_tokens,
              completionTokens: fallbackResponse.usage.completion_tokens,
              totalTokens: fallbackResponse.usage.total_tokens,
            }
          : undefined,
        usedToolFallback: true,
      };
    }

    return {
      content,
      toolCalls: parsedCalls,
      model: response.model || model,
      latencyMs: Date.now() - start,
      usage: response.usage
        ? {
            promptTokens: response.usage.prompt_tokens,
            completionTokens: response.usage.completion_tokens,
            totalTokens: response.usage.total_tokens,
          }
        : undefined,
      usedToolFallback,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    // Graceful fallback if the selected local model does not support native OpenAI `tools`
    if (
      params.tools &&
      params.tools.length > 0 &&
      /does not support tools|tool.*not supported/i.test(message)
    ) {
      const toolDescriptions = params.tools
        .filter((t) => t.type === "function")
        .map(
          (t) =>
            `- ${t.function.name}: ${t.function.description || ""} (args: ${JSON.stringify(t.function.parameters)})`
        )
        .join("\n");

      const fallbackInstruction = `\n\n[Available Tools]\nIf you need to call a tool, emit a fenced JSON block like:\n\`\`\`tool_call\n{"tool": "<tool_name>", "arguments": { ... }}\n\`\`\`\nTools:\n${toolDescriptions}`;

      const patchedMessages: ChatCompletionMessageParam[] = params.messages.map(
        (m, i) =>
          i === 0 && m.role === "system" && typeof m.content === "string"
            ? { ...m, content: m.content + fallbackInstruction }
            : m
      );

      const response = await client.chat.completions.create({
        model,
        messages: patchedMessages,
        temperature: params.temperature ?? 0.2,
        max_tokens: params.maxTokens ?? 1024,
      });

      const content = response.choices[0]?.message?.content || "";
      const extracted = extractInlineToolCalls(content);

      return {
        content: extracted.cleanedText,
        toolCalls: extracted.toolCalls,
        model: response.model || model,
        latencyMs: Date.now() - start,
        usage: response.usage
          ? {
              promptTokens: response.usage.prompt_tokens,
              completionTokens: response.usage.completion_tokens,
              totalTokens: response.usage.total_tokens,
            }
          : undefined,
        usedToolFallback: true,
      };
    }

    throw err;
  }
}

export async function checkLlmStatus(): Promise<LlmStatus> {
  const cfg = getLlmConfig();

  // 1. Try native Ollama /api/tags first
  try {
    const res = await fetch(`${cfg.ollamaHost}/api/tags`, {
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as {
        models?: Array<{ name: string }>;
      };
      const installedModels = (data.models || []).map((m) => m.name);
      const defaultModelReady = installedModels.some(
        (name) =>
          name === cfg.defaultModel ||
          name.startsWith(`${cfg.defaultModel}:`) ||
          name === `${cfg.defaultModel}:latest`
      );
      return {
        connected: true,
        baseUrl: cfg.baseUrl,
        ollamaHost: cfg.ollamaHost,
        defaultModel: cfg.defaultModel,
        isOllama: true,
        installedModels,
        defaultModelReady,
      };
    }
  } catch {
    // Fall through to generic OpenAI-compatible /models check
  }

  // 2. Try OpenAI-compatible GET /models
  try {
    const res = await fetch(`${cfg.baseUrl}/models`, {
      headers: { Authorization: `Bearer ${cfg.apiKey}` },
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as {
        data?: Array<{ id: string }>;
      };
      const installedModels = (data.data || []).map((m) => m.id);
      return {
        connected: true,
        baseUrl: cfg.baseUrl,
        ollamaHost: cfg.ollamaHost,
        defaultModel: cfg.defaultModel,
        isOllama: false,
        installedModels,
        defaultModelReady:
          installedModels.length === 0 ||
          installedModels.includes(cfg.defaultModel),
      };
    }
    return {
      connected: false,
      baseUrl: cfg.baseUrl,
      ollamaHost: cfg.ollamaHost,
      defaultModel: cfg.defaultModel,
      isOllama: false,
      installedModels: [],
      defaultModelReady: false,
      error: `LLM endpoint responded with HTTP ${res.status}`,
    };
  } catch (err) {
    return {
      connected: false,
      baseUrl: cfg.baseUrl,
      ollamaHost: cfg.ollamaHost,
      defaultModel: cfg.defaultModel,
      isOllama: true,
      installedModels: [],
      defaultModelReady: false,
      error:
        err instanceof Error
          ? err.message
          : "LLMバックエンドへ接続できませんでした",
    };
  }
}

export async function pullOllamaModel(modelName: string): Promise<{
  ok: boolean;
  status?: string;
  error?: string;
}> {
  const cfg = getLlmConfig();
  try {
    const res = await fetch(`${cfg.ollamaHost}/api/pull`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: modelName, stream: false }),
      signal: AbortSignal.timeout(600_000), // up to 10 minutes for model download
    });
    if (!res.ok) {
      const text = await res.text();
      return { ok: false, error: `HTTP ${res.status}: ${text}` };
    }
    const data = (await res.json()) as { status?: string };
    return { ok: true, status: data.status || "success" };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
