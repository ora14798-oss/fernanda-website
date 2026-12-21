import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [
      {
        source: "/cumple",
        destination: "/cumple/index.html",
      },
    ];
  },
};

export default nextConfig;
