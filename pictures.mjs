import { chromium, devices } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
for (const [n, o] of [["d1440", { viewport: { width: 1440, height: 900 } }], ["d1920", { viewport: { width: 1920, height: 1000 } }], ["d1280", { viewport: { width: 1280, height: 800 } }], ["d1024", { viewport: { width: 1024, height: 768 } }], ["d768", { viewport: { width: 768, height: 1024 } }], ["phone", devices["iPhone 15"]]]) {
  const c = await b.newContext({ ...o, defaultBrowserType: undefined });
  const p = await c.newPage();
  for (const [name, path] of [["home", "/"]]) {
    await p.goto("http://localhost:4322" + path, { waitUntil: "networkidle" });
    await p.screenshot({ path: `pictures/${n}-${name}.png` });
    await p.screenshot({ path: `pictures/${n}-${name}-tall.png`, clip: { x: 0, y: 0, width: p.viewportSize().width, height: 1900 }, fullPage: true });
    const m = p.getByRole("banner").getByLabel("Menu");
    if (await m.isVisible()) { await m.click(); await p.screenshot({ path: `pictures/${n}-menu.png` }); }
    await p.screenshot({ path: `pictures/${n}-foot.png`, clip: { x: 0, y: (await p.evaluate(() => document.body.scrollHeight)) - 420, width: p.viewportSize().width, height: 420 }, fullPage: true });
  }
}
await b.close();
process.exit(0);
