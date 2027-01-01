import { chromium, devices } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
const small = { viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
for (const [n, o] of [["d1440", { viewport: { width: 1440, height: 900 } }], ["d1024", { viewport: { width: 1024, height: 768 } }], ["p360", small], ["phone", devices["iPhone 15"]]]) {
  const c = await b.newContext({ ...o, defaultBrowserType: undefined });
  const p = await c.newPage();
  const go = (path) => p.goto("http://localhost:4322" + path, { waitUntil: "networkidle" });
  await go("/");
  await p.screenshot({ path: `pictures/${n}-home.png` });
  await p.locator("#cost").screenshot({ path: `pictures/${n}-cost.png` });
  await p.locator("#cost").evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
  await p.screenshot({ path: `pictures/${n}-cost-screen.png` });
  await p.getByLabel("Orders a month").evaluate((e) => window.scrollTo({ top: e.getBoundingClientRect().top + scrollY - 160, behavior: "instant" }));
  await p.screenshot({ path: `pictures/${n}-calc-screen.png` });
  await p.locator("#faq").screenshot({ path: `pictures/${n}-faq.png` });
  await go("/pricing");
  await p.screenshot({ path: `pictures/${n}-pricing.png`, fullPage: true });
}
await b.close();
process.exit(0);
