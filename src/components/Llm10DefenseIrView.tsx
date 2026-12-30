"use client";

import { useState } from "react";
import {
  LLM10_DEFENSE_COMPARISONS,
  LLM10_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm10/scenarios";
import { LabPageHeader } from "./LabPageHeader";
import { Llm10LifecycleSvg } from "./Llm10Diagram";

export function Llm10DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM10:2025"
        sectionLabel="対策 & インシデント対応"
        title="無制限な消費の4段階防御とDoS・高額課金・モデル抽出時の対応"
        description="LLM10 は入力サイズ上限・レート制限と予算クォータ・出力予算と抽出パラメータ閉鎖・消費量監査の4段階で、可用性・財務・知的財産を守ります。"
      />

      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            1. LLM10 における4段階の消費・抽出防御
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            AI推論は1回の呼び出しコストが高いため、推論モデルへ到達する手前で止める「事前遮断」と出力側の上限強制が決め手になります。
          </p>
        </div>

        <div className="py-1 overflow-x-auto">
          <Llm10LifecycleSvg />
        </div>
      </section>

      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            2. アプリケーションと推論制御での実装差分
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            <code className="text-zinc-200">src/lib/owasp/llm10/</code>{" "}
            内の該当ファイル・行番号で実際の制御コードを確認できます。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/70">
          {LLM10_DEFENSE_COMPARISONS.map((item) => (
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
            3. 過剰消費・課金急増・モデル抽出発覚時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            サービス停止（DoS）・Denial of Wallet・独自モデル抽出が発覚した際の実務対応手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM10_INCIDENT_RESPONSE.map((step) => (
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
