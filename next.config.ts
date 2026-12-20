import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site (out/): no server code at runtime. Deployed to Cloudflare as static assets
  // (wrangler.jsonc). The sheet and the photo check are read at build time (scripts/build-data.mjs).
  output: "export",
  // Phones on the same Wi-Fi opening the dev server via this computer's LAN IP. Hostnames only (no
  // protocol or port); any 192.168.x.x address, so live reload keeps working when the router changes the IP.
  allowedDevOrigins: ["192.168.*.*", "localhost"],
  // Pin the project root so a stray lockfile in a parent folder isn't picked up.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  // No Next.js image optimizer (a static export has none): Cloudinary resizes the product
  // photos itself, files in /public are served as they are. See lib/image-loader.ts.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
