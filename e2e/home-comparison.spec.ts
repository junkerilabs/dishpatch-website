import { expect, type Page, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

const column = (page: Page, id: string) =>
  page.locator(`#cost [data-column="${id}"]`);

test.describe("home: what it costs", () => {
  test("answers what it costs with nothing to click, and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/#cost");
    const section = page.locator("#cost");
    await expect(
      section.getByRole("heading", { name: `What ${SITE_NAME} costs` }),
    ).toBeVisible();
    await expect(
      section.getByText("Prices are for one location.", { exact: false }),
    ).toBeVisible();
    for (const [plan, texts] of Object.entries({
      payPerOrder: ["$0 a month", "$1.00 service fee", "$500 set-up, once"],
      monthly: [
        "$149 a month",
        "Early adopter price",
        "$199 a month after the early adopter offer ends.",
        "No set-up fee",
      ],
    }))
      for (const text of texts)
        await expect(section.locator(`[data-plan="${plan}"]`)).toContainText(
          text,
        );

    await expect(section.getByRole("status")).toHaveText(
      "At 25% marketplace commission and a $40 order, the Monthly plan at the early adopter price of $149 pays for itself in about 18 orders a month. At 300 orders it leaves you $2,413 more each month than the marketplace.",
    );
    await expect(column(page, "monthly")).toContainText(
      "You pay in a month$587",
    );
    await expect(column(page, "competitor")).toContainText(
      "Guests pay in fees$600",
    );
    await expect(column(page, "marketplace")).toContainText(
      "You pay in a month$3,000",
    );
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "home-cost");
    expect(problems).toEqual([]);
  });

  test("another month works out all four columns again", async ({ page }) => {
    await page.goto("/#cost");
    const section = page.locator("#cost");
    await section.getByLabel("Orders a month").fill("100");
    await section.getByLabel("Average order ($)").fill("20");
    await section.getByRole("radio", { name: "15%" }).check();
    for (const [id, pays] of Object.entries({
      monthly: "$237",
      payPerOrder: "$88",
      competitor: "$437",
      marketplace: "$300",
    }))
      await expect(column(page, id)).toContainText(`You pay in a month${pays}`);
    await expect(column(page, "monthly")).toContainText("Plan$149");
    await expect(column(page, "payPerOrder")).toContainText("Set-up, once$500");
  });

  test("the arrow keys change the commission and the result is announced", async ({
    page,
  }) => {
    await page.goto("/#cost");
    const section = page.locator("#cost");
    await section.getByRole("radio", { name: "25%" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(section.getByRole("radio", { name: "30%" })).toBeChecked();
    await expect(section.getByRole("status")).toContainText(
      "At 30% marketplace commission and a $40 order, the Monthly plan at the early adopter price of $149 pays for itself in about 15 orders a month.",
    );
  });

  test("the prices and the example month read with script switched off", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/#cost");
    await expect(column(page, "monthly")).toContainText(
      "You pay in a month$587",
    );
    // getByText does not look inside <noscript>.
    await expect(page.locator("#cost noscript p")).toBeVisible();
    await expect(page.locator("#cost noscript p")).toContainText(
      "This is an example month.",
    );
    await context.close();
  });

  test("the Compare link in the header leads here", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("banner").getByLabel("Menu").click();
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Compare" })
      .click();
    await expect(page).toHaveURL(/#cost$/);
    await expect(
      page.getByRole("heading", { name: `What ${SITE_NAME} costs` }),
    ).toBeInViewport();
  });

  test("no marketplace or competitor is named anywhere on the page", async ({
    page,
  }) => {
    await page.goto("/");
    expect(await page.locator("body").innerText()).not.toMatch(
      /doordash|uber ?eats|grubhub|postmates|seamless|deliveroo|owner\.com|chownow/i,
    );
  });
});
