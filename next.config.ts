import type { NextConfig } from "next";
import { searchAllowed, siteUrl } from "./src/content/site-settings.ts";

// Stops a build for Cloudflare at the start when the site's address is missing.
siteUrl();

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
