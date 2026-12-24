import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is written to `out/` at build time. Nothing needs a server.
  output: "export",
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
