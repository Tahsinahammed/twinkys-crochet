import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    // Only local assets under /images/** are served; no remote hosts.
    remotePatterns: [],
    formats: ["image/webp"],
  },
};

export default nextConfig;
