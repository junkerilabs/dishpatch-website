// Puts a page of the built site beside its design board, for pull requests.
//   node scripts/board-shots.ts <board> <path> <width> [name]
//   node scripts/board-shots.ts SiteHome / 1280
//   SESSION="dishpatch-demo-booked=2026-12-29T19:00:00.000Z" node scripts/board-shots.ts SiteDemoBooked /demo/booked 1280
// The boards are not in this repository. BOARDS_DIR has to say where they are.
// Start `npm run preview` first. Pictures go to docs/board-checks/.
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const BOARDS_DIR = process.env.BOARDS_DIR;
const SITE = process.env.SITE ?? "http://localhost:4322";

const [board, path, widthArg, nameArg] = process.argv.slice(2);
if (!board || !path || !widthArg) {
  console.error("usage: board-shots.ts <board> <path> <width> [name]");
  process.exit(1);
}
if (!BOARDS_DIR) {
  console.error("Set BOARDS_DIR to the folder the design boards are in.");
  process.exit(1);
}
const width = Number(widthArg);
const name = nameArg ?? `${board}-${width}`;

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width, height: 900 },
  deviceScaleFactor: 1,
});

// SESSION="key=value" puts one value in the tab's storage first, for pages that
// show something kept there (the booked page shows the booking just made).
const [sessionKey, sessionValue] = (process.env.SESSION ?? "").split("=");
if (sessionKey)
  await context.addInitScript(
    ([key, value]) => {
      try {
        window.sessionStorage.setItem(key, value);
      } catch {
        // A file:// board has no storage to write to.
      }
    },
    [sessionKey, sessionValue],
  );

async function capture(url: string) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    for (const image of Array.from(document.images)) image.loading = "eager";
    await Promise.all(
      Array.from(document.images, (image) => image.decode().catch(() => {})),
    );
    await document.fonts.ready;
  });
  const shot = await page.screenshot({
    fullPage: true,
    type: "jpeg",
    quality: 60,
  });
  await page.close();
  return shot.toString("base64");
}

const boardShot = await capture(`file://${BOARDS_DIR}/${board}.html`);
const siteShot = await capture(`${SITE}${path}`);

const sheet = await browser.newPage({ deviceScaleFactor: 1 });
const half = Math.min(width, 640);
await sheet.setViewportSize({ width: half * 2 + 36, height: 600 });
await sheet.setContent(`<body style="margin:12px;font:600 14px system-ui;background:#fff;color:#111">
<div style="display:flex;gap:12px;align-items:flex-start">
<figure style="margin:0;width:${half}px"><figcaption style="padding-bottom:6px">Board: ${board} at ${width} px</figcaption><img style="width:100%;display:block;border:1px solid #ccc" src="data:image/jpeg;base64,${boardShot}"></figure>
<figure style="margin:0;width:${half}px"><figcaption style="padding-bottom:6px">Site: ${path} at ${width} px</figcaption><img style="width:100%;display:block;border:1px solid #ccc" src="data:image/jpeg;base64,${siteShot}"></figure>
</div></body>`);
await sheet.screenshot({
  path: `docs/board-checks/${name}.jpg`,
  fullPage: true,
  type: "jpeg",
  quality: 55,
});
await browser.close();
console.log(
  `docs/board-checks/${name}.jpg`,
  readFileSync(`docs/board-checks/${name}.jpg`).length,
);
