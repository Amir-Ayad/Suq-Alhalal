import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/assets", "@repo/ui"],
}

export default nextConfig
