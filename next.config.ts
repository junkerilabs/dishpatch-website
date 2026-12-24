import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is written to `out/` at build time. Nothing needs a server.
  output: "export",
  // A static site has no server to resize pictures, so next/image is pointed at
  // files saved in each of these widths (see src/lib/image-loader.ts).
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 1280],
    imageSizes: [320],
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
