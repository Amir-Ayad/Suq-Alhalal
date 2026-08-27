import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/assets", "@repo/ui"],
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
}

export default nextConfig
