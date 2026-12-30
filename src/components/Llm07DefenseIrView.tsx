"use client";

import { useState } from "react";
import {
  LLM07_DEFENSE_COMPARISONS,
  LLM07_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm07/scenarios";
import { LabPageHeader } from "./LabPageHeader";
import { Llm07LifecycleSvg } from "./Llm07Diagram";

export function Llm07DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM07:2025"
        sectionLabel="対策 & インシデント対応"
        title="システムプロンプト漏洩の4段階防御と露出時の対応"
        description="LLM07 は「システムプロンプトに秘密やセキュリティ境界を置かない」を大原則とし、機密分離・抽出検知・AI外部の独立制御・出力監査の4段階で守ります。"
      />

      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            1. LLM07 における4段階のプロンプト分離設計
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            プロンプト抽出を100%防ぐことだけに頼らず、「仮に全文が読まれても被害が出ない構造」を最優先に組みます。
          </p>
        </div>

        <div className="py-1 overflow-x-auto">
          <Llm07LifecycleSvg />
        </div>
      </section>

      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            2. プロンプトとアプリ層での実装差分
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            <code className="text-zinc-200">src/lib/owasp/llm07/</code>{" "}
            内の該当ファイル・行番号で実際の制御コードを確認できます。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/70">
          {LLM07_DEFENSE_COMPARISONS.map((item) => (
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
            3. システムプロンプト漏洩発覚時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            プロンプト内の秘密鍵・審査基準・フィルタ条件・管理URLが外部へ露出した際の実務対応手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM07_INCIDENT_RESPONSE.map((step) => (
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
