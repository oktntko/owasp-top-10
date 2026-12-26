import type { NextConfig } from "next";

// GITHUB_PAGES=true のときは静的書き出し（GitHub Pages 用）に切り替える。
// 静的書き出しでは API ルートとローカルLLMが動かないため、画面側は閲覧専用になる。
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = isGithubPages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
      env: {
        NEXT_PUBLIC_STATIC_DEMO: "true",
      },
    }
  : {
      output: "standalone",
    };

export default nextConfig;
