"use client";

import { useState } from "react";
import {
  LLM03_DEFENSE_COMPARISONS,
  LLM03_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm03/scenarios";
import { LabPageHeader } from "./LabPageHeader";
import { Llm03LifecycleSvg } from "./Llm03Diagram";

export function Llm03DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM03:2025"
        sectionLabel="対策 & インシデント対応"
        title="サプライチェーン検証ライフサイクルと侵害時の対応"
        description="LLM03 のリスクは、モデル・LoRA・依存パッケージ・外部プロバイダを出所照合から実行時監査までの4段階で継ぎ目なく検証することで抑え込みます。"
      />

      {/* 1. Supply Chain Verification Lifecycle */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            1. LLM03 における4段階のサプライチェーン検証
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            モデル重みや外部プラグインは目視で安全性を証明できません。導入時のAI-BOM照合・署名検証から実行時の最小権限隔離・異常監査までを一貫して組み込みます。
          </p>
        </div>

        <div className="py-1 overflow-x-auto">
          <Llm03LifecycleSvg />
        </div>
      </section>

      {/* 2. App-Layer & Pipeline Implementation Comparison */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            2. アプリケーションと検証処理での実装差分
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            <code className="text-zinc-200">src/lib/owasp/llm03/</code>{" "}
            内の該当ファイル・行番号で実際の検証コードを確認できます。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/70">
          {LLM03_DEFENSE_COMPARISONS.map((item) => (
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

      {/* 3. Incident Response Checklist */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            3. サプライチェーン侵害時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            改ざんモデル・不正パッケージ・外部プロバイダ規約違反が発覚した際の実務対応手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM03_INCIDENT_RESPONSE.map((step) => (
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
