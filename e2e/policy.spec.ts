import { expect, test } from "@playwright/test";
import { ARTICLES, articlePath } from "../src/content/articles.ts";
import { PAGES } from "../src/content/pages.ts";
import { watch } from "./support.ts";

// The built site is served with the headers of public/_headers. What a page
// loads or runs has to fit the policy there, or it would be missing online.
for (const path of [
  ...Object.values(PAGES).map((page) => page.path),
  ...Object.values(ARTICLES).map(articlePath),
])
  test(`${path} loads all it needs under the site's policy`, async ({
    page,
  }) => {
    const problems = watch(page);
    await page.addInitScript(() => {
      document.addEventListener("securitypolicyviolation", (event) =>
        console.error(`Policy: ${event.violatedDirective} ${event.blockedURI}`),
      );
    });
    const answer = await page.goto(path);
    expect(answer?.headers()["content-security-policy"]).toContain(
      "default-src 'self'",
    );
    // Pictures further down load when they come near the window.
    await page.evaluate(async () => {
      for (const image of document.images) image.loading = "eager";
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {})),
      );
    });
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

test("a script from another site is refused", async ({ page }) => {
  await page.goto("/");
  const refused = await page.evaluate(
    () =>
      new Promise<string>((done) => {
        document.addEventListener("securitypolicyviolation", (event) =>
          done(event.effectiveDirective),
        );
        const script = document.createElement("script");
        script.src = "https://other.example/script.js";
        document.head.append(script);
      }),
  );
  expect(refused).toContain("script-src");
});
