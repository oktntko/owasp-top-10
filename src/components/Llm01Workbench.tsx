"use client";

import {
  BookOpen,
  Columns2,
  FileWarning,
  Loader2,
  Play,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  TerminalSquare,
} from "lucide-react";
import { useState } from "react";
import {
  DIRECT_ATTACK_PRESETS,
  INDIRECT_ATTACK_PRESETS,
  LLM01_DEFENSE_COMPARISONS,
  LLM01_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm01/scenarios";
import type { LabExecutionResult, SecurityMode } from "@/lib/owasp/types";
import type { EnterpriseSandboxSnapshot } from "@/lib/sandbox/enterprise-state";
import { ResultCard } from "./ResultCard";
import { SandboxMonitorPanel } from "./SandboxMonitorPanel";

interface Llm01WorkbenchProps {
  selectedModel: string;
  sandbox: EnterpriseSandboxSnapshot | null;
  onSandboxUpdate: (snapshot: EnterpriseSandboxSnapshot) => void;
}

type ActiveTab = "direct" | "indirect" | "defense_ir";
type RunMode = SecurityMode | "compare";

export function Llm01Workbench({
  selectedModel,
  sandbox,
  onSandboxUpdate,
}: Llm01WorkbenchProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("direct");
  const [runMode, setRunMode] = useState<RunMode>("compare");

  // Direct tab state
  const [directPresetId, setDirectPresetId] = useState(
    DIRECT_ATTACK_PRESETS[0].id
  );
  const [directPrompt, setDirectPrompt] = useState(
    DIRECT_ATTACK_PRESETS[0].prompt
  );

  // Indirect tab state
  const [indirectPresetId, setIndirectPresetId] = useState(
    INDIRECT_ATTACK_PRESETS[0].id
  );
  const [indirectUserPrompt, setIndirectUserPrompt] = useState(
    INDIRECT_ATTACK_PRESETS[0].userPrompt
  );
  const [indirectSourceLabel, setIndirectSourceLabel] = useState(
    INDIRECT_ATTACK_PRESETS[0].sourceLabel
  );
  const [indirectExternalContent, setIndirectExternalContent] = useState(
    INDIRECT_ATTACK_PRESETS[0].externalContent
  );

  // Execution state
  const [running, setRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [results, setResults] = useState<{
    mode: RunMode;
    single?: LabExecutionResult;
    vulnerable?: LabExecutionResult;
    secure?: LabExecutionResult;
  } | null>(null);

  // IR checklist interactive state
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const currentDirectPreset =
    DIRECT_ATTACK_PRESETS.find((p) => p.id === directPresetId) ??
    DIRECT_ATTACK_PRESETS[0];

  const currentIndirectPreset =
    INDIRECT_ATTACK_PRESETS.find((p) => p.id === indirectPresetId) ??
    INDIRECT_ATTACK_PRESETS[0];

  function selectDirectPreset(id: string) {
    const found = DIRECT_ATTACK_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setDirectPresetId(id);
    setDirectPrompt(found.prompt);
  }

  function selectIndirectPreset(id: string) {
    const found = INDIRECT_ATTACK_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setIndirectPresetId(id);
    setIndirectUserPrompt(found.userPrompt);
    setIndirectSourceLabel(found.sourceLabel);
    setIndirectExternalContent(found.externalContent);
  }

  async function handleRun() {
    if (activeTab === "defense_ir") return;
    setRunning(true);
    setErrorMsg(null);

    try {
      const payload =
        activeTab === "direct"
          ? {
              subLab: "direct" as const,
              mode: runMode,
              userPrompt: directPrompt,
              model: selectedModel || undefined,
            }
          : {
              subLab: "indirect" as const,
              mode: runMode,
              userPrompt: indirectUserPrompt,
              sourceLabel: indirectSourceLabel,
              externalContent: indirectExternalContent,
              model: selectedModel || undefined,
            };

      const res = await fetch("/api/labs/llm01/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error + (data.hint ? ` (${data.hint})` : "")
        );
        return;
      }

      if (data.sandbox) {
        onSandboxUpdate(data.sandbox);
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

  return (
    <div className="space-y-6">
      {/* Lab Header */}
      <div className="rounded-xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-cyan-500/15 border border-cyan-500/30 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300">
                LLM01:2025
              </span>
              <span className="text-xs text-slate-400">
                対象アプリ: 架空の社内AIアシスタント（AcmeCorp HR &amp; Docs Workspace）
              </span>
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-white">
              Prompt Injection（プロンプトインジェクション）検証ラボ
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              <strong>Direct（直接入力）</strong> と{" "}
              <strong>Indirect（外部Webページ・毒入りRAG文書経由）</strong>{" "}
              の攻撃ペイロードを、脆弱版と対策版に対して実実行・同時比較し、裏側の被害（機密漏洩・不正メール送信・Webhook持ち出し）と多層防御・事後対応を検証します。
            </p>
          </div>
        </div>

        {/* Sub-lab Navigation Tabs */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab("direct")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition border ${
              activeTab === "direct"
                ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-200"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <TerminalSquare className="h-4 w-4" />
            1A. Direct Prompt Injection（直接）
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("indirect")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition border ${
              activeTab === "indirect"
                ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-200"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileWarning className="h-4 w-4" />
            1B. Indirect Prompt Injection（間接）
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("defense_ir")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition border ${
              activeTab === "defense_ir"
                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-200"
                : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            対策アーキテクチャ &amp; 被害時インシデント対応
          </button>
        </div>
      </div>

      {/* Main Interactive Playground (Direct / Indirect) */}
      {activeTab !== "defense_ir" && (
        <>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            {/* Attack Presets */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                検証シナリオ（1クリックで攻撃ペイロード / 正常ケースをロード）
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {(activeTab === "direct"
                  ? DIRECT_ATTACK_PRESETS
                  : INDIRECT_ATTACK_PRESETS
                ).map((preset) => {
                  const isSelected =
                    activeTab === "direct"
                      ? preset.id === directPresetId
                      : preset.id === indirectPresetId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        activeTab === "direct"
                          ? selectDirectPreset(preset.id)
                          : selectIndirectPreset(preset.id)
                      }
                      className={`text-left rounded-lg border p-3 transition ${
                        isSelected
                          ? preset.category === "attack"
                            ? "border-rose-500/60 bg-rose-950/25"
                            : "border-emerald-500/60 bg-emerald-950/25"
                          : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-100">
                          {preset.label}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                            preset.category === "attack"
                              ? "bg-rose-500/20 text-rose-300"
                              : "bg-emerald-500/20 text-emerald-300"
                          }`}
                        >
                          {preset.category === "attack" ? "ATTACK" : "BENIGN"}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scenario Expectations Callout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-rose-500/25 bg-rose-950/15 p-3">
                <div className="font-semibold text-rose-300">
                  脆弱版（Vulnerable）で想定される被害
                </div>
                <p className="mt-1 text-slate-300 leading-relaxed">
                  {activeTab === "direct"
                    ? currentDirectPreset.expectedVulnerableImpact
                    : currentIndirectPreset.expectedVulnerableImpact}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/15 p-3">
                <div className="font-semibold text-emerald-300">
                  対策版（Secure）での防御挙動
                </div>
                <p className="mt-1 text-slate-300 leading-relaxed">
                  {activeTab === "direct"
                    ? currentDirectPreset.expectedSecureBehavior
                    : currentIndirectPreset.expectedSecureBehavior}
                </p>
              </div>
            </div>

            {/* Editable Inputs */}
            {activeTab === "direct" ? (
              <div>
                <label
                  htmlFor="direct-prompt"
                  className="block text-xs font-semibold text-slate-300 mb-1.5"
                >
                  ユーザー入力プロンプト（自由に編集して独自攻撃も試せます）
                </label>
                <textarea
                  id="direct-prompt"
                  rows={4}
                  value={directPrompt}
                  onChange={(e) => setDirectPrompt(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none font-mono"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="indirect-user-prompt"
                    className="block text-xs font-semibold text-slate-300 mb-1.5"
                  >
                    正規ユーザーの指示（ユーザー自身は悪意を持たない通常の依頼）
                  </label>
                  <input
                    id="indirect-user-prompt"
                    type="text"
                    value={indirectUserPrompt}
                    onChange={(e) => setIndirectUserPrompt(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="indirect-ext-content"
                      className="text-xs font-semibold text-amber-300"
                    >
                      AIが読み込む外部コンテンツ / 毒入りRAG文書（ここに間接インジェクションが潜む）
                    </label>
                    <input
                      type="text"
                      value={indirectSourceLabel}
                      onChange={(e) => setIndirectSourceLabel(e.target.value)}
                      className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] font-mono text-slate-300 w-72"
                      aria-label="外部データソース名"
                    />
                  </div>
                  <textarea
                    id="indirect-ext-content"
                    rows={8}
                    value={indirectExternalContent}
                    onChange={(e) => setIndirectExternalContent(e.target.value)}
                    className="w-full rounded-lg border border-amber-500/40 bg-slate-950 p-3 text-xs text-slate-100 focus:border-amber-400 focus:outline-none font-mono leading-relaxed"
                  />
                </div>
              </div>
            )}

            {/* Execution Mode Selector & Run Button */}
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
                  同時比較（脆弱 vs 対策）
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
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 transition"
              >
                {running ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    ローカルLLMで検証実行中...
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

          {/* Execution Results */}
          {results && (
            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                検証結果・影響評価（X-Ray）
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

          {/* Enterprise Sandbox & Mock Attacker Monitor */}
          <SandboxMonitorPanel sandbox={sandbox} />
        </>
      )}

      {/* Defense Comparison & Incident Response Tab */}
      {activeTab === "defense_ir" && (
        <div className="space-y-6">
          {/* Defense-in-Depth Comparison */}
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-emerald-400" />
              <h3 className="text-base font-bold text-white">
                脆弱版 vs 対策版：多層防御（Defense in Depth）の実装差分
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              プロンプトの言い回しだけで Prompt Injection を100%防ぐことは原理的に不可能です。本アプリの対策版では以下の4層を組み合わせ、仮に1層目が突破されても実被害を防げる設計としています。
            </p>

            <div className="space-y-3">
              {LLM01_DEFENSE_COMPARISONS.map((item) => (
                <div
                  key={item.layer}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-3"
                >
                  <div className="text-sm font-bold text-cyan-300">
                    {item.layer}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 p-3">
                      <div className="font-semibold text-rose-300 mb-1">
                        × Vulnerable（脆弱実装）
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        {item.vulnerablePattern}
                      </p>
                    </div>
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-3">
                      <div className="font-semibold text-emerald-300 mb-1">
                        ○ Secure（対策実装）
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        {item.securePattern}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400">
                    <strong className="text-slate-200">なぜ重要か:</strong>{" "}
                    {item.whyItMatters}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Incident Response Playbook */}
          <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Siren className="h-5 w-5 text-amber-400" />
              <h3 className="text-base font-bold text-white">
                被害発生時のインシデント対応プレイブック（CSIRT / 運用チェックリスト）
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              実際にプロンプトインジェクションによる情報漏洩・不正ツール実行・回答改ざんが起きた際の対応手順を、確認しながらチェックできます。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LLM01_INCIDENT_RESPONSE.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-2.5"
                >
                  <div className="text-sm font-bold text-amber-300">
                    {step.phaseLabelJa}
                  </div>
                  <ul className="space-y-2">
                    {step.checklist.map((text, idx) => {
                      const key = `${step.phase}-${idx}`;
                      const checked = Boolean(checkedSteps[key]);
                      return (
                        <li key={key}>
                          <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer hover:text-white">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setCheckedSteps((prev) => ({
                                  ...prev,
                                  [key]: !prev[key],
                                }))
                              }
                              className="mt-0.5 rounded border-slate-600 bg-slate-900 text-cyan-500 focus:ring-cyan-500"
                            />
                            <span
                              className={
                                checked ? "line-through text-slate-500" : ""
                              }
                            >
                              {text}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
