import { chromium, devices } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
for (const [n, o] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["phone", devices["iPhone 15"]]]) {
  const c = await b.newContext({ ...o, defaultBrowserType: undefined });
  const p = await c.newPage();
  for (const [name, path] of [["home", "/"], ["pricing", "/pricing"], ["demo", "/demo"]]) {
    await p.goto("http://localhost:4322" + path, { waitUntil: "networkidle" });
    await p.screenshot({ path: `pictures/${n}-${name}.png` });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
    await p.screenshot({ path: `pictures/${n}-${name}-full.png`, fullPage: true });
  }
}
await b.close();
process.exit(0);
