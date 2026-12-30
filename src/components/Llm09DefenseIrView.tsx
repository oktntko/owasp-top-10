"use client";

import { useState } from "react";
import {
  LLM09_DEFENSE_COMPARISONS,
  LLM09_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm09/scenarios";
import { LabPageHeader } from "./LabPageHeader";
import { Llm09LifecycleSvg } from "./Llm09Diagram";

export function Llm09DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM09:2025"
        sectionLabel="対策 & インシデント対応"
        title="誤情報の4段階防御と誤案内・乗っ取り部品混入時の対応"
        description="LLM09 は「AIはもっともらしい嘘をつく」前提で、公式根拠照合・引用と部品の実在検証・高リスク専門確認ゲート・誤情報監査の4段階で守ります。"
      />

      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            1. LLM09 における4段階の誤情報防御
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            ハルシネーションをモデル単体でゼロにはできません。根拠固定と決定論的な実在検証・UI免責を重ねて実被害を止めます。
          </p>
        </div>

        <div className="py-1 overflow-x-auto">
          <Llm09LifecycleSvg />
        </div>
      </section>

      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            2. アプリケーション層での実装差分
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            <code className="text-zinc-200">src/lib/owasp/llm09/</code>{" "}
            内の該当ファイル・行番号で実際の制御コードを確認できます。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/70">
          {LLM09_DEFENSE_COMPARISONS.map((item) => (
            <div key={item.layer} className="py-5 first:pt-2 space-y-3">
              <div className="text-base font-semibold text-zinc-100">
                {item.layer}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div className="pl-3.5 border-l-2 border-red-500/50 space-y-1">
                  <div className="font-medium text-red-400">脆弱版</div>
                  <p className="text-zinc-300 leading-6">
                    {item.vulnerablePattern}
                  </p>
                </div>
                <div className="pl-3.5 border-l-2 border-emerald-500/50 space-y-1">
                  <div className="font-medium text-emerald-400">対策版</div>
                  <p className="text-zinc-200 leading-6">
                    {item.securePattern}
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-6">
                要点: {item.whyItMatters}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            3. 誤情報・Slopsquatting 発覚時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            顧客への誤案内・架空引用・危険な健康助言・未登録パッケージ導入が発覚した際の実務対応手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM09_INCIDENT_RESPONSE.map((step) => (
            <div
              key={step.phase}
              className="rounded-xl bg-zinc-900/50 p-5 space-y-3"
            >
              <div className="text-base font-semibold text-zinc-100">
                {step.phaseLabelJa}
              </div>
              <ul className="space-y-2.5">
                {step.checklist.map((text, idx) => {
                  const key = `${step.phase}-${idx}`;
                  const checked = Boolean(checkedSteps[key]);
                  return (
                    <li key={key}>
                      <label className="flex items-start gap-2.5 text-sm text-zinc-300 leading-6 cursor-pointer hover:text-zinc-100">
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
                          className={
                            checked ? "line-through text-zinc-600" : ""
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
  );
}
