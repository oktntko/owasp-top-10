"use client";

import { useState } from "react";
import {
  LLM05_DEFENSE_COMPARISONS,
  LLM05_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm05/scenarios";
import { LabPageHeader } from "./LabPageHeader";
import { Llm05LifecycleSvg } from "./Llm05Diagram";

export function Llm05DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM05:2025"
        sectionLabel="対策 & インシデント対応"
        title="出力先ごとの4段階防御と侵害時のインシデント対応"
        description="LLM05 のリスクは、AIの返答を外部からの信用できない入力として扱い、形式検証・無害化変換・実行先ガード・結果監査の4段階で守ることで防ぎます。"
      />

      {/* 1. Safe Output Handling Lifecycle */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            1. LLM05 における4段階の出力処理防御
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            AIに「危険なコードを出さないで」とお願いするだけでは防げません。送り先（ブラウザ・DB・サーバー）の仕様に合わせてアプリ側で必ず無害化と実行制御を行います。
          </p>
        </div>

        <div className="py-1 overflow-x-auto">
          <Llm05LifecycleSvg />
        </div>
      </section>

      {/* 2. Implementation Comparison */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            2. アプリケーション出力処理での実装差分
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            <code className="text-zinc-200">src/lib/owasp/llm05/</code>{" "}
            内の該当ファイル・行番号で実際のエスケープ・遮断コードを確認できます。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/70">
          {LLM05_DEFENSE_COMPARISONS.map((item) => (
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
            3. 不適切な出力処理による侵害時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400 leading-6">
            AI出力を起点としたXSS・外部画像流出・SQLi・コマンド実行が判明した際の実務対応手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM05_INCIDENT_RESPONSE.map((step) => (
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
