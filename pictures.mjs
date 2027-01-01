import { chromium } from "@playwright/test";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
startServer("before/out", 4323);
const b = await chromium.launch();
const B = `
.hero{position:relative;grid-template-columns:1fr!important;background:#14110f;color:#f6f2e9}
.hero-text{position:relative;z-index:1;max-width:calc(var(--hero-left) + 36rem)}
.hero>div:last-child{position:absolute!important;inset:0 0 0 auto;width:76%;-webkit-mask-image:linear-gradient(to right,transparent,rgba(0,0,0,.25) 15%,rgba(0,0,0,.6) 30%,#000 52%);mask-image:linear-gradient(to right,transparent,rgba(0,0,0,.25) 15%,rgba(0,0,0,.6) 30%,#000 52%)}
.hero>div:last-child img{object-position:50% 35%!important}
.hero .lead{color:#e9e3d6}`;
for (const [w, h] of [[1440, 820], [1920, 970], [2560, 1347], [3440, 1300]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  await p.goto("http://localhost:4323/", { waitUntil: "networkidle" });
  await p.screenshot({ path: `pictures/${w}-before.png` });
  await p.screenshot({ path: `pictures/${w}-before-full.png`, fullPage: true });
  await p.goto("http://localhost:4322/", { waitUntil: "networkidle" });
  await p.screenshot({ path: `pictures/${w}-A.png` });
  await p.screenshot({ path: `pictures/${w}-full.png`, fullPage: true });
  await p.addStyleTag({ content: B });
  await p.waitForTimeout(300);
  await p.screenshot({ path: `pictures/${w}-B.png` });
}
await b.close();
process.exit(0);
