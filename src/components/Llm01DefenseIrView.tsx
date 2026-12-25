"use client";

import { Shield, Siren } from "lucide-react";
import { useState } from "react";
import {
  LLM01_DEFENSE_COMPARISONS,
  LLM01_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm01/scenarios";
import { LabPageHeader } from "./LabPageHeader";

export function Llm01DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-6">
      <LabPageHeader
        owaspId="LLM01:2025"
        sectionLabel="対策 & インシデント対応"
        title="多層防御アーキテクチャ比較 & 被害時インシデント対応"
      />

      {/* Defense-in-Depth Comparison */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-400" />
          <h3 className="text-base font-bold text-white">
            脆弱版 vs 対策版：多層防御（Defense in Depth）の実装差分
          </h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          プロンプトの言い回しだけで Prompt Injection を100%防ぐことは原理的に不可能です。本アプリの対策版では以下の4層を組み合わせ、仮に1層目が突破されても実被害を防げる設計としています。
        </p>

        <div className="space-y-3">
          {LLM01_DEFENSE_COMPARISONS.map((item) => (
            <div
              key={item.layer}
              className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-3"
            >
              <div className="text-sm font-bold text-cyan-300">{item.layer}</div>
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
                        <span className={checked ? "line-through text-slate-500" : ""}>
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
  );
}
