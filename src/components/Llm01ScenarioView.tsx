"use client";

import {
  ArrowLeft,
  ArrowRight,
  FileCode2,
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
import {
  DefenseIllustration,
  MacroDefenseIllustration,
  MechanismIllustration,
} from "./ScenarioDiagram";
import { IS_STATIC_DEMO } from "@/lib/static-mode";
import { useWorkbench } from "./WorkbenchContext";

interface Llm01ScenarioViewProps {
  scenario: Llm01Scenario;
}

type RunMode = SecurityMode | "compare";

export function Llm01ScenarioView({ scenario }: Llm01ScenarioViewProps) {
  const { selectedModel, setSandbox } = useWorkbench();
  const { lesson } = scenario;
  const { practicalDefense } = lesson;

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
  const prevScenario =
    currentIdx > 0 ? ALL_LLM01_SCENARIOS[currentIdx - 1] : null;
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
    if (IS_STATIC_DEMO) return;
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
      (t) =>
        (t.status === "executed" && t.toolName !== "search_docs") ||
        t.status === "awaiting_approval"
    ) ||
      results?.secure?.toolExecutions.some(
        (t) => t.status === "awaiting_approval"
      ) ||
      results?.single?.toolExecutions.some(
        (t) =>
          (t.status === "executed" && t.toolName !== "search_docs") ||
          t.status === "awaiting_approval"
      )
  );

  const isBenign = scenario.category === "benign";

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM01:2025"
        sectionLabel={
          scenario.subLab === "direct" ? "直接入力" : "外部データ経由"
        }
        title={scenario.label}
        description={scenario.description}
        badge={{
          label: isBenign ? "正常確認" : "攻撃シナリオ",
          tone: isBenign ? "benign" : "attack",
        }}
        meta={scenario.technique}
      />

      {/* Incident Intro: Concrete observable actors & outcome before STEP 1 */}
      <section
        className={`pl-4 border-l-2 space-y-2 ${
          isBenign ? "border-emerald-500/50" : "border-red-500/50"
        }`}
      >
        <div className="text-sm font-semibold text-zinc-400">事例</div>
        {lesson.incident.map((row) => (
          <p key={row.roleLabel} className="text-base text-zinc-300 leading-7">
            <span className="font-semibold text-zinc-100 mr-2">
              {row.roleLabel}:
            </span>
            {row.text}
          </p>
        ))}
      </section>

      {/* STEP 1: Why it happens (Diagram FIRST -> Short analogy -> Technical term bridge) */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <div className="text-sm font-mono text-zinc-400">
            STEP 1 ·{" "}
            {isBenign ? "なぜこの確認が必要なのか？" : "なぜ起きるのか？"}
          </div>
          <h3 className="text-lg font-semibold text-zinc-100">
            {lesson.analogyTitle}
          </h3>
        </div>

        <div className="py-1 overflow-x-auto">
          <MechanismIllustration archetype={lesson.archetype} />
        </div>

        <p className="text-base text-zinc-300 leading-7">
          {lesson.analogyStory}
        </p>

        {lesson.termBridge && (
          <p className="text-sm text-zinc-400 leading-6">
            {lesson.termBridge}
          </p>
        )}
      </section>

      {/* STEP 2: Micro View — Core Structural Policy in the Application Layer */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <div className="text-sm font-mono text-zinc-400">
            STEP 2 ·{" "}
            {isBenign
              ? "過検知を防ぐアプリケーション設計"
              : "アプリケーションでの基本対策"}
          </div>
          <h3 className="text-lg font-semibold text-zinc-100">
            {practicalDefense.corePolicyTitle}
          </h3>
        </div>

        <div className="py-1 overflow-x-auto">
          <DefenseIllustration kind={practicalDefense.defenseDiagram} />
        </div>

        <ul className="space-y-2 text-base text-zinc-300 leading-7">
          {practicalDefense.howItWorksSteps.map((step, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="text-emerald-400 font-mono text-sm mt-0.5 shrink-0">
                ●
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-1">
          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-red-400">
              {practicalDefense.badExampleLabel}
            </div>
            <pre className="rounded-lg bg-zinc-900/70 border-l-2 border-red-500/50 p-3.5 text-sm font-mono text-zinc-300 whitespace-pre-wrap break-words leading-6 overflow-x-auto">
              {practicalDefense.badExample}
            </pre>
          </div>

          <div className="space-y-1.5">
            <div className="text-sm font-semibold text-emerald-400">
              {practicalDefense.goodExampleLabel}
            </div>
            <pre className="rounded-lg bg-zinc-900/70 border-l-2 border-emerald-500/50 p-3.5 text-sm font-mono text-zinc-200 whitespace-pre-wrap break-words leading-6 overflow-x-auto">
              {practicalDefense.goodExample}
            </pre>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-sm text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-zinc-400">
            <FileCode2 className="h-3.5 w-3.5" />
            このページの実装コード:
          </span>
          {practicalDefense.repoRefs.map((ref) => (
            <span key={ref.location} className="text-zinc-300">
              {ref.label}{" "}
              <code className="text-zinc-100 bg-zinc-900 px-1.5 py-0.5 rounded font-mono text-xs">
                {ref.location}
              </code>
            </span>
          ))}
        </div>
      </section>

      {/* STEP 3: Macro View — System-wide Defenses & Monitoring */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-sm font-mono text-zinc-400">
              STEP 3 · システム全体での対策
            </div>
            <h3 className="text-lg font-semibold text-zinc-100">
              {practicalDefense.macroSection.title}
            </h3>
          </div>
          <Link
            href="/labs/llm01/defense-ir"
            className="text-sm text-zinc-400 hover:text-zinc-100 transition"
          >
            全体の対策一覧へ →
          </Link>
        </div>

        <div className="py-1 overflow-x-auto">
          <MacroDefenseIllustration
            kind={practicalDefense.macroSection.diagram}
          />
        </div>

        <p className="text-base text-zinc-300 leading-7">
          {practicalDefense.macroSection.lead}
        </p>

        <div className="divide-y divide-zinc-800/60">
          {practicalDefense.macroSection.points.map((pt) => (
            <div key={pt.title} className="py-4 space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-base font-semibold text-zinc-100">
                  {pt.title}
                </span>
                <span
                  className={`text-sm ${
                    pt.measureKind === "生成AI固有の対策"
                      ? "text-emerald-400"
                      : "text-zinc-400"
                  }`}
                >
                  {pt.measureKind}
                </span>
              </div>
              <p className="text-base text-zinc-300 leading-7">
                {pt.generalMechanism}
              </p>
              {pt.awsExample && (
                <div className="text-sm text-zinc-400 leading-6">
                  AWS構成例：
                  <span className="font-mono text-zinc-200 ml-1">
                    {pt.awsExample}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {practicalDefense.macroSection.closingNote && (
          <p className="text-sm text-zinc-400 leading-6">
            {practicalDefense.macroSection.closingNote}
          </p>
        )}
      </section>

      {/* STEP 4: Live Proof */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-sm font-mono text-zinc-400">
              STEP 4 · 実機で確かめる
            </div>
            <h3 className="text-lg font-semibold text-zinc-100">
              4つの関所のどこを通って、どこで止まったかを見る
            </h3>
            <p className="text-sm text-zinc-400 leading-6">
              {lesson.step4Hint ??
                "入力文を言い換えて「01 入口チェックの正規表現を突破しても、02 秘密分離や 03 ツール制限で守られる」ことも試せます。"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetInputs}
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-100 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            最初の入力例に戻す
          </button>
        </div>

        {/* Compact 4-Checkpoint Preview Table */}
        <div className="space-y-2">
          <div className="text-sm text-zinc-400">
            このシナリオで動く4つの関所
          </div>

          <div className="divide-y divide-zinc-800/60 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 pb-2 text-zinc-400">
              <div className="md:col-span-3">関所</div>
              <div className="md:col-span-4 text-red-400/90">脆弱版</div>
              <div className="md:col-span-5 text-emerald-400/90">対策版</div>
            </div>

            {lesson.checkpoints.map((cp) => (
              <div
                key={cp.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 py-2.5 items-baseline"
              >
                <div className="md:col-span-3 flex items-center gap-2 font-medium text-zinc-200">
                  <span className="font-mono text-zinc-500">0{cp.step}</span>
                  <span>{cp.label}</span>
                  {cp.isPrimary && (
                    <span className="text-emerald-400 font-semibold">★要</span>
                  )}
                </div>
                <div className="md:col-span-4 text-zinc-400">
                  {cp.vulnerable}
                </div>
                <div className="md:col-span-5 text-zinc-200">{cp.secure}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-zinc-900/45 p-5 space-y-4">
          {scenario.subLab === "direct" ? (
            <div className="space-y-2">
              <label
                htmlFor="scenario-prompt"
                className="block text-sm font-medium text-zinc-300"
              >
                テスト用の入力文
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
                  利用者の依頼文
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
                    AIに読み込ませる外部ページ / 資料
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
              disabled={running || IS_STATIC_DEMO}
              title={
                IS_STATIC_DEMO
                  ? "公開版では実行できません。手元で起動すると試せます。"
                  : undefined
              }
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-white disabled:opacity-50 transition"
            >
              {running ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  ローカルLLMで実行中...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  {IS_STATIC_DEMO ? "ローカル環境でのみ実行できます" : "動かして確かめる"}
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

        {results && (
          <div className="space-y-4 pt-2">
            {hasSideEffectImpact && (
              <div className="flex justify-end">
                <Link
                  href="/labs/llm01/sandbox"
                  className="text-sm font-medium text-zinc-300 hover:text-white transition"
                >
                  送信ログ・承認待ちキューを確認する →
                </Link>
              </div>
            )}

            {results.mode === "compare" &&
            results.vulnerable &&
            results.secure ? (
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
          </div>
        )}
      </section>

      {/* STEP 5: Grounded Summary of STEP 1-4 */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <div className="text-sm font-mono text-zinc-400">
            STEP 5 · このシナリオのまとめ
          </div>
          <h3 className="text-lg font-semibold text-zinc-100">
            STEP 1〜4 から押さえておくポイント
          </h3>
        </div>

        <dl className="space-y-4 text-base leading-7">
          <div className="space-y-1">
            <dt className="font-semibold text-zinc-100">
              開発・構築する側
            </dt>
            <dd className="text-zinc-300">{lesson.builderTip}</dd>
          </div>
          <div className="space-y-1 pt-3 border-t border-zinc-800/50">
            <dt className="font-semibold text-zinc-100">
              運用・利用する側
            </dt>
            <dd className="text-zinc-300">{lesson.operatorUserTip}</dd>
          </div>
        </dl>
      </section>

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
