/**
 * GitHub Pages などの静的ホスティングで公開するときに true になる。
 * 静的公開版にはバックエンド（API ルート）とローカルLLMが存在しないため、
 * LLM 接続確認や「動かして確かめる」実行は行わない。
 */
export const IS_STATIC_DEMO = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";
