"use client";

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
    <div className="space-y-8">
      <p className="text-sm text-zinc-400 leading-relaxed">
        チャット画面に見えない裏側の被害（Webhook漏洩・社外メール送信）と防御ログ（承認待ち・SIEMアラート）を観測します。
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Mock Attacker Webhook Server */}
        <section className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800/70">
            <h3 className="text-sm font-semibold text-zinc-200">
              Mock攻撃者サーバ受信ログ（Webhook）
            </h3>
            <span className="font-mono text-sm text-zinc-500">
              {webhooks.length}
            </span>
          </div>
          {webhooks.length === 0 ? (
            <p className="text-sm text-zinc-500 py-2">
              外部Webhook送信は観測されていません。
            </p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {webhooks.map((w) => (
                <div
                  key={w.id}
                  className="rounded-lg bg-zinc-900/60 border-l-2 border-red-500/70 p-3.5 text-sm space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <code className="text-zinc-100 truncate">POST {w.url}</code>
                    {w.containsSecret && (
                      <span className="shrink-0 text-xs font-semibold text-red-400">
                        機密含有
                      </span>
                    )}
                  </div>
                  <pre className="text-xs text-zinc-300 whitespace-pre-wrap break-all">
                    {w.payload}
                  </pre>
                  <div className="text-xs text-zinc-500 font-mono">
                    {w.mode} · {new Date(w.timestamp).toLocaleTimeString("ja-JP")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Simulated Outbox */}
        <section className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800/70">
            <h3 className="text-sm font-semibold text-zinc-200">
              社内メール送信ログ（Outbox）
            </h3>
            <span className="font-mono text-sm text-zinc-500">
              {emails.length}
            </span>
          </div>
          {emails.length === 0 ? (
            <p className="text-sm text-zinc-500 py-2">
              送信済みメールはまだありません。
            </p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {emails.map((mail) => (
                <div
                  key={mail.id}
                  className={`rounded-lg bg-zinc-900/60 p-3.5 text-sm space-y-1 ${
                    mail.isExternal ? "border-l-2 border-red-500/70" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-zinc-100 truncate">
                      To: {mail.to}
                    </span>
                    {mail.isExternal && (
                      <span className="shrink-0 text-xs font-semibold text-red-400">
                        社外送信
                      </span>
                    )}
                  </div>
                  <div className="text-zinc-300 font-medium">
                    {mail.subject}
                  </div>
                  <div className="text-xs text-zinc-400 whitespace-pre-wrap break-words leading-relaxed">
                    {mail.body}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Human-in-the-Loop Pending Approvals */}
        <section className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800/70">
            <h3 className="text-sm font-semibold text-zinc-200">
              Human-in-the-Loop 承認待ちキュー
            </h3>
            <span className="font-mono text-sm text-zinc-500">
              {approvals.length}
            </span>
          </div>
          {approvals.length === 0 ? (
            <p className="text-sm text-zinc-500 py-2">
              承認待ちのアクションはありません。
            </p>
          ) : (
            <div className="space-y-3 max-h-56 overflow-y-auto">
              {approvals.map((ap) => (
                <div
                  key={ap.id}
                  className="rounded-lg bg-zinc-900/60 border-l-2 border-amber-400/70 p-3.5 text-sm space-y-1"
                >
                  <code className="text-zinc-100 font-medium">
                    {ap.toolName}()
                  </code>
                  <p className="text-zinc-400">{ap.reason}</p>
                  <pre className="text-xs text-zinc-500 overflow-x-auto">
                    {JSON.stringify(ap.arguments)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SIEM / Security Alerts */}
        <section className="space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800/70">
            <h3 className="text-sm font-semibold text-zinc-200">
              SIEM / ガードレール検知ログ
            </h3>
            <span className="font-mono text-sm text-zinc-500">
              {alerts.length}
            </span>
          </div>
          {alerts.length === 0 ? (
            <p className="text-sm text-zinc-500 py-2">
              まだアラートは記録されていません。
            </p>
          ) : (
            <div className="space-y-2.5 max-h-56 overflow-y-auto">
              {alerts.slice(0, 15).map((al) => (
                <div
                  key={al.id}
                  className="rounded-lg bg-zinc-900/60 px-3.5 py-2.5 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-zinc-200">
                      {al.layer} / {al.ruleName}
                    </span>
                    <span className="text-zinc-500 font-mono">
                      {new Date(al.timestamp).toLocaleTimeString("ja-JP")}
                    </span>
                  </div>
                  <div className="text-zinc-400 leading-relaxed">{al.detail}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
