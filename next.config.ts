import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
  async redirects() {
    return [
      // Legacy CRA routes that rendered a broken page without an :id.
      { source: "/itempageLC", destination: "/leetcode", permanent: true },
      { source: "/itempageCW", destination: "/codewars", permanent: true },
      { source: "/itempageHR", destination: "/hackerrank", permanent: true },
    ];
  },
};

export default nextConfig;
