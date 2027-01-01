import { chromium, devices } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
for (const [n, o] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["wide", { viewport: { width: 1920, height: 1000 } }], ["phone", devices["iPhone 15"]]]) {
  const c = await b.newContext({ ...o, defaultBrowserType: undefined });
  const p = await c.newPage();
  for (const [name, path] of [["pizza","/try/pizza"],["flame","/try/flame"],["oven","/try/oven"],["pan","/try/pan"]]) {
    await p.goto("http://localhost:4322" + path, { waitUntil: "networkidle" });
    await p.screenshot({ path: `pictures/${n}-${name}.png` });
  }
}
await b.close();
process.exit(0);
