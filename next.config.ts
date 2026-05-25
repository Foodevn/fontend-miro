import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["tldraw", "@tldraw/editor"],
  output: "standalone",
};

export default nextConfig;
