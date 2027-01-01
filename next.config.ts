import type { NextConfig } from "next";
import { searchAllowed } from "./src/content/site-settings.ts";

const nextConfig: NextConfig = {
  // Every page is written to `out/` at build time. Nothing needs a server.
  output: "export",
  // A page whose file ends in .search.ts exists only while search engines are
  // let in. /llms.txt is the only one.
  pageExtensions: ["tsx", "ts", ...(searchAllowed() ? ["search.ts"] : [])],
  // A static site has no server to resize pictures, so next/image is pointed at
  // files saved in each of these widths (see src/lib/image-loader.ts).
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [720, 828, 1080, 1280, 1900],
    imageSizes: [360],
  },
  experimental: {
    // The site's one small style sheet goes into each page, so a phone shows
    // the page without waiting for a second file.
    inlineCss: process.env.INLINE === "1",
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
