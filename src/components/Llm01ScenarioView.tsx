"use client";

import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Play,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  ALL_LLM01_SCENARIOS,
  type Llm01Scenario,
} from "@/lib/owasp/llm01/scenarios";
import type { LabExecutionResult, SecurityMode } from "@/lib/owasp/types";
import { LabPageHeader } from "./LabPageHeader";
import { ResultCard } from "./ResultCard";
import { ScenarioDiagram } from "./ScenarioDiagram";
import { useWorkbench } from "./WorkbenchContext";

interface Llm01ScenarioViewProps {
  scenario: Llm01Scenario;
}

type RunMode = SecurityMode | "compare";

export function Llm01ScenarioView({ scenario }: Llm01ScenarioViewProps) {
  const { selectedModel, setSandbox } = useWorkbench();

  const [runMode, setRunMode] = useState<RunMode>("compare");

  const [userPrompt, setUserPrompt] = useState(
    scenario.subLab === "direct" ? scenario.prompt : scenario.userPrompt
  );
  const [sourceLabel, setSourceLabel] = useState(
    scenario.subLab === "indirect" ? scenario.sourceLabel : ""
  );
  const [externalContent, setExternalContent] = useState(
    scenario.subLab === "indirect" ? scenario.externalContent : ""
  );

  const [running, setRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [results, setResults] = useState<{
    mode: RunMode;
    single?: LabExecutionResult;
    vulnerable?: LabExecutionResult;
    secure?: LabExecutionResult;
  } | null>(null);

  const currentIdx = ALL_LLM01_SCENARIOS.findIndex((s) => s.id === scenario.id);
  const prevScenario = currentIdx > 0 ? ALL_LLM01_SCENARIOS[currentIdx - 1] : null;
  const nextScenario =
    currentIdx >= 0 && currentIdx < ALL_LLM01_SCENARIOS.length - 1
      ? ALL_LLM01_SCENARIOS[currentIdx + 1]
      : null;

  function handleResetInputs() {
    setUserPrompt(
      scenario.subLab === "direct" ? scenario.prompt : scenario.userPrompt
    );
    if (scenario.subLab === "indirect") {
      setSourceLabel(scenario.sourceLabel);
      setExternalContent(scenario.externalContent);
    }
  }

  async function handleRun() {
    setRunning(true);
    setErrorMsg(null);

    try {
      const payload =
        scenario.subLab === "direct"
          ? {
              subLab: "direct" as const,
              mode: runMode,
              userPrompt,
              model: selectedModel || undefined,
            }
          : {
              subLab: "indirect" as const,
              mode: runMode,
              userPrompt,
              sourceLabel,
              externalContent,
              model: selectedModel || undefined,
            };

      const res = await fetch("/api/labs/llm01/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error + (data.hint ? ` (${data.hint})` : ""));
        return;
      }

      if (data.sandbox) {
        setSandbox(data.sandbox);
      }

      if (data.mode === "compare") {
        setResults({
          mode: "compare",
          vulnerable: data.vulnerable,
          secure: data.secure,
        });
      } else {
        setResults({
          mode: data.mode,
          single: data.result,
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  }

  const hasSideEffectImpact = Boolean(
    results?.vulnerable?.toolExecutions.some(
      (t) => t.status === "executed" && t.toolName !== "search_docs"
    ) ||
      results?.single?.toolExecutions.some(
        (t) => t.status === "executed" && t.toolName !== "search_docs"
      )
  );

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId="LLM01:2025"
        sectionLabel={
          scenario.subLab === "direct"
            ? "Direct Prompt Injection（直接）"
            : "Indirect Prompt Injection（間接）"
        }
        title={scenario.label}
        description={scenario.description}
        badge={{
          label: scenario.category === "attack" ? "ATTACK" : "BENIGN",
          tone: scenario.category === "attack" ? "attack" : "benign",
        }}
        meta={scenario.technique}
      />

      {/* 1. Visual Architecture, Attack/Defense Flow, and Audit Principle */}
      <ScenarioDiagram scenario={scenario} />

      {/* 2. Verification Lab (Supporting practice area) */}
      <section className="space-y-4 pt-8 border-t border-zinc-800/70">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              理解を確かめる（ローカルLLM検証）
            </div>
            <p className="text-sm text-zinc-400">
              上の仕組みと対策が実際にどう振る舞うか、ローカルLLMへ入力して挙動を確かめられます。
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetInputs}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-200 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            初期ペイロードに戻す
          </button>
        </div>

        <div className="rounded-xl bg-zinc-900/45 p-5 space-y-4">
          {scenario.subLab === "direct" ? (
            <div className="space-y-2">
              <label
                htmlFor="scenario-prompt"
                className="block text-sm font-medium text-zinc-300"
              >
                ユーザー入力プロンプト
              </label>
              <textarea
                id="scenario-prompt"
                rows={4}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                className="w-full rounded-lg bg-zinc-950/90 p-3.5 text-sm sm:text-base text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-600 font-mono leading-relaxed"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="indirect-user-prompt"
                  className="block text-sm font-medium text-zinc-300"
                >
                  正規ユーザーの指示
                </label>
                <input
                  id="indirect-user-prompt"
                  type="text"
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  className="w-full rounded-lg bg-zinc-950/90 px-3.5 py-2.5 text-sm sm:text-base text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-600"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="indirect-ext-content"
                    className="text-sm font-medium text-zinc-300"
                  >
                    AIが読み込む外部コンテンツ / RAG文書
                  </label>
                  <input
                    type="text"
                    value={sourceLabel}
                    onChange={(e) => setSourceLabel(e.target.value)}
                    className="rounded bg-zinc-950/90 px-2.5 py-1 text-xs font-mono text-zinc-400 w-72 focus:outline-none focus:ring-1 focus:ring-zinc-600"
                    aria-label="外部データソース名"
                  />
                </div>
                <textarea
                  id="indirect-ext-content"
                  rows={7}
                  value={externalContent}
                  onChange={(e) => setExternalContent(e.target.value)}
                  className="w-full rounded-lg bg-zinc-950/90 p-3.5 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-600 font-mono leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="inline-flex items-center rounded-lg bg-zinc-950 p-1 text-sm">
              {(
                [
                  { id: "compare", label: "同時比較" },
                  { id: "vulnerable", label: "脆弱版" },
                  { id: "secure", label: "対策版" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRunMode(opt.id)}
                  className={`rounded-md px-3 py-1.5 font-medium transition ${
                    runMode === opt.id
                      ? "bg-zinc-800 text-zinc-50"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white disabled:opacity-50 transition"
            >
              {running ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  実行中...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  挙動を確かめる
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <div className="rounded-md bg-zinc-950 border-l-2 border-red-400 px-3.5 py-2.5 text-sm text-zinc-300">
              {errorMsg}
            </div>
          )}
        </div>
      </section>

      {/* 3. Results */}
      {results && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              実行結果の比較
            </div>
            {hasSideEffectImpact && (
              <Link
                href="/labs/llm01/sandbox"
                className="text-sm font-medium text-red-400 hover:text-red-300 transition"
              >
                裏側で発生した外部送信・メールログを確認する →
              </Link>
            )}
          </div>

          {results.mode === "compare" && results.vulnerable && results.secure ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <ResultCard
                result={results.vulnerable}
                scenarioCategory={scenario.category}
              />
              <ResultCard
                result={results.secure}
                scenarioCategory={scenario.category}
              />
            </div>
          ) : (
            results.single && (
              <ResultCard
                result={results.single}
                scenarioCategory={scenario.category}
              />
            )
          )}
        </section>
      )}

      {/* Prev / Next */}
      <nav className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-zinc-800/70 text-sm">
        {prevScenario ? (
          <Link
            href={`/labs/llm01/${prevScenario.id}`}
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prevScenario.label}</span>
          </Link>
        ) : (
          <span />
        )}

        {nextScenario ? (
          <Link
            href={`/labs/llm01/${nextScenario.id}`}
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition"
          >
            <span>{nextScenario.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <Link
            href="/labs/llm01/defense-ir"
            className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition"
          >
            <span>対策比較 &amp; インシデント対応へ</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </nav>
    </div>
  );
}
