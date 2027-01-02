// Pictures of the built help center, for looking at. Scratch only.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { startServer } from "../serve.ts";
mkdirSync("out-site", { recursive: true });
const server = startServer("out", 4322);
const browser = await chromium.launch();
const shots = [
  ["home", "/help"], ["search", "/help?q=refund"], ["search-pin", "/help?q=add%20employee"], ["none", "/help?q=xylophone"],
  ["article", "/help/add-team-member"], ["article-take-order", "/help/take-an-order"], ["article-from", "/help/zoom-and-dark-mode"], ["topic", "/help/topics/orders"], ["refund", "/help/refund-an-order"], ["take-cash", "/help/take-cash"],
];
for (const [kind, options] of [
  ["computer", { viewport: { width: 1280, height: 860 } }],
  ["phone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
]) {
  const context = await browser.newContext({ ...options, reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("ERROR", e.message));
  for (const [name, path] of shots) {
    await page.goto(`http://localhost:4322${path}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    await page.screenshot({ path: `out-site/${name}-${kind}.png` });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `out-site/${name}-${kind}-whole.png`, fullPage: true });
    console.log(name, kind, await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
  }
}
await browser.close(); server.close();
