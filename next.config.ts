import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",  // <=== Enables static exports
  basePath: "/iron-forge-mma",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
