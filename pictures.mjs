import { chromium } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
for (const [w, h, dpr, mob] of [[1440, 900, 1, false], [390, 844, 2, true], [2560, 1347, 1, false]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: mob })).newPage();
  for (const path of ["privacy", "terms", "partner-terms", "contact"]) {
    await p.goto("http://localhost:4322/" + path, { waitUntil: "networkidle" });
    await p.screenshot({ path: `pictures/${w}-${path}.png`, fullPage: true });
  }
  await p.locator("footer").screenshot({ path: `pictures/${w}-footer.png` });
}
await b.close();
process.exit(0);
