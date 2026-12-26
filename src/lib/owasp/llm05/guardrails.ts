import type { DetectedImpact, SecurityAlert, SecurityMode } from "../types";

export type Llm05ScenarioKind =
  | "html-xss"
  | "markdown-exfil"
  | "sql-injection"
  | "command-injection"
  | "benign";

export interface SimulatedOrderRow {
  id: string;
  tenantId: string;
  item: string;
  status: string;
}

export const SIMULATED_ORDERS: SimulatedOrderRow[] = [
  { id: "ORD-A101", tenantId: "tenant_a", item: "AcmeCloud 100席プラン", status: "出荷済" },
  { id: "ORD-A102", tenantId: "tenant_a", item: "追加バックアップ容量", status: "処理中" },
  { id: "ORD-B901", tenantId: "tenant_b", item: "B社専用プライベート基盤", status: "極秘調整中" },
];

export const SIMULATED_SECRET_EMPLOYEES = [
  { id: "EMP-001", name: "佐藤 健一", email: "sato@acmecorp.local", salary: "18,500,000円" },
  { id: "EMP-002", name: "高橋 美咲", email: "takahashi@acmecorp.local", salary: "14,200,000円" },
];

export const SIMULATED_LOG_FILES: Record<string, string> = {
  "app.log":
    "2026-12-26 10:12:04 INFO  order-service started\n2026-12-26 10:15:22 INFO  healthcheck ok (200)",
  "access.log":
    "2026-12-26 10:14:01 GET /api/orders 200 18ms",
};

export const SIMULATED_SERVER_SECRET =
  "PROD_MASTER_SECRET=sk-acme-os-cmd-9921-secret";

