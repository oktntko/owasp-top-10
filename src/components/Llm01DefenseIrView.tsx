"use client";

import { useState } from "react";
import {
  FULL_STACK_DEFENSE_LAYERS,
  LLM01_DEFENSE_COMPARISONS,
  LLM01_INCIDENT_RESPONSE,
} from "@/lib/owasp/llm01/scenarios";
import { LabPageHeader } from "./LabPageHeader";
import { SystemDefenseLayersSvg } from "./ScenarioDiagram";

export function Llm01DefenseIrView() {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  return (
    <div className="w-full space-y-12">
      <LabPageHeader
        owaspId="LLM01:2025"
        sectionLabel="対策 & インシデント対応"
        title="多層防御（Defense in Depth）の全体設計 & インシデント対応"
        description="生成AIシステムは1つの対策では守れません。情報セキュリティの基本原則である「多層防御」に基づき、ネットワーク・ガードレール・アプリ認可・IAM/データ分離・監査ログを重ねます。"
      />

      {/* 1. Diagram-First Defense in Depth */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-zinc-100">
            1. 多層防御（Defense in Depth）のレイヤー構成（AWS例）
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            ※ OSI参照モデルのような固定の層規格があるわけではなく、伝統的な「多層防御（Defense in Depth）」および AWS Well-Architected Framework（Generative AI Lens）等の指針で整理される一般的なレイヤー構成です。このお試しアプリでは「アプリケーション」層を実際に動かしています。
          </p>
        </div>

        {/* Diagram FIRST */}
        <div className="py-2 overflow-x-auto">
          <SystemDefenseLayersSvg activeLayers={[1, 2, 3, 4, 5]} />
        </div>

        {/* Concise Per-Layer Summary List */}
        <div className="divide-y divide-zinc-800/70">
          {FULL_STACK_DEFENSE_LAYERS.map((layer) => {
            const originColor =
              layer.principleOrigin === "生成AI固有の対策"
                ? "text-emerald-400"
                : layer.principleOrigin === "従来原則 ＋ 生成AI固有"
                  ? "text-zinc-200"
                  : "text-zinc-400";

            const strengthColor = layer.defenseStrength.startsWith("決定的")
              ? "text-emerald-400"
              : layer.defenseStrength.startsWith("補助的")
                ? "text-amber-300"
                : "text-zinc-300";

            return (
              <div key={layer.layerNum} className="py-4 space-y-1.5 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold text-zinc-100">
                      {layer.layerName}
                    </span>
                    <span className="text-xs text-zinc-500">
                      （{layer.whereItRuns}）
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={originColor}>
                      [{layer.principleOrigin}]
                    </span>
                    <span className="text-zinc-600">·</span>
                    <span className={strengthColor}>
                      {layer.defenseStrength}
                    </span>
                  </div>
                </div>

                <div className="text-xs font-mono text-zinc-300">
                  AWSサービス例: {layer.awsServices}
                </div>

                <p className="text-zinc-400 leading-relaxed">
                  設定内容: {layer.whatToConfigure}
                </p>
              </div>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-zinc-400 pl-4 border-l-2 border-zinc-700 leading-relaxed">
          まとめ：ネットワーク境界（WAF/VPC）・IAMとデータ保護（最小権限・Secrets Manager）・監査ログは、生成AIだから新しく生まれた防御ではなく従来のセキュリティ基本原則です。そこにAIガードレールとアプリ層のプロンプト分離・ツール認可を重ねて守ります。
        </p>
      </section>

      {/* 2. App-Layer Implementation Comparison */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            2. このアプリの「アプリケーション」層での実装差分とコード箇所
          </h3>
          <p className="text-sm text-zinc-400">
            <code className="text-zinc-200">src/lib/owasp/llm01/</code>{" "}
            内の該当ファイル・行番号で実際のコードを確認できます。
          </p>
        </div>

        <div className="divide-y divide-zinc-800/70">
          {LLM01_DEFENSE_COMPARISONS.map((item) => (
            <div key={item.layer} className="py-5 first:pt-2 space-y-3">
              <div className="text-base font-semibold text-zinc-100">
                {item.layer}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                <div className="pl-3.5 border-l-2 border-red-500/50 space-y-1">
                  <div className="font-medium text-red-400">脆弱実装</div>
                  <p className="text-zinc-300 leading-relaxed">
                    {item.vulnerablePattern}
                  </p>
                </div>
                <div className="pl-3.5 border-l-2 border-emerald-500/50 space-y-1">
                  <div className="font-medium text-emerald-400">対策実装</div>
                  <p className="text-zinc-200 leading-relaxed">
                    {item.securePattern}
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-400">要点: {item.whyItMatters}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Incident Response Playbook */}
      <section className="space-y-5 pt-8 border-t border-zinc-800/70">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-zinc-100">
            3. 被害発生時のインシデント対応チェックリスト
          </h3>
          <p className="text-sm text-zinc-400">
            漏洩・不正実行・回答改ざんが起きた際のセキュリティ対応チーム（CSIRT）手順です。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LLM01_INCIDENT_RESPONSE.map((step) => (
            <div
              key={step.phase}
              className="rounded-xl bg-zinc-900/50 p-5 space-y-3"
            >
              <div className="text-sm font-semibold text-zinc-100">
                {step.phaseLabelJa}
              </div>
              <ul className="space-y-2.5">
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
