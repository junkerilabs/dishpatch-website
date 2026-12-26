import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

test.describe("pricing: the plan boxes and what every plan includes", () => {
  test("shows the three plans with the decided prices and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/pricing");
    await expect(page).toHaveTitle(`Pricing · ${SITE_NAME}`);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Start with no monthly fee. Switch when it pays to.",
      }),
    ).toBeVisible();

    const payPerOrder = page.locator('[data-plan="payPerOrder"]');
    await expect(payPerOrder.getByRole("definition")).toHaveText([
      "$0",
      "$1.00",
      "$0",
      "2.9% + 30¢",
    ]);
    const monthly = page.locator('[data-plan="monthly"]');
    await expect(monthly).toContainText("$149 a month");
    await expect(monthly).toContainText("$99 set-up, once");
    const annual = page.locator('[data-plan="annual"]');
    await expect(annual).toContainText("$139 a month");
    await expect(annual).toContainText("One year paid up front: $1,668.");
    await expect(annual).toContainText("$120 less a year than paying monthly");
    for (const plan of [payPerOrder, monthly, annual])
      await expect(plan).toContainText("2.9% + 30¢");
    await expect(
      page.getByText(/^Prices are for one location\./),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "In every plan" }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "pricing-plans");
    expect(problems).toEqual([]);
  });

  test("the header marks Pricing as the current page and the footer links to it", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/pricing");
    if (!isMobile)
      await expect(
        page
          .getByRole("navigation", { name: "Main", exact: true })
          .getByRole("link", { name: "Pricing" }),
      ).toHaveAttribute("aria-current", "page");
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Pricing" }),
    ).toHaveAttribute("href", "/pricing");
  });

  test("the home page leads to pricing from the header and from “See pricing”", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("banner").getByLabel("Menu").click();
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Pricing" })
      .click();
    await expect(page).toHaveURL("/pricing");
    await page.goto("/");
    await page.getByRole("link", { name: "See pricing" }).first().click();
    await expect(page).toHaveURL("/pricing");
  });

  test("the included list is the home page's list, word for word", async ({
    page,
  }) => {
    const list = async (path: string) => {
      await page.goto(path);
      return page.locator("main li b").allTextContents();
    };
    const home = (await list("/")).filter((name) =>
      ["Ordering", "Ticket printing", "Locations and team"].includes(name),
    );
    const pricing = (await list("/pricing")).filter((name) =>
      ["Ordering", "Ticket printing", "Locations and team"].includes(name),
    );
    expect(pricing).toEqual(home);
    expect(pricing.length).toBeGreaterThan(0);
  });

  test("there is no free trial and no sign-up", async ({ page }) => {
    await page.goto("/pricing");
    expect(await page.locator("body").innerText()).not.toMatch(
      /free trial|sign up|sign-up|try it free/i,
    );
  });
});
