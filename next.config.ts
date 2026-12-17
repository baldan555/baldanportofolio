import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // a self-contained server in .next/standalone, so the Cloud Run container needs no node_modules (see Dockerfile)
  output: "standalone",
  // The landing-page collection lives in public/landing/<site>/ as plain static sites. Next serves files, not folders,
  // so folder-style addresses (/landing/kala-roastery, /landing/solene-roastery/menu) go to their index.html.
  async redirects() {
    return [
      { source: "/landing/:site([a-z0-9-]+)", destination: "/landing/:site/index.html", permanent: false },
      { source: "/landing/:site([a-z0-9-]+)/:page([a-z0-9-]+)", destination: "/landing/:site/:page/index.html", permanent: false },
    ];
  },
  async headers() {
    return [
      // Vite's hashed bundles (name-<8 chars>.js/css) never change under the same name
      { source: "/landing/:site/assets/:file(.+-[A-Za-z0-9_-]{8}\\.(?:js|css))", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/landing/:path(.*\\.(?:jpg|jpeg|png|webp|avif))", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // pin the root to this folder: a stray package-lock.json one level up (in Downloads) made Next guess the wrong one
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
