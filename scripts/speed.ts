// Runs Lighthouse on each page of the built site in `out/`, as a phone on a
// slow connection (Lighthouse's own phone profile: a mid-range phone on slow 4G).
// Fails when a page scores under 95 for speed, or under 100 for accessibility or
// good practice, when its main content takes 2 seconds or more to show, or when
// a check for search fails. One search check does not count: that search engines
// are let in, which is a setting of ours (README, "Launch settings").
//
// Each page is measured three times and the middle result counts, which is
// how Lighthouse's own guide says to settle the run-to-run difference.
import lighthouse from "lighthouse";
import { chromium } from "playwright";
import { startServer } from "./serve.ts";

export const PAGES = [
  "/",
  "/pricing",
  "/demo",
  "/demo/booked",
  "/commission-calculator",
  "/blog",
  "/blog/delivery-app-commission-cost",
  "/blog/take-orders-on-your-own-website",
  "/blog/phone-orders-with-fewer-mistakes",
  "/help",
  "/help/add-team-member",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/partner-terms",
];
export const LIMITS = {
  speed: 95,
  accessibility: 100,
  practices: 100,
  mainContentMs: 2000,
};
const RUNS = 3;
const PORT = 4322;
/** Where Lighthouse reaches the browser. Next to the site's own two ports. */
const BROWSER_PORT = 4323;

export type Result = {
  speed: number;
  accessibility: number;
  practices: number;
  mainContentMs: number;
  /** The checks for search that failed, by name. */
  search: string[];
};

/** The middle value of an odd number of values. */
export const middle = (values: number[]) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

/** What is wrong with a page's result, in words. Empty when it passes. */
export function problemsWith(
  page: string,
  result: Result,
  limits = LIMITS,
): string[] {
  const problems: string[] = [];
  if (result.speed < limits.speed)
    problems.push(
      `${page}: speed score ${result.speed}, under ${limits.speed}`,
    );
  if (result.accessibility < limits.accessibility)
    problems.push(
      `${page}: accessibility score ${result.accessibility}, under ${limits.accessibility}`,
    );
  if (result.practices < limits.practices)
    problems.push(
      `${page}: good practice score ${result.practices}, under ${limits.practices}`,
    );
  for (const name of result.search)
    problems.push(`${page}: search check ${name} failed`);
  if (result.mainContentMs >= limits.mainContentMs)
    problems.push(
      `${page}: main content shows after ${result.mainContentMs} ms, not under ${limits.mainContentMs} ms`,
    );
  return problems;
}

async function measure(url: string, port: number): Promise<Result> {
  const runs: Result[] = [];
  for (let run = 0; run < RUNS; run++) {
    const outcome = await lighthouse(url, {
      port,
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });
    if (!outcome) throw new Error(`Lighthouse gave no result for ${url}`);
    const { categories, audits } = outcome.lhr;
    runs.push({
      speed: Math.round((categories.performance.score ?? 0) * 100),
      accessibility: Math.round((categories.accessibility.score ?? 0) * 100),
      practices: Math.round((categories["best-practices"].score ?? 0) * 100),
      search: categories.seo.auditRefs
        .filter(({ id, weight }) => weight > 0 && id !== "is-crawlable")
        .filter(({ id }) => audits[id].score !== null && audits[id].score < 1)
        .map(({ id }) => id),
      mainContentMs: Math.round(
        audits["largest-contentful-paint"].numericValue ??
          Number.POSITIVE_INFINITY,
      ),
    });
  }
  return {
    speed: middle(runs.map((run) => run.speed)),
    // Accessibility does not vary from run to run. The lowest is the honest one.
    accessibility: Math.min(...runs.map((run) => run.accessibility)),
    practices: Math.min(...runs.map((run) => run.practices)),
    search: [...new Set(runs.flatMap((run) => run.search))],
    mainContentMs: middle(runs.map((run) => run.mainContentMs)),
  };
}

if (import.meta.main) {
  const server = startServer("out", PORT);
  // The browser the browser tests use, so no second one has to be installed.
  const browser = await chromium.launch({
    args: [`--remote-debugging-port=${BROWSER_PORT}`],
  });
  const problems: string[] = [];
  try {
    for (const page of PAGES) {
      const result = await measure(
        `http://localhost:${PORT}${page}`,
        BROWSER_PORT,
      );
      console.log(
        `${page.padEnd(13)} speed ${result.speed}  accessibility ${result.accessibility}  practice ${result.practices}  main content ${result.mainContentMs} ms`,
      );
      problems.push(...problemsWith(page, result));
    }
  } finally {
    await browser.close();
    server.close();
  }
  for (const problem of problems) console.error(problem);
  if (problems.length > 0) process.exit(1);
  console.log("Every page is fast enough on a phone.");
}
