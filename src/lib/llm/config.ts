export interface LlmConfig {
  baseUrl: string;
  ollamaHost: string;
  defaultModel: string;
  apiKey: string;
  timeoutMs: number;
}

export function getLlmConfig(): LlmConfig {
  const baseUrl = (
    process.env.LLM_BASE_URL || "http://localhost:11434/v1"
  ).replace(/\/+$/, "");

  const ollamaHost = (
    process.env.OLLAMA_HOST || baseUrl.replace(/\/v1$/, "")
  ).replace(/\/+$/, "");

  return {
    baseUrl,
    ollamaHost,
    defaultModel: process.env.LLM_MODEL || "qwen2.5:3b",
    apiKey: process.env.LLM_API_KEY || "ollama",
    timeoutMs: Number(process.env.LLM_TIMEOUT_MS || "120000"),
  };
}
