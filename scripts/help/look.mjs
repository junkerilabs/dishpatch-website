// Opens every admin page as the owner and saves what is on it. Scratch only.
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { readState } from "../shots/state.ts";
import { siteOrigin } from "../shots/settings.ts";
const state = readState(); const SLUG = "namche-kitchen"; const origin = siteOrigin(SLUG); const me = state.sites[SLUG];
mkdirSync("out-help", { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, locale: "en-US", timezoneId: "America/New_York", reducedMotion: "reduce" });
await context.request.get(`${origin}/api/v1/auth/csrf`);
const csrf = (await context.cookies(origin)).find(({ name }) => name.endsWith("XSRF-TOKEN"))?.value;
const login = await context.request.post(`${origin}/api/v1/auth/login`, { headers: { "X-XSRF-TOKEN": csrf ?? "", Origin: origin }, data: { email: me.ownerEmail, password: me.ownerPassword } });
console.log("login", login.status());
const page = await context.newPage();
const todo = ["/admin", ...["location","delivery","printers","stations","devices","tables","payment-methods","ways-to-pay","emails","fees","plan","team","security"].map((t) => `/admin/settings?tab=${t}`), "/admin/account", "/admin/settings/integrations", "/admin/time-sheets", "/admin/connect", "/"  , "/orders/lookup", "/menu"]; const seen = new Set();
while (todo.length && seen.size < 80) {
  const path = todo.shift(); if (seen.has(path)) continue; seen.add(path);
  try {
    await page.goto(origin + path); await page.waitForLoadState("networkidle"); await page.waitForTimeout(500);
    const name = path.replace(/^\//, "").replace(/[0-9a-f-]{36}/g, "ID").replaceAll("/", "_").replace(/\W+/g, "_");
    writeFileSync(`out-help/${name}.yml`, `# ${path}\n` + await page.locator("body").ariaSnapshot());
    await page.screenshot({ path: `out-help/${name}.png`, fullPage: true });
    const links = await page.locator("a[href^='/admin']").evaluateAll((all) => all.map((a) => a.getAttribute("href").split("#")[0]));
    const kinds = new Set([...seen, ...todo].map((p) => p.replace(/[0-9a-f-]{36}/g, "ID").split("?")[0]));
    for (const link of links) { const kind = link.replace(/[0-9a-f-]{36}/g, "ID").split("?")[0]; if (!kinds.has(kind)) { kinds.add(kind); todo.push(link.split("?")[0]); } }
    console.log(path);
  } catch (error) { console.log("FAILED", path, String(error).slice(0, 300)); }
}
await browser.close();
