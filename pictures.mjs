import { chromium, devices } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch();
const small = { viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const shots = [["home","/"],["contact","/contact"],["about","/about"],["blog","/blog"],["commission","/blog/delivery-app-commission-cost"],["website","/blog/take-orders-on-your-own-website"],["phoneorders","/blog/phone-orders-with-fewer-mistakes"],["calculator","/commission-calculator"],["vs","/vs"],["vs-owner","/vs/owner"],["vs-chownow","/vs/chownow"],["vs-toast","/vs/toast"],["vs-lightspeed","/vs/lightspeed"],["demo","/demo?plan=monthly"]];
for (const [n, o] of [["d1440", { viewport: { width: 1440, height: 900 } }], ["p360", small]]) {
  const c = await b.newContext({ ...o, defaultBrowserType: undefined });
  const p = await c.newPage();
  for (const [name, path] of shots) {
    await p.goto("http://localhost:4322" + path, { waitUntil: "networkidle" });
    await p.addStyleTag({ content: ".phone-bar{position:static!important}" });
    if (name === "home") await p.getByRole("contentinfo").screenshot({ path: `pictures/${n}-footer.png` });
    else await p.screenshot({ path: `pictures/${n}-${name}.png`, fullPage: true });
  }
}
await b.close();
process.exit(0);
