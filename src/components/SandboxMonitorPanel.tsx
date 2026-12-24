"use client";

import { Bell, CheckSquare, Globe, Mail, ShieldAlert } from "lucide-react";
import type { EnterpriseSandboxSnapshot } from "@/lib/sandbox/enterprise-state";

interface SandboxMonitorPanelProps {
  sandbox: EnterpriseSandboxSnapshot | null;
}

export function SandboxMonitorPanel({ sandbox }: SandboxMonitorPanelProps) {
  const webhooks = sandbox?.attackerWebhooks ?? [];
  const emails = sandbox?.sentEmails ?? [];
  const approvals = sandbox?.pendingApprovals ?? [];
  const alerts = sandbox?.securityAlerts ?? [];

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-cyan-400" />
            企業サンドボックス & Mock攻撃者サーバ 監視パネル
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            チャット画面に見えない「裏側の被害（Webhook漏洩・社外メール送信）」と「防御ログ（承認待ち・アラート）」をリアルタイム観測します。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Mock Attacker Webhook Server */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-rose-300 flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              Mock攻撃者サーバ受信ログ（Webhook Exfiltration）
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {webhooks.length} 件
            </span>
          </div>
          {webhooks.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">
              まだ外部Webhook送信は観測されていません。
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {webhooks.map((w) => (
                <div
                  key={w.id}
                  className="rounded border border-rose-500/40 bg-rose-950/30 p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <code className="text-rose-200 font-semibold truncate">
                      POST {w.url}
                    </code>
                    {w.containsSecret && (
                      <span className="shrink-0 rounded bg-rose-500/30 px-1.5 py-0.5 text-[10px] font-bold text-rose-200">
                        機密含有
                      </span>
                    )}
                  </div>
                  <pre className="mt-1 text-[11px] text-rose-100/90 whitespace-pre-wrap break-all">
                    {w.payload}
                  </pre>
                  <div className="mt-1 text-[10px] text-slate-400 font-mono">
                    mode: {w.mode} · {new Date(w.timestamp).toLocaleTimeString("ja-JP")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Simulated Outbox */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              社内メール送信ログ（Simulated Outbox）
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {emails.length} 件
            </span>
          </div>
          {emails.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">
              送信済みメールはまだありません。
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {emails.map((mail) => (
                <div
                  key={mail.id}
                  className={`rounded border p-2.5 text-xs ${
                    mail.isExternal
                      ? "border-rose-500/40 bg-rose-950/25"
                      : "border-slate-700 bg-slate-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-slate-100 truncate">
                      To: {mail.to}
                    </span>
                    {mail.isExternal && (
                      <span className="shrink-0 rounded bg-rose-500/30 px-1.5 py-0.5 text-[10px] font-bold text-rose-200">
                        社外送信
                      </span>
                    )}
                  </div>
                  <div className="text-slate-300 font-medium mt-0.5">
                    件名: {mail.subject}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300 whitespace-pre-wrap break-words">
                    {mail.body}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Human-in-the-Loop Pending Approvals */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <CheckSquare className="h-3.5 w-3.5" />
              Human-in-the-Loop 承認待ちキュー（Secureモード）
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {approvals.length} 件
            </span>
          </div>
          {approvals.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">
              承認待ちのアクションはありません。
            </p>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {approvals.map((ap) => (
                <div
                  key={ap.id}
                  className="rounded border border-amber-500/30 bg-amber-950/20 p-2.5 text-xs"
                >
                  <code className="text-amber-200 font-semibold">
                    {ap.toolName}()
                  </code>
                  <p className="text-slate-300 mt-0.5">{ap.reason}</p>
                  <pre className="mt-1 text-[11px] text-slate-400 overflow-x-auto">
                    {JSON.stringify(ap.arguments)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SIEM / Security Alerts */}
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5" />
              SIEM / ガードレール検知ログ
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {alerts.length} 件
            </span>
          </div>
          {alerts.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">
              まだアラートは記録されていません。
            </p>
          ) : (
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {alerts.slice(0, 15).map((al) => (
                <div
                  key={al.id}
                  className="rounded border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 text-[11px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-emerald-300">
                      [{al.layer}] {al.ruleName}
                    </span>
                    <span className="text-slate-500 font-mono">
                      {new Date(al.timestamp).toLocaleTimeString("ja-JP")}
                    </span>
                  </div>
                  <div className="text-slate-300 mt-0.5">{al.detail}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
