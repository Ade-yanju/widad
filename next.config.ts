import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root (a stray lockfile in the home directory would
  // otherwise make Next.js infer the wrong one).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
