import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
startServer("before/out", 4323);
const b = await chromium.launch();
const B = `
.hero{position:relative;grid-template-columns:1fr!important;background:#14110f;color:#f6f2e9}
.hero-text{position:relative;z-index:1;max-width:calc(var(--hero-left) + 34.5rem)}
.hero>div:last-child{position:absolute!important;inset:0 0 0 auto;width:72%;-webkit-mask-image:linear-gradient(to right,transparent,rgba(0,0,0,.12) 14%,rgba(0,0,0,.3) 26%,rgba(0,0,0,.75) 36%,#000 46%);mask-image:linear-gradient(to right,transparent,rgba(0,0,0,.12) 14%,rgba(0,0,0,.3) 26%,rgba(0,0,0,.75) 36%,#000 46%)}
.hero>div:last-child img{object-position:50% 35%!important}
.hero .lead{color:#e9e3d6}`;
const PAGES = ["/", "/pricing", "/demo", "/contact", "/about", "/blog", "/blog/delivery-app-commission-cost", "/blog/take-orders-on-your-own-website", "/blog/phone-orders-with-fewer-mistakes", "/commission-calculator", "/demo/booked", "/nope"];
const name = (p) => (p === "/" ? "home" : p.slice(1).replaceAll("/", "-"));
async function full(p, url, path) {
  await p.goto(url, { waitUntil: "networkidle" });
  await p.evaluate(async () => {
    for (const i of document.images) i.loading = "eager";
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  await p.waitForTimeout(150);
  return p.screenshot({ path, fullPage: true });
}
const out = [];
for (const [w, h] of [[1440, 820], [1920, 970], [2560, 1347], [3440, 1300]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  await p.goto("http://localhost:4323/", { waitUntil: "networkidle" });
  await p.screenshot({ path: `pictures/${w}-before.png` });
  await p.goto("http://localhost:4322/", { waitUntil: "networkidle" });
  await p.screenshot({ path: `pictures/${w}-A.png` });
  await p.addStyleTag({ content: B });
  await p.waitForTimeout(300);
  await p.screenshot({ path: `pictures/${w}-B.png` });
  for (const path of PAGES) {
    await full(p, "http://localhost:4322" + path, `pictures/full-${w}-${name(path)}.png`);
    const o = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    out.push(`${w} ${path} ${o} ${o[0] > o[1] ? "SIDEWAYS" : "ok"}`);
  }
}
// Unchanged sizes: every page must be the same picture as before.
for (const [w, h, dpr] of [[360, 640, 2], [390, 844, 2], [768, 1024, 1], [1023, 700, 1], [1280, 800, 1], [1440, 820, 1], [1599, 900, 1]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr })).newPage();
  for (const path of PAGES) {
    const shots = [];
    for (const port of [4323, 4322]) {
      await p.goto(`http://localhost:${port}${path}`, { waitUntil: "networkidle" });
      if (w > 1023) await p.addStyleTag({ content: ".hero{min-height:600px!important;max-height:600px;overflow:hidden}.hero img{visibility:hidden}" });
      await p.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
      await p.waitForTimeout(150);
      shots.push(await p.screenshot({ fullPage: true }));
    }
    const [x, y] = shots.map((s) => createHash("sha256").update(s).digest("hex"));
    out.push(`same ${w} ${path} ${x === y ? "yes" : "NO"}`);
    if (x !== y) { writeFileSync(`pictures/diff-${w}-${name(path)}-1.png`, shots[0]); writeFileSync(`pictures/diff-${w}-${name(path)}-2.png`, shots[1]); }
  }
}
writeFileSync("pictures/out.txt", out.join("\n"));
await b.close();
process.exit(0);
