import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return ["/seq/:path*", "/audio/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    }));
  },
};

export default nextConfig;
