import type { NextConfig } from "next";

/**
 * Static export configuration.
 *
 * NEXT_PUBLIC_BASE_PATH:
 *  - "" (empty / unset)  → site is served from the domain root (own domain, regular hosting)
 *  - "/repo-name"         → site is served from a GitHub Pages sub-folder
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: `${basePath}/` } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
