import { expect, test } from "@playwright/test";

// The privacy page says that the site sets no cookies and has no pixel today.
// This holds it to that.
for (const path of ["/", "/pricing", "/demo", "/privacy"])
  test(`${path} sets no cookie, stores nothing and calls no other site`, async ({
    page,
    context,
    baseURL,
  }) => {
    const elsewhere: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith("http") && url.origin !== baseURL)
        elsewhere.push(request.url());
    });
    await page.goto(path, { waitUntil: "networkidle" });
    expect(await context.cookies()).toEqual([]);
    expect(
      await page.evaluate(() => localStorage.length + sessionStorage.length),
    ).toBe(0);
    expect(elsewhere).toEqual([]);
  });
