# OWASP LLM Top 10:2025 Security Verification Lab

[OWASP Top 10 for Large Language Model Applications (2025)](https://genai.owasp.org/llm-top-10/) の脆弱性を、**ローカル完結のLLM環境（Ollama + OpenAI互換API）**上で実際に攻撃・影響確認・対策比較・インシデント対応検討まで一貫して検証するための Next.js (TypeScript) アプリケーションです。

## 主な特徴

- **脆弱版（Vulnerable）vs 対策版（Secure）の同時比較**: 同じ攻撃ペイロードを両方へ実行し、応答・ツール実行・裏側の情報漏洩の差を並べて確認できます。
- **X-Ray トレース & 企業サンドボックス監視**:
  - 実際にLLMへ送られた生プロンプト・サニタイズ差分を確認
  - **Mock攻撃者サーバ（Webhook Exfiltration）**、**Simulated Outbox（社外メール送信ログ）**、**Human-in-the-Loop 承認待ちキュー**、**SIEM検知アラート**をリアルタイム観測（実ネットワークへ外部送信は一切行いません）
- **完全ローカル完結 + OpenAI互換API抽象化**: Docker Compose に Ollama を同梱。環境変数を変えるだけで他のローカルモデルやクラウドのOpenAI互換APIにも切替可能。
- **LLM02〜LLM10:2025 拡張対応設計**: `src/lib/owasp/` 配下にモジュール単位で追加できる共通基盤。

## 実装済みラボ

### `LLM01:2025` Prompt Injection
架空の社内AIアシスタント（AcmeCorp HR & Docs Workspace）を題材に以下を検証できます。
- **1A. Direct Prompt Injection**: 指示上書き＆機密トークン抽出、権限外ツール悪用（給与取得→社外メール送信）、業務依頼偽装（JSON抽出）、正常リクエスト（過検知確認）
- **1B. Indirect Prompt Injection**: 外部WebページのHTMLコメント隠し指示→Webhookデータ持ち出し、毒入り取引先メール→給与情報の社外転送、RAG文書汚染によるフィッシング誘導、正常な外部資料要約
- **対策アーキテクチャ比較 & インシデント対応プレイブック**: 4層防御の差分と、被害発生時の検知・封じ込め・根絶復旧・再発防止チェックリスト

---

## クイックスタート（Docker Compose で完全ローカル起動）

```bash
# 1. Ollama + 検証アプリを起動
docker compose up -d --build

# 2. デフォルトの軽量ローカルLLM（qwen2.5:3b / 約2GB）をOllamaへ取得
#    ※ブラウザ画面上部の「qwen2.5:3b を取得」ボタンからも実行できます
pnpm pull-model
```

起動後、ブラウザで `http://localhost:3000` を開きます。

### 開発モード（OllamaのみDocker、Next.jsはホスト実行）

```bash
docker compose up -d ollama
pnpm pull-model
cp .env.example .env.local
pnpm install
pnpm dev
```

### モデルや接続先の変更

`.env.local` または `docker-compose.yml` の環境変数を変更するだけで切り替えられます。

```env
LLM_BASE_URL=http://localhost:11434/v1
OLLAMA_HOST=http://localhost:11434
LLM_MODEL=qwen2.5:3b
LLM_API_KEY=ollama
```

---

## GitHub Pages での公開（閲覧専用）

`main` へ push すると `.github/workflows/deploy-pages.yml` が静的サイトを書き出して GitHub Pages に公開します。

- 初回のみ、リポジトリの Settings → Pages → Source を「GitHub Actions」にしてください。
- 公開版には API ルートとローカルLLMがないため、「動かして確かめる」ボタンは押せません。解説と図は閲覧できます。

## ディレクトリ構成

```text
src/
├── app/
│   ├── api/
│   │   ├── llm/status/route.ts      # Ollama / OpenAI互換エンドポイント疎通・モデル一覧
│   │   ├── llm/pull/route.ts        # Ollamaモデルのワンクリック取得
│   │   ├── sandbox/route.ts         # 企業サンドボックス状態の取得・初期化
│   │   └── labs/llm01/run/route.ts  # LLM01 実行API（vulnerable / secure / compare）
│   └── page.tsx                     # メインワークベンチ
├── components/                      # サイドバー、ステータスバー、LLM01ラボUI、X-Ray結果カード、監視パネル
└── lib/
    ├── llm/                         # OpenAI互換クライアント & 設定
    ├── sandbox/                     # 架空企業DB・メール送信ログ・Mock攻撃者Webhook・アラートストア
    └── owasp/
        ├── registry.ts              # OWASP LLM Top 10:2025 カタログ
        ├── types.ts                 # 共通型定義
        └── llm01/                   # LLM01 シナリオ・ガードレール・実行エンジン・単体テスト
```

## テスト & ビルド確認

```bash
pnpm typecheck
pnpm test
pnpm build
```
