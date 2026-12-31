import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Set Turbopack root to current directory to avoid issues with special characters
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
