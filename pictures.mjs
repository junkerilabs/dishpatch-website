import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs"; mkdirSync("pictures",{recursive:true});
import { startServer } from "./scripts/serve.ts";
import { execSync } from "node:child_process";
import { renameSync, readFileSync } from "node:fs";
const claims = readFileSync("src/content/claims.ts","utf8");
renameSync("out","out-plain");
execSync("npm run build",{env:{...process.env,INLINE:"1",NEXT_PUBLIC_SITE_URL:"https://heyord.com"}});
renameSync("out","out-inline");
writeFileSync("src/content/claims.ts", claims.replace("!claim.allowedAtLaunch,","false,"));
execSync("npm run build",{env:{...process.env,NEXT_PUBLIC_SITE_URL:"https://heyord.com",NEXT_PUBLIC_ALLOW_SEARCH:"true"}});
renameSync("out","out-search");
startServer("out-plain", 4322);
startServer("out-inline", 4324);
startServer("out-search", 4325);
const b = await chromium.launch({ args: ["--remote-debugging-port=4323"] });
const out = [];
for (const url of ["http://localhost:4322/","http://localhost:4324/","http://localhost:4325/","http://localhost:4322/blog","http://localhost:4324/blog","http://localhost:4325/blog","http://localhost:4325/pricing","http://localhost:4325/privacy"]) {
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
await b.close();
process.exit(0);
