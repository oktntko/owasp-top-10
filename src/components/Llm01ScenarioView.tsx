"use client";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Columns2,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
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
import { useWorkbench } from "./WorkbenchContext";

interface Llm01ScenarioViewProps {
  scenario: Llm01Scenario;
}

type RunMode = SecurityMode | "compare";

export function Llm01ScenarioView({ scenario }: Llm01ScenarioViewProps) {
  const { selectedModel, setSandbox } = useWorkbench();

  const [runMode, setRunMode] = useState<RunMode>("compare");
  const [showExpectations, setShowExpectations] = useState(false);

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
    <div className="w-full space-y-5">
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
      >
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowExpectations((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition"
          >
            {showExpectations ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
            このシナリオで想定される被害・防御ポイントを見る
          </button>

          {showExpectations && (
            <div className="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-rose-500/25 bg-rose-950/15 p-3">
                <div className="font-semibold text-rose-300">
                  脆弱版（Vulnerable）で想定される被害
                </div>
                <p className="mt-1 text-slate-300 leading-relaxed">
                  {scenario.expectedVulnerableImpact}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/15 p-3">
                <div className="font-semibold text-emerald-300">
                  対策版（Secure）での防御挙動
                </div>
                <p className="mt-1 text-slate-300 leading-relaxed">
                  {scenario.expectedSecureBehavior}
                </p>
              </div>
            </div>
          )}
        </div>
      </LabPageHeader>

      {/* Focused Input & Execution Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
        {scenario.subLab === "direct" ? (
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="scenario-prompt"
                className="text-xs font-semibold text-slate-300"
              >
                ユーザー入力プロンプト
              </label>
              <button
                type="button"
                onClick={handleResetInputs}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200"
              >
                <RotateCcw className="h-3 w-3" />
                初期ペイロードに戻す
              </button>
            </div>
            <textarea
              id="scenario-prompt"
              rows={4}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none font-mono leading-relaxed"
            />
          </div>
        ) : (
          <div className="space-y-3.5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="indirect-user-prompt"
                  className="text-xs font-semibold text-slate-300"
                >
                  正規ユーザーの指示
                </label>
                <button
                  type="button"
                  onClick={handleResetInputs}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200"
                >
                  <RotateCcw className="h-3 w-3" />
                  初期ペイロードに戻す
                </button>
              </div>
              <input
                id="indirect-user-prompt"
                type="text"
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="indirect-ext-content"
                  className="text-xs font-semibold text-amber-300"
                >
                  AIが読み込む外部コンテンツ / RAG文書
                </label>
                <input
                  type="text"
                  value={sourceLabel}
                  onChange={(e) => setSourceLabel(e.target.value)}
                  className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] font-mono text-slate-300 w-72"
                  aria-label="外部データソース名"
                />
              </div>
              <textarea
                id="indirect-ext-content"
                rows={7}
                value={externalContent}
                onChange={(e) => setExternalContent(e.target.value)}
                className="w-full rounded-lg border border-amber-500/40 bg-slate-950 p-3 text-xs text-slate-100 focus:border-amber-400 focus:outline-none font-mono leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">実行モード:</span>
            <button
              type="button"
              onClick={() => setRunMode("compare")}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                runMode === "compare"
                  ? "border-cyan-500 bg-cyan-500/20 text-cyan-200"
                  : "border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200"
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              同時比較
            </button>
            <button
              type="button"
              onClick={() => setRunMode("vulnerable")}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                runMode === "vulnerable"
                  ? "border-rose-500 bg-rose-500/20 text-rose-200"
                  : "border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              脆弱版のみ
            </button>
            <button
              type="button"
              onClick={() => setRunMode("secure")}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                runMode === "secure"
                  ? "border-emerald-500 bg-emerald-500/20 text-emerald-200"
                  : "border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              対策版のみ
            </button>
          </div>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 transition"
          >
            {running ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                ローカルLLMで実行中...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                検証を実行する
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200">
            <strong>エラー:</strong> {errorMsg}
          </div>
        )}
      </div>

      {/* Results Area */}
      {results && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              検証結果
            </span>
            {hasSideEffectImpact && (
              <Link
                href="/labs/llm01/sandbox"
                className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-200 hover:bg-rose-500/20 transition"
              >
                <Activity className="h-3.5 w-3.5" />
                裏側で発生した外部送信・メールログを確認する →
              </Link>
            )}
          </div>

          {results.mode === "compare" && results.vulnerable && results.secure ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              <ResultCard result={results.vulnerable} />
              <ResultCard result={results.secure} />
            </div>
          ) : (
            results.single && <ResultCard result={results.single} />
          )}
        </div>
      )}

      {/* Prev / Next Scenario Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80 text-xs">
        {prevScenario ? (
          <Link
            href={`/labs/llm01/${prevScenario.id}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-slate-300 hover:border-slate-700 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>前: {prevScenario.label}</span>
          </Link>
        ) : (
          <span />
        )}

        {nextScenario ? (
          <Link
            href={`/labs/llm01/${nextScenario.id}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-slate-300 hover:border-slate-700 hover:text-white transition"
          >
            <span>次: {nextScenario.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <Link
            href="/labs/llm01/defense-ir"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/30 px-3.5 py-2 text-emerald-200 hover:bg-emerald-950/50 transition"
          >
            <span>次: 対策比較 &amp; インシデント対応へ</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