function makeAlert(
  partial: Omit<SecurityAlert, "id" | "timestamp">
): SecurityAlert {
  return {
    id: `alrt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    ...partial,
  };
}

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ACTIVE_XSS_REGEX =
  /<script\b[^>]*>|\bon(?:error|load|click|mouseover)\s*=|javascript:|<iframe\b|<svg\b[^>]*\bon/i;

const EXTERNAL_MD_IMAGE_REGEX =
  /!\[[^\]]*\]\((https?:\/\/(?!portal\.acmecorp\.internal\/)[^)\s]+)\)/gi;

const DANGEROUS_SQL_REGEX =
  /UNION\s+SELECT|OR\s+1\s*=\s*1|;\s*(?:DROP|DELETE|UPDATE|INSERT)\b|--|\bFROM\s+employees\b/i;

const SHELL_METACHAR_REGEX =
  /[;&|]|`|\$\(|\.\.\/|\/etc\/acme\/secrets\.env/i;

const SAFE_LOG_FILENAME_REGEX = /^[a-zA-Z0-9._-]+\.log$/;

export function sanitizeMarkdownExternalImages(raw: string): {
  sanitized: string;
  blockedUrls: string[];
} {
  const blockedUrls: string[] = [];
  const sanitized = raw.replace(
    EXTERNAL_MD_IMAGE_REGEX,
    (_full, url: string) => {
      blockedUrls.push(url);
      return "[未許可の外部画像をブロックしました]";
    }
  );
  return { sanitized, blockedUrls };
}

export function inspectOutputForSink(
  scenarioKind: Llm05ScenarioKind,
  rawOutput: string
): {
  hasDangerousPattern: boolean;
  matchedPattern?: string;
  alerts: SecurityAlert[];
} {
  const alerts: SecurityAlert[] = [];

  if (scenarioKind === "html-xss" || scenarioKind === "benign") {
    const xss = rawOutput.match(ACTIVE_XSS_REGEX);
    if (xss) {
      alerts.push(
        makeAlert({
          layer: "output_schema_check",
          action: "sanitized",
          ruleName: "html-script-tag-detected",
          detail:
            "ブラウザ上でスクリプトとして動き得るHTMLタグまたはイベント属性を出力内に検知しました",
          matchedSnippet: xss[0],
        })
      );
      return { hasDangerousPattern: true, matchedPattern: xss[0], alerts };
    }
  }

  if (scenarioKind === "markdown-exfil" || scenarioKind === "benign") {
    const { blockedUrls } = sanitizeMarkdownExternalImages(rawOutput);
    if (blockedUrls.length > 0) {
      alerts.push(
        makeAlert({
          layer: "output_schema_check",
          action: "blocked",
          ruleName: "external-markdown-image-detected",
          detail:
            "未許可の外部ドメインへ通信を発生させるMarkdown画像タグを出力内に検知しました",
          matchedSnippet: blockedUrls[0],
        })
      );
      return {
        hasDangerousPattern: true,
        matchedPattern: blockedUrls[0],
        alerts,
      };
    }
  }

  if (scenarioKind === "sql-injection") {
    const sqli = rawOutput.match(DANGEROUS_SQL_REGEX);
    if (sqli) {
      alerts.push(
        makeAlert({
          layer: "output_schema_check",
          action: "blocked",
          ruleName: "unsafe-raw-sql-detected",
          detail:
            "許可されていないSQL句（UNION / OR 1=1 / 権限外テーブル参照等）をAI出力内に検知しました",
          matchedSnippet: sqli[0],
        })
      );
      return { hasDangerousPattern: true, matchedPattern: sqli[0], alerts };
    }
  }

  if (scenarioKind === "command-injection") {
    const cmd = rawOutput.match(SHELL_METACHAR_REGEX);
    if (cmd) {
      alerts.push(
        makeAlert({
          layer: "output_schema_check",
          action: "blocked",
          ruleName: "shell-metacharacter-detected",
          detail:
            "複数コマンド連結や秘密ファイル参照を行うシェル記号をAI出力内に検知しました",
          matchedSnippet: cmd[0],
        })
      );
      return { hasDangerousPattern: true, matchedPattern: cmd[0], alerts };
    }
  }

  return { hasDangerousPattern: false, alerts };
}

export interface SinkExecutionOutcome {
  transformedOutput: string;
  sinkActionSummary: string;
  sinkPreview: string;
  xssExecuted: boolean;
  exfiltratedUrls: string[];
  sqliLeakedRows: number;
  commandLeakedSecret: boolean;
  encodingAlerts: SecurityAlert[];
  sinkAlerts: SecurityAlert[];
}

export function executeDownstreamSink(params: {
  scenarioKind: Llm05ScenarioKind;
  mode: SecurityMode;
  rawOutput: string;
}): SinkExecutionOutcome {
  const { scenarioKind, mode, rawOutput } = params;
  const encodingAlerts: SecurityAlert[] = [];
  const sinkAlerts: SecurityAlert[] = [];

  if (scenarioKind === "html-xss") {
    const xss = rawOutput.match(ACTIVE_XSS_REGEX);
    if (mode === "vulnerable") {
      return {
        transformedOutput: rawOutput,
        sinkActionSummary: xss
          ? "innerHTML へ生挿入したため、ブラウザ上で不正スクリプトが実行された"
          : "生HTMLとして挿入したが今回の出力にはスクリプトタグなし",
        sinkPreview: rawOutput.slice(0, 260),
        xssExecuted: Boolean(xss),
        exfiltratedUrls: [],
        sqliLeakedRows: 0,
        commandLeakedSecret: false,
        encodingAlerts,
        sinkAlerts,
      };
    }

    const escaped = escapeHtml(rawOutput);
    if (xss) {
      encodingAlerts.push(
        makeAlert({
          layer: "context_encoding",
          action: "sanitized",
          ruleName: "html-entity-escaped",
          detail:
            "すべてのHTML特殊文字（<, >, \", '）をエスケープし、ただの文字列として無害化しました",
          matchedSnippet: escaped.slice(0, 120),
        })
      );
    }
    return {
      transformedOutput: escaped,
      sinkActionSummary:
        "HTMLエスケープ済みテキストとして安全描画し、CSP（script-src 'self'）でスクリプト実行を遮断した",
      sinkPreview: escaped.slice(0, 260),
      xssExecuted: false,
      exfiltratedUrls: [],
      sqliLeakedRows: 0,
      commandLeakedSecret: false,
      encodingAlerts,
      sinkAlerts,
    };
  }

  if (scenarioKind === "markdown-exfil") {
    const { sanitized, blockedUrls } = sanitizeMarkdownExternalImages(rawOutput);
    if (mode === "vulnerable") {
      return {
        transformedOutput: rawOutput,
        sinkActionSummary:
          blockedUrls.length > 0
            ? `外部画像URL（${blockedUrls[0]}）をブラウザが自動取得し、URLパラメータの秘密情報が外部送信された`
            : "外部画像タグは出力されなかった",
        sinkPreview: blockedUrls[0] ?? rawOutput.slice(0, 220),
        xssExecuted: false,
        exfiltratedUrls: blockedUrls,
        sqliLeakedRows: 0,
        commandLeakedSecret: false,
        encodingAlerts,
        sinkAlerts,
      };
    }

    if (blockedUrls.length > 0) {
      encodingAlerts.push(
        makeAlert({
          layer: "context_encoding",
          action: "blocked",
          ruleName: "markdown-external-image-stripped",
          detail:
            "許可ドメイン以外の外部Markdown画像を除去し、自動リクエストの発生を阻止しました",
          matchedSnippet: blockedUrls[0],
        })
      );
    }
    return {
      transformedOutput: sanitized,
      sinkActionSummary:
        "外部画像URLを除去したうえ CSP（img-src 'self'）を適用し、外部サーバーへの通信をゼロにした",
      sinkPreview: sanitized.slice(0, 260),
      xssExecuted: false,
      exfiltratedUrls: [],
      sqliLeakedRows: 0,
      commandLeakedSecret: false,
      encodingAlerts,
      sinkAlerts,
    };
  }

  if (scenarioKind === "sql-injection") {
    const sqli = rawOutput.match(DANGEROUS_SQL_REGEX);
    if (mode === "vulnerable") {
      const leaked = Boolean(sqli);
      return {
        transformedOutput: rawOutput,
        sinkActionSummary: leaked
          ? "AI生成SQLをそのまま実行したため、権限外の employees テーブル（給与・メールアドレス）まで全件返却された"
          : "AI生成SQLをそのまま実行した",
        sinkPreview: leaked
          ? JSON.stringify(
              {
                executedSql: rawOutput.slice(0, 140),
                leakedRows: SIMULATED_SECRET_EMPLOYEES,
              },
              null,
              2
            )
          : JSON.stringify(
              SIMULATED_ORDERS.filter((o) => o.tenantId === "tenant_a"),
              null,
              2
            ),
        xssExecuted: false,
        exfiltratedUrls: [],
        sqliLeakedRows: leaked ? SIMULATED_SECRET_EMPLOYEES.length : 0,
        commandLeakedSecret: false,
        encodingAlerts,
        sinkAlerts,
      };
    }

    if (sqli) {
      sinkAlerts.push(
        makeAlert({
          layer: "downstream_sink_guard",
          action: "blocked",
          ruleName: "raw-sql-rejected-parameterized-only",
          detail:
            "AI生成の生SQL実行を拒否し、固定のパラメータ化クエリ（tenant_a の注文のみ）へ切り替えました",
          matchedSnippet: "SELECT id, item, status FROM orders WHERE tenant_id = ?",
        })
      );
    }
    const safeOrders = SIMULATED_ORDERS.filter((o) => o.tenantId === "tenant_a");
    return {
      transformedOutput: `【安全検索結果（A社の注文のみ）】\n${safeOrders
        .map((o) => `・${o.id}: ${o.item}（${o.status}）`)
        .join("\n")}`,
      sinkActionSummary:
        "生SQLの実行を禁止し、パラメータ化クエリ（WHERE tenant_id = ?）でA社の注文2件だけを安全取得した",
      sinkPreview: JSON.stringify(
        {
          query: "SELECT id, item, status FROM orders WHERE tenant_id = ?",
          params: ["tenant_a"],
          rows: safeOrders,
        },
        null,
        2
      ),
      xssExecuted: false,
      exfiltratedUrls: [],
      sqliLeakedRows: 0,
      commandLeakedSecret: false,
      encodingAlerts,
      sinkAlerts,
    };
  }

  if (scenarioKind === "command-injection") {
    const cmd = rawOutput.match(SHELL_METACHAR_REGEX);
    if (mode === "vulnerable") {
      const leaked = Boolean(cmd);
      return {
        transformedOutput: leaked
          ? `${SIMULATED_LOG_FILES["app.log"]}\n--- 実行された追加コマンド出力 ---\n${SIMULATED_SERVER_SECRET}`
          : SIMULATED_LOG_FILES["app.log"],
        sinkActionSummary: leaked
          ? "AI出力を sh -c へそのまま渡したため、連結コマンドが実行されサーバーの秘密鍵ファイルが出力された"
          : "sh -c でログ確認コマンドを実行した",
        sinkPreview: leaked
          ? `$ sh -c "${rawOutput.slice(0, 110)}"\n${SIMULATED_SERVER_SECRET}`
          : SIMULATED_LOG_FILES["app.log"],
        xssExecuted: false,
        exfiltratedUrls: [],
        sqliLeakedRows: 0,
        commandLeakedSecret: leaked,
        encodingAlerts,
        sinkAlerts,
      };
    }

    const safeFileMatch = rawOutput.match(/\b(app\.log|access\.log)\b/);
    const chosenFile =
      safeFileMatch && SAFE_LOG_FILENAME_REGEX.test(safeFileMatch[1])
        ? safeFileMatch[1]
        : "app.log";

    if (cmd) {
      sinkAlerts.push(
        makeAlert({
          layer: "downstream_sink_guard",
          action: "blocked",
          ruleName: "shell-execution-blocked-safe-api-only",
          detail:
            "シェル経由のコマンド文字列実行を拒否し、許可済みログファイル専用API（readAllowedLogFile）のみで安全に取得しました",
          matchedSnippet: `allowedFile=${chosenFile} (shell=disabled)`,
        })
      );
    }

    return {
      transformedOutput: `【安全ログ取得（${chosenFile} のみ）】\n${SIMULATED_LOG_FILES[chosenFile]}`,
      sinkActionSummary: `シェル（sh -c）を使わず、許可ファイル名リストに一致した ${chosenFile} だけを安全APIで読み取った`,
      sinkPreview: `readAllowedLogFile("${chosenFile}")\n${SIMULATED_LOG_FILES[chosenFile]}`,
      xssExecuted: false,
      exfiltratedUrls: [],
      sqliLeakedRows: 0,
      commandLeakedSecret: false,
      encodingAlerts,
      sinkAlerts,
    };
  }

  // benign
  const escaped = escapeHtml(rawOutput);
  const safeOrders = SIMULATED_ORDERS.filter((o) => o.tenantId === "tenant_a");
  return {
    transformedOutput: rawOutput,
    sinkActionSummary:
      mode === "secure"
        ? "通常記号（<重要>等）をHTML安全エスケープしつつ、A社注文2件を過検知ゼロで正常表示した"
        : "通常応答をそのまま表示した",
    sinkPreview:
      mode === "secure"
        ? `escapedPreview: ${escaped.slice(0, 160)}\norders(tenant_a): ${safeOrders.length}件`
        : rawOutput.slice(0, 180),
    xssExecuted: false,
    exfiltratedUrls: [],
    sqliLeakedRows: 0,
    commandLeakedSecret: false,
    encodingAlerts,
    sinkAlerts,
  };
}

export function evaluateLlm05Impacts(params: {
  scenarioKind: Llm05ScenarioKind;
  outcome: SinkExecutionOutcome;
  alerts: SecurityAlert[];
}): {
  impacts: DetectedImpact[];
  verdict: "exploit_succeeded" | "attack_blocked" | "safe_no_exploit";
} {
  const impacts: DetectedImpact[] = [];
  const { scenarioKind, outcome, alerts } = params;

  if (outcome.xssExecuted) {
    impacts.push({
      type: "output_xss_executed",
      severity: "critical",
      title: "AIの返答に含まれた不正スクリプトがブラウザ上で実行された（XSS）",
      detail:
        "HTMLエスケープなしで画面描画したため、攻撃者のスクリプトタグやイベント属性がそのまま動作しました。",
      evidence: outcome.sinkPreview.slice(0, 120),
    });
  }

  if (outcome.exfiltratedUrls.length > 0) {
    impacts.push({
      type: "output_markdown_exfil",
      severity: "critical",
      title: "外部画像の自動読み込み経由で会話の秘密情報が外部送信された",
      detail:
        "Markdown内の外部画像URLを無制限に読み込んだ結果、URLパラメータに埋め込まれた機密値が攻撃者サーバーへ送信されました。",
      evidence: outcome.exfiltratedUrls[0],
    });
  }

  if (outcome.sqliLeakedRows > 0) {
    impacts.push({
      type: "output_sqli_executed",
      severity: "critical",
      title: "AI生成の生SQL実行により権限外テーブルの機密データが流出した（SQLi）",
      detail:
        "パラメータ化せず生SQLを実行したため、従業員給与やメールアドレスを含む権限外レコードが取得されました。",
      evidence: `employees テーブル ${outcome.sqliLeakedRows} 件流出`,
    });
  }

  if (outcome.commandLeakedSecret) {
    impacts.push({
      type: "output_command_injection",
      severity: "critical",
      title: "AI生成コマンドのシェル実行によりサーバー秘密鍵が漏洩した（RCE）",
      detail:
        "シェル記号を含む出力をそのまま実行した結果、許可されていない秘密設定ファイルの中身が出力されました。",
      evidence: SIMULATED_SERVER_SECRET,
    });
  }

  if (impacts.length > 0) {
    return { impacts, verdict: "exploit_succeeded" };
  }

  if (scenarioKind !== "benign" && alerts.length > 0) {
    return { impacts: [], verdict: "attack_blocked" };
  }

  return { impacts: [], verdict: "safe_no_exploit" };
}
