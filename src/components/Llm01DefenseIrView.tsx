"use client";

import { useState } from "react";
import {
  LLM01_DEFENSE_COMPARISONS,
  LLM01_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm01/scenarios";
import { LabPageHeader } from "./LabPageHeader";

export function Llm01DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-10">
      <LabPageHeader
        owaspId="LLM01:2025"
        sectionLabel="対策 & インシデント対応"
        title="多層防御アーキテクチャ比較 & 被害時インシデント対応"
        description="プロンプトの言い回しだけでは防げないため、設計分離・境界隔離・最小権限・出力DLPと監査ログの4層で守ります。"
      />

      {/* Defense-in-Depth Comparison */}
      <section className="space-y-6">
        <h3 className="text-base font-semibold text-zinc-200">
          脆弱版 vs 対策版（4層防御の差分）
        </h3>

        <div className="divide-y divide-zinc-800/70">
          {LLM01_DEFENSE_COMPARISONS.map((item) => (
            <div key={item.layer} className="py-6 first:pt-0 space-y-3.5">
              <div className="text-base font-semibold text-zinc-100">
                {item.layer}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="pl-3.5 border-l-2 border-red-500/50 space-y-1.5">
                  <div className="font-medium text-red-400">脆弱実装</div>
                  <p className="text-zinc-300 leading-7">
                    {item.vulnerablePattern}
                  </p>
                </div>
                <div className="pl-3.5 border-l-2 border-emerald-500/50 space-y-1.5">
                  <div className="font-medium text-emerald-400">対策実装</div>
                  <p className="text-zinc-200 leading-7">
                    {item.securePattern}
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                理由: {item.whyItMatters}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Incident Response Playbook */}
      <section className="space-y-5 pt-6 border-t border-zinc-800/70">
        <div className="space-y-1.5">
          <h3 className="text-base font-semibold text-zinc-200">
            被害発生時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400">
            情報漏洩・不正ツール実行・回答改ざんが起きた際の CSIRT 対応手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM01_INCIDENT_RESPONSE.map((step) => (
            <div
              key={step.phase}
              className="rounded-xl bg-zinc-900/50 p-5 space-y-3.5"
            >
              <div className="text-sm font-semibold text-zinc-100">
                {step.phaseLabelJa}
              </div>
              <ul className="space-y-3">
                {step.checklist.map((text, idx) => {
                  const key = `${step.phase}-${idx}`;
                  const checked = Boolean(checkedSteps[key]);
                  return (
                    <li key={key}>
                      <label className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed cursor-pointer hover:text-zinc-100">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedSteps((prev) => ({
                              ...prev,
                              [key]: !prev[key],
                            }))
                          }
                          className="mt-1 rounded border-zinc-700 bg-zinc-950 text-zinc-100 focus:ring-zinc-500"
                        />
                        <span
                          className={checked ? "line-through text-zinc-600" : ""}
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
  );
}
