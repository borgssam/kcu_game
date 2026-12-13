// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      // konva 내부의 Node용 선택 의존성(canvas)을 브라우저 번들에서 안전하게 비운다
      canvas: "./lib/empty-module.js",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
