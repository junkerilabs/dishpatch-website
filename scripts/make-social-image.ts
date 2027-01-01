// Draws the social preview images and the touch icon, and writes the image's
// descriptions: plain type in the house look, no drawn product. Run it again if
// the headline or the name changes.
//   node scripts/make-social-image.ts
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { ARTICLES, articlePath } from "../src/content/articles.ts";
import { SITE_NAME, SOCIAL_IMAGE_ALT } from "../src/content/site.ts";

const font = (name: string) =>
  readFileSync(
    `node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`,
  ).toString("base64");

/** A file's drawing, sized by what it stands in. */
const drawing = (file: string, viewBox?: string) =>
  readFileSync(file, "utf8")
    .replace(/ width="\d+" height="\d+"/, ' width="100%" height="100%"')
    .replace(/viewBox="[^"]+"/, (all) =>
      viewBox ? `viewBox="${viewBox}"` : all,
    );
const ICON = drawing("src/app/icon.svg");
// The same file as src/components/logo.tsx draws, without its empty border.
const LOGO = drawing(
  "scripts/brand/heyord-logo-horizontal.svg",
  "34 34 838 252",
);

const FACES = `@font-face{font-family:Display;font-weight:300 900;src:url(data:font/woff2;base64,${font("red-hat-display")})}
@font-face{font-family:Text;font-weight:300 700;src:url(data:font/woff2;base64,${font("red-hat-text")})}`;

const browser = await chromium.launch();

const social = await browser.newPage({
  viewport: { width: 1200, height: 630 },
});
/** Draws one picture and writes it, with its words, beside the page it is for. */
async function draw(
  folder: string,
  heading: string,
  line: string,
  alt: string,
) {
  await social.setContent(`<style>${FACES}
body{margin:0;width:1200px;height:630px;background:#F6F2E9;color:#14110F;display:flex;flex-direction:column;justify-content:space-between;padding:72px 80px;box-sizing:border-box}
.logo{width:213px;height:64px}
h1{margin:0;font:800 84px/1.06 Display;letter-spacing:-.025em;text-wrap:balance}
p{margin:0;font:500 32px/1.35 Text;color:#3D372F;max-width:22em}
</style><div class="logo">${LOGO}</div><div><h1>${heading}</h1></div><p>${line}</p>`);
  await social.evaluate(() => document.fonts.ready);
  // The same picture and words for both kinds of preview.
  for (const kind of ["opengraph", "twitter"]) {
    await social.screenshot({ path: `${folder}/${kind}-image.png` });
    writeFileSync(`${folder}/${kind}-image.alt.txt`, alt);
  }
}

const LINE = "A website, ordering and rewards for independent restaurants.";
await draw(
  "src/app",
  "Online ordering on your own website. No commission.",
  LINE,
  SOCIAL_IMAGE_ALT,
);
// The pages people pass on have a picture of their own. The rest show the one above.
for (const [path, heading, line] of [
  [
    "commission-calculator",
    "Delivery app commission calculator",
    "Your orders, your commission, your month.",
  ],
  [
    "blog",
    "Guides for restaurant owners",
    "Orders, delivery apps and the phone.",
  ],
  ["about", `About ${SITE_NAME}`, LINE],
  ...Object.values(ARTICLES).map((article) => [
    articlePath(article).slice(1),
    article.title,
    "A guide for restaurant owners.",
  ]),
])
  await draw(
    `src/app/${path}`,
    heading,
    line,
    `${SITE_NAME}. ${heading}. ${line}`,
  );

const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
await icon.setContent(
  `<body style="margin:0;width:180px;height:180px;background:#F6F2E9;display:flex;align-items:center;justify-content:center"><div style="width:180px;height:180px">${ICON}</div></body>`,
);
await icon.screenshot({ path: "src/app/apple-icon.png" });

await browser.close();
console.log(
  "opengraph-image.png, twitter-image.png and their .alt.txt for each page, and src/app/apple-icon.png",
);
