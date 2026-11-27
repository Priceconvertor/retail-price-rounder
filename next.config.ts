import type { NextConfig } from "next";

// Static export: the site has no server code, so uploaded files cannot leave the browser.
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
};

export default nextConfig;
