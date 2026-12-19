import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // GitHub Pages serves static files only, so export plain HTML and skip the image optimization server.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
