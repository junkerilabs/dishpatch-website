// Draws the social preview image and the touch icon, and writes the image's
// description: plain type in the house look, no drawn product. Run it again if
// the headline or the name changes.
//   node scripts/make-social-image.ts
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { SITE_NAME, SOCIAL_IMAGE_ALT } from "../src/content/site.ts";

const font = (name: string) =>
  readFileSync(
    `node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`,
  ).toString("base64");

const MARK = `<svg viewBox="0 0 28 28" width="100%" height="100%"><path d="M4 3h20v8a3 3 0 0 0 0 6v8H4v-8a3 3 0 0 0 0-6V3Z" fill="#FF6A3D"/><path d="M10 10h8M10 14h8M10 18h5" fill="none" stroke="#14110F" stroke-width="2" stroke-linecap="round"/></svg>`;

const FACES = `@font-face{font-family:Display;font-weight:300 900;src:url(data:font/woff2;base64,${font("red-hat-display")})}
@font-face{font-family:Text;font-weight:300 700;src:url(data:font/woff2;base64,${font("red-hat-text")})}`;

const browser = await chromium.launch();

const social = await browser.newPage({
  viewport: { width: 1200, height: 630 },
});
await social.setContent(`<style>${FACES}
body{margin:0;width:1200px;height:630px;background:#F6F2E9;color:#14110F;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;box-sizing:border-box}
.logo{display:flex;align-items:center;gap:14px;font:800 44px Display;letter-spacing:-.03em}
.logo span{width:52px;height:52px;display:block}
h1{margin:0;font:800 84px/1.06 Display;letter-spacing:-.025em}
p{margin:0;font:500 32px/1.35 Text;color:#3D372F;max-width:22em}
</style><div class="logo"><span>${MARK}</span>${SITE_NAME.toLowerCase()}</div><div><h1>Online ordering on your own website. No commission.</h1></div><p>A website, ordering and rewards for independent restaurants.</p>`);
await social.evaluate(() => document.fonts.ready);
await social.screenshot({ path: "src/app/opengraph-image.png" });
// The same picture and words for both kinds of preview.
await social.screenshot({ path: "src/app/twitter-image.png" });
for (const kind of ["opengraph", "twitter"])
  writeFileSync(`src/app/${kind}-image.alt.txt`, SOCIAL_IMAGE_ALT);

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(
  `<body style="margin:0;width:180px;height:180px;background:#F6F2E9;display:flex;align-items:center;justify-content:center"><div style="width:132px;height:132px">${MARK}</div></body>`,
);
await icon.screenshot({ path: "src/app/apple-icon.png" });

await browser.close();
console.log(
  "src/app/opengraph-image.png, twitter-image.png, their .alt.txt, apple-icon.png",
);
