import { chromium } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
for (const [w, h, dpr, mob] of [[2560, 1347, 1, false], [1440, 900, 1, false], [800, 1000, 1, false], [390, 844, 2, true], [320, 640, 2, true]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: mob })).newPage();
  await p.goto("http://localhost:4322/", { waitUntil: "networkidle" });
  await p.screenshot({ path: `pictures/top-${w}.png` });
}
await b.close();
process.exit(0);
