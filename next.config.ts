import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export: `next build` emits a fully static `out/` folder
     that can be served by GitHub Pages or any static host. */
  output: "export",
  /* Emit /projects/<slug>/index.html so GitHub Pages resolves links
     without extensionless-rewrite support. */
  trailingSlash: true,
  /* Dev only: permit HMR/websocket connections from this machine's LAN and
     tailnet addresses so the dev server can be watched from other devices. */
  allowedDevOrigins: ["192.168.2.46", "192.168.2.47", "10.58.174.4"],
  images: {
    /* Assets are pre-optimized (webp/png/jpg); skip the server optimizer
       so the static export stays portable. */
    unoptimized: true,
  },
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