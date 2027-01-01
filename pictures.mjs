import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs"; mkdirSync("pictures",{recursive:true});
import { startServer } from "./scripts/serve.ts";
startServer("out", 4322);
const b = await chromium.launch({ args: ["--remote-debugging-port=4323"] });
const out = [];
for (const url of ["https://heyord.com/", "https://heyord.com/blog", "http://localhost:4322/", "http://localhost:4322/blog", "http://localhost:4322/blog/delivery-app-commission-cost","http://localhost:4322/pricing"]) {
  let last;
  const scores = [];
  for (let i = 0; i < 3; i++) {
    const r = await lighthouse(url, { port: 4323, output: "json", logLevel: "error" });
    last = r.lhr;
    scores.push(Object.values(last.categories).map((c) => `${c.id}:${Math.round(c.score * 100)}`).join(" ") + ` LCP ${Math.round(last.audits["largest-contentful-paint"].numericValue)} TBT ${Math.round(last.audits["total-blocking-time"].numericValue)}`);
  }
  out.push("## " + url, ...scores);
  for (const c of Object.values(last.categories)) for (const ref of c.auditRefs) {
    const a = last.audits[ref.id];
    if (a.score !== null && a.score < 1 && a.scoreDisplayMode !== "informative" && (ref.weight > 0 || ref.group === "insights" || ref.group==="diagnostics"))
      out.push(`- [${c.id} w${ref.weight}] ${a.id} ${a.score} ${a.displayValue ?? ""} ${JSON.stringify(a.details?.items ?? a.details ?? {}).slice(0, 1800)}`);
  }
  out.push("requests " + JSON.stringify((last.audits["network-requests"]?.details?.items ?? []).map((i) => [i.url.replace(/^https?:\/\/[^/]+/, "").slice(0, 90), i.transferSize, i.resourceType, i.priority])));
}
writeFileSync("pictures/lh.txt", out.join("\n"));
const p = await b.newPage();
const res = await p.request.get("https://heyord.com/", {headers:{"user-agent":"curl/8"}});
writeFileSync("pictures/home.html", await res.text());
writeFileSync("pictures/home-headers.txt", JSON.stringify(res.headers(), null, 1));
await b.close();
process.exit(0);
