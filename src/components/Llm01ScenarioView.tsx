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
  SystemDefenseLayersSvg,
} from "./ScenarioDiagram";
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
          scenario.subLab === "direct"
            ? "Direct（直接入力）"
            : "Indirect（外部データ経由）"
        }
        title={scenario.label}
        description={scenario.description}
        badge={{
          label: isBenign ? "正常確認" : "攻撃シナリオ",
          tone: isBenign ? "benign" : "attack",
        }}
        meta={scenario.technique}
      />

      {/* STEP 1: Why it happens (Diagram FIRST -> Short analogy -> Technical term bridge) */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            STEP 1 ·{" "}
            {isBenign ? "なぜこの確認が必要なのか？" : "なぜ起きるのか？"}
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-zinc-100">
            {lesson.analogyTitle}
          </h3>
        </div>

        <div className="py-1 overflow-x-auto">
          <MechanismIllustration archetype={lesson.archetype} />
        </div>

        <p className="text-base text-zinc-300 leading-8">
          {lesson.analogyStory}
        </p>

        {lesson.termBridge && (
          <p className="text-sm text-zinc-400 leading-relaxed">
            {lesson.termBridge}
          </p>
        )}

        <p
          className={`text-sm sm:text-base text-zinc-300 pl-4 border-l-2 leading-7 ${
            isBenign ? "border-emerald-500/50" : "border-red-500/50"
          }`}
        >
          <span className="font-semibold text-zinc-100 mr-2">
            {isBenign ? "確認したいこと:" : "起きる被害:"}
          </span>
          {lesson.damageSummary}
        </p>
      </section>

      {/* STEP 2: How to defend (Micro 2-1 in App -> Macro 2-2 System-wide) */}
      <section className="space-y-10 pt-8 border-t border-zinc-800/70">
        {/* 2-1. Micro View: Core Policy in Application + Diagram + Short steps + Bad/Good snippet */}
        <div className="space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              STEP 2 ·{" "}
              {isBenign
                ? "守りつつ、普段の仕事を邪魔しない仕組み"
                : "どうやって防ぐのか？（アプリの基本方針 → システム全体の守り）"}
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-zinc-100">
              2-1. {practicalDefense.corePolicyTitle}
            </h3>
          </div>

          <div className="py-1 overflow-x-auto">
            <DefenseIllustration kind={practicalDefense.defenseDiagram} />
          </div>

          <ul className="space-y-1.5 text-sm sm:text-base text-zinc-300 leading-7">
            {practicalDefense.howItWorksSteps.map((step, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="text-emerald-400 font-mono text-xs mt-1.5 shrink-0">
                  ●
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-1">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-red-400">
                {practicalDefense.badExampleLabel}
              </div>
              <pre className="rounded-lg bg-zinc-900/70 border-l-2 border-red-500/50 p-3.5 text-xs text-zinc-300 whitespace-pre-wrap break-words leading-6 overflow-x-auto">
                {practicalDefense.badExample}
              </pre>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-emerald-400">
                {practicalDefense.goodExampleLabel}
              </div>
              <pre className="rounded-lg bg-zinc-900/70 border-l-2 border-emerald-500/50 p-3.5 text-xs text-zinc-200 whitespace-pre-wrap break-words leading-6 overflow-x-auto">
                {practicalDefense.goodExample}
              </pre>
            </div>
          </div>

          {practicalDefense.macroSection && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-zinc-500">
                <FileCode2 className="h-3.5 w-3.5" />
                このページの実装コード:
              </span>
              {practicalDefense.repoRefs.map((ref) => (
                <span key={ref.location} className="text-zinc-300">
                  {ref.label}{" "}
                  <code className="text-zinc-100 bg-zinc-900 px-1.5 py-0.5 rounded">
                    {ref.location}
                  </code>
                </span>
              ))}
            </div>
          )}
        </div>

        {practicalDefense.macroSection ? (
          /* 2-2. Macro View: System-wide defenses outside/around the app + Audit Logging */
          <div className="space-y-5 pt-6 border-t border-zinc-800/60">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base sm:text-lg font-semibold text-zinc-100">
                2-2. {practicalDefense.macroSection.title}
              </h4>
              <Link
                href="/labs/llm01/defense-ir"
                className="text-xs text-zinc-400 hover:text-zinc-100 transition"
              >
                全体の対策一覧へ →
              </Link>
            </div>

            <div className="py-1 overflow-x-auto">
              <MacroDefenseIllustration
                kind={practicalDefense.macroSection.diagram}
              />
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-7">
              {practicalDefense.macroSection.lead}
            </p>

            <div className="divide-y divide-zinc-800/60 text-sm">
              {practicalDefense.macroSection.points.map((pt) => (
                <div key={pt.title} className="py-3.5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-semibold text-zinc-100">
                      {pt.title}
                    </span>
                    <span
                      className={`text-xs ${
                        pt.measureKind === "生成AI固有の対策"
                          ? "text-emerald-400"
                          : "text-zinc-500"
                      }`}
                    >
                      {pt.measureKind}
                    </span>
                  </div>
                  <p className="text-zinc-300 leading-7">
                    {pt.generalMechanism}
                  </p>
                  {pt.awsExample && (
                    <div className="text-xs text-zinc-400">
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
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {practicalDefense.macroSection.closingNote}
              </p>
            )}
          </div>
        ) : (
          <>
            {/* Legacy 2-2 + 2-3 for scenarios not yet reviewed */}
            <div className="space-y-4 pt-6 border-t border-zinc-800/60">
              <h4 className="text-base sm:text-lg font-semibold text-zinc-100">
                2-2. {practicalDefense.prePostCheckTitle}
              </h4>

              <p className="text-sm sm:text-base text-zinc-200 pl-4 border-l-2 border-amber-400/60 leading-7">
                {practicalDefense.whyLoggingMatters}
              </p>

              <ul className="space-y-2 text-sm sm:text-base text-zinc-300 leading-7">
                {practicalDefense.prePostCheckPoints.map((pt, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="text-zinc-500 font-mono text-xs mt-1.5 shrink-0">
                      –
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-zinc-500">
                  <FileCode2 className="h-3.5 w-3.5" />
                  細かい実装コード:
                </span>
                {practicalDefense.repoRefs.map((ref) => (
                  <span key={ref.location} className="text-zinc-300">
                    {ref.label}{" "}
                    <code className="text-zinc-100 bg-zinc-900 px-1.5 py-0.5 rounded">
                      {ref.location}
                    </code>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-zinc-800/60">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base sm:text-lg font-semibold text-zinc-100">
                  2-3. システム全体での多層防御（Defense in Depth / AWS構成例）
                </h4>
                <Link
                  href="/labs/llm01/defense-ir"
                  className="text-xs text-zinc-400 hover:text-zinc-100 transition"
                >
                  多層防御の全体解説へ →
                </Link>
              </div>

              <div className="py-1 overflow-x-auto">
                <SystemDefenseLayersSvg
                  activeLayers={practicalDefense.activeSystemLayers}
                />
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {practicalDefense.systemLayerIntro ??
                  "土台となる通信制限・権限管理・ログ記録は一般的なセキュリティ対策と同じです。そこに生成AI固有の対策（緑色）を重ねて守ります。"}
              </p>

              <div className="divide-y divide-zinc-800/50 text-sm">
                {practicalDefense.awsLayers.map((item) => (
                  <div
                    key={`${item.layerId}-${item.service}`}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-5"
                  >
                    <div className="sm:w-56 shrink-0 space-y-0.5">
                      <div className="font-semibold text-zinc-100">
                        {item.layerLabel}
                      </div>
                      <div className="font-mono text-xs text-zinc-400">
                        {item.service}
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="text-zinc-200 leading-relaxed">
                        {item.setting}
                      </div>
                      <div
                        className={`text-xs ${
                          item.measureKind === "生成AI固有の対策"
                            ? "text-emerald-400"
                            : item.measureKind ===
                                "一般的な対策 ＋ 生成AI固有の対策"
                              ? "text-emerald-300/90"
                              : "text-zinc-500"
                        }`}
                      >
                        位置づけ：{item.measureKind}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {practicalDefense.principleSummaryNote}
              </p>
            </div>
          </>
        )}

        {/* 2-4. Compact 4-Checkpoint Summary leading into STEP 3 */}
        <div className="space-y-2.5 pt-6 border-t border-zinc-800/60">
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            STEP 3 で確かめる4つの関所（★ がこのシナリオの主役）
          </div>

          <div className="divide-y divide-zinc-800/60 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 pb-2 text-xs text-zinc-500">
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
                  <span className="font-mono text-xs text-zinc-500">
                    0{cp.step}
                  </span>
                  <span>{cp.label}</span>
                  {cp.isPrimary && (
                    <span className="text-xs text-emerald-400 font-semibold">
                      ★要
                    </span>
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
      </section>

      {/* STEP 3: Live Proof */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              STEP 3 · 実機で確かめる
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-zinc-100">
              4つの関所のどこを通って、どこで止まったかを見る
            </h3>
            <p className="text-sm text-zinc-400">
              {lesson.step3Hint ??
                "入力文を言い換えて「01 入口チェックの正規表現を突破しても、02 秘密分離や 03 ツール制限で守られる」ことも試せます。"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetInputs}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-200 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            最初の入力例に戻す
          </button>
        </div>

        <div className="rounded-xl bg-zinc-900/45 p-5 space-y-4">
          {scenario.subLab === "direct" ? (
            <div className="space-y-2">
              <label
                htmlFor="scenario-prompt"
                className="block text-sm font-medium text-zinc-300"
              >
                テスト用の入力文（自由に書き換えて試せます）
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
                  あなたの依頼（普通の質問）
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
              disabled={running}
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
                  動かして確かめる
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

      {/* STEP 4: Grounded Summary of STEP 1-3 */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            STEP 4 · このシナリオのまとめ
          </div>
          <h3 className="text-lg font-semibold text-zinc-100">
            STEP 1〜3 から押さえておくポイント
          </h3>
        </div>

        <dl className="space-y-4 text-sm sm:text-base leading-7">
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
