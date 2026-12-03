import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
// Remove basePath and assetPrefix if deploying to a custom domain
const repoBasePath = isProd ? "/Geotrix-website" : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: repoBasePath,
  assetPrefix: repoBasePath,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
