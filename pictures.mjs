import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("pictures", { recursive: true });
const out = [];
for (const p of ["robots.txt", "sitemap.xml", "llms.txt", "", "pricing", "partner-terms"]) {
  const r = await fetch("https://heyord.com/" + p);
  const t = await r.text();
  out.push(`/${p} ${r.status} ${r.headers.get("cf-mitigated") ?? "no challenge"} robots-header=${r.headers.get("x-robots-tag")} noindex=${/noindex/.test(t)} bytes=${t.length}`);
  if (p === "robots.txt") out.push(t);
}
writeFileSync("pictures/live.txt", out.join("\n"));
try {
  const { launch } = await import("chrome-launcher");
  const { default: lighthouse } = await import("lighthouse");
  const { chromium } = await import("@playwright/test");
  const c = await launch({ chromePath: chromium.executablePath(), chromeFlags: ["--headless=new", "--no-sandbox"] });
  for (const u of ["https://heyord.com/", "https://heyord.com/", "https://heyord.com/blog"]) {
    const { lhr } = await lighthouse(u, { port: c.port, output: "json" });
    out.push(u + " " + Object.values(lhr.categories).map((k) => `${k.id}=${Math.round(k.score * 100)}`).join(" "));
    out.push(Object.values(lhr.audits).filter((a) => a.score !== null && a.score < 0.9).map((a) => a.id).join(", "));
    for (const id of ["deprecations", "errors-in-console", "inspector-issues", "third-party-cookies"]) { const a = lhr.audits[id]; if (a && a.score !== 1) out.push(id + " " + a.score + " " + JSON.stringify(a.details?.items ?? []).slice(0, 1500)); }
  }
  await c.kill();
} catch (e) { out.push(String(e)); }
writeFileSync("pictures/live.txt", out.join("\n"));
process.exit(0);
