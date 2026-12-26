import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

test.describe("demo booked, on a built site", () => {
  test("opened by itself it points to Book a demo, and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/demo/booked");
    await expect(page).toHaveTitle(`Demo booked · ${SITE_NAME}`);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "No call is booked from this page yet",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Have a look around before the call" }),
    ).toBeVisible();
    await expect(page.getByRole("main").getByRole("img")).toHaveCount(3);
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "demo-booked-empty");
    await page
      .getByRole("main")
      .getByRole("link", { name: "Book a demo" })
      .click();
    await expect(page).toHaveURL("/demo");
    expect(problems).toEqual([]);
  });

  test("is kept out of search engines", async ({ page }) => {
    await page.goto("/demo/booked");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });

  test("shows a booking kept in this tab, and nothing personal is in the address", async ({
    page,
  }) => {
    await page.goto("/demo");
    await page.evaluate(() =>
      window.sessionStorage.setItem(
        "dishpatch-demo-booked",
        "2026-12-29T19:00:00.000Z",
      ),
    );
    await page.goto("/demo/booked");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Tuesday, December 29 at 2:00 pm Eastern",
      }),
    ).toBeVisible();
    expect(new URL(page.url()).search).toBe("");
    expect(new URL(page.url()).hash).toBe("");
    await expect(page.getByText(/We sent the video link/)).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Change the time" }),
    ).toHaveCount(0);
    await checkPage(page, "demo-booked");

    const download = page.waitForEvent("download");
    await page.getByRole("link", { name: "Add to calendar" }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe(
      `${SITE_NAME.toLowerCase()}-demo-call.ics`,
    );
    const stream = await file.createReadStream();
    let text = "";
    for await (const chunk of stream) text += chunk;
    expect(text).toContain("BEGIN:VCALENDAR");
    expect(text).toContain("DTSTART:20261229T190000Z");
    expect(text).toContain("DTEND:20261229T192000Z");
  });
});
