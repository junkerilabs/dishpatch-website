import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

test.describe("home: we build the website, and what is included", () => {
  test("shows both sections and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "We build the website. You run it." }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /a sample restaurant site/ }),
    ).toHaveCount(3);
    await expect(page.getByText(/^Three sample restaurants\./)).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "What is included" }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "home-website");
    expect(problems).toEqual([]);
  });

  test("on a desktop the three groups are open side by side", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop only");
    await page.goto("/");
    for (const group of ["For guests", "For the kitchen", "For the owner"])
      await expect(
        page.getByRole("heading", { level: 3, name: group }),
      ).toBeVisible();
    await expect(
      page
        .getByText(`Designed and built for your restaurant by ${SITE_NAME}`)
        .filter({ visible: true }),
    ).toHaveCount(1);
  });

  test("on a phone each group opens and closes with the keyboard", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "phone only");
    await page.goto("/");
    const text = page
      .locator("details")
      .getByText(
        "Regular hours, special days, and a switch that pauses online orders.",
      );
    await expect(text).toBeHidden();
    const kitchen = page.locator("summary", { hasText: "For the kitchen" });
    await kitchen.focus();
    await page.keyboard.press("Enter");
    await expect(text).toBeVisible();
    await checkPage(page, "home-included-open");
    await page.keyboard.press("Enter");
    await expect(text).toBeHidden();
  });

  test("on a phone the sample sites swipe sideways inside their row", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "phone only");
    await page.goto("/");
    const row = page.locator("ul.swp");
    const sizes = await row.evaluate((node) => ({
      inner: node.scrollWidth,
      outer: node.clientWidth,
    }));
    expect(sizes.inner).toBeGreaterThan(sizes.outer);
    expect(await fitsWidth(page)).toBe(true);
  });

  test("the groups read with script switched off", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("main")).toContainText(
      "Several locations under one sign-in, with roles for owners, managers and staff.",
    );
    await context.close();
  });
});

test("no page shows the word “theme”", async ({ page }) => {
  for (const path of [
    "/",
    "/pricing",
    "/demo",
    "/demo/booked",
    "/no-such-page",
  ]) {
    await page.goto(path);
    expect(await page.content()).not.toMatch(/theme/i);
  }
});
