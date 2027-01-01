import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

test.describe("pricing: questions about the bill and the closing call", () => {
  test("shows six questions with the first open, and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/pricing");
    await expect(
      page.getByRole("heading", { name: "About the bill" }),
    ).toBeVisible();
    await expect(page.locator("#bill details")).toHaveCount(6);
    await expect(
      page.getByText("On Pay per order, the guest.", { exact: false }),
    ).toBeVisible();
    await expect(
      page.locator("summary", { hasText: "Who pays the $1.00 order fee?" }),
    ).toBeVisible();
    await expect(
      page.locator("summary", {
        hasText: "What does the $500 set-up fee cover?",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Not sure which plan fits?" }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "pricing-questions");
    expect(problems).toEqual([]);
  });

  test("a question opens and closes with the keyboard", async ({ page }) => {
    await page.goto("/pricing");
    const answer = page.getByText("Each location is on its own plan", {
      exact: false,
    });
    await expect(answer).toBeHidden();
    await page
      .locator("summary", { hasText: "I have several locations." })
      .focus();
    await page.keyboard.press("Enter");
    await expect(answer).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(answer).toBeHidden();
  });

  test("“See the comparison” goes to that section of the home page", async ({
    page,
  }) => {
    await page.goto("/pricing");
    await page.getByRole("link", { name: "See the comparison" }).click();
    await expect(page).toHaveURL("/#cost");
    await expect(
      page.getByRole("heading", { name: `What ${SITE_NAME} costs` }),
    ).toBeInViewport();
  });

  test("“See the product” in the closing call goes to the product section", async ({
    page,
  }) => {
    await page.goto("/pricing");
    await page.getByRole("link", { name: "See the product" }).click();
    await expect(page).toHaveURL("/#product");
    await expect(
      page.getByRole("heading", { name: "A site your guests can order from" }),
    ).toBeInViewport();
  });

  test("a question's own link opens it", async ({ page }) => {
    await page.goto("/pricing#faq-payouts");
    await expect(
      page.getByText("Stripe pays out to your bank account.", { exact: false }),
    ).toBeVisible();
  });

  test("the answers are in the page with script switched off", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/pricing");
    await expect(page.locator("#bill")).toContainText(
      "We open your account, build your website and set everything up with you",
    );
    await context.close();
  });
});
