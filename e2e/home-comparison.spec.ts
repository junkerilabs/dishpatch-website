import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, pressTab, watch } from "./support.ts";

test.describe("home: the marketplace comparison", () => {
  test("opens on 25% commission and no ads, and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/#cost");
    const section = page.locator("#cost");
    await expect(
      section.getByRole("heading", { name: "What a $40 order leaves you" }),
    ).toBeVisible();
    await expect(section.getByRole("radio", { name: "25%" })).toBeChecked();
    await expect(section.getByRole("radio", { name: "None" })).toBeChecked();
    await expect(
      section.getByText("You keep$38.54").filter({ visible: true }),
    ).toHaveCount(1);
    await expect(
      section.getByText("You keep$30.00").filter({ visible: true }),
    ).toHaveCount(1);
    await expect(
      section
        .getByText("That is $8.54 more from every $40 card order")
        .filter({ visible: true }),
    ).toHaveCount(1);
    // Only one marketplace receipt and one sentence show at a time.
    await expect(
      section
        .getByRole("heading", { name: "On a marketplace app" })
        .filter({ visible: true }),
    ).toHaveCount(1);
    await expect(
      section.getByText(/^That is/).filter({ visible: true }),
    ).toHaveCount(1);
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "home-comparison");
    expect(problems).toEqual([]);
  });

  test("every pair of choices shows its own receipt and sentence", async ({
    page,
  }) => {
    await page.goto("/#cost");
    const section = page.locator("#cost");
    const expected: Record<string, [string, string]> = {
      "15%|None": ["$34.00", "$4.54"],
      "15%|5%": ["$32.00", "$6.54"],
      "15%|10%": ["$30.00", "$8.54"],
      "25%|None": ["$30.00", "$8.54"],
      "25%|5%": ["$28.00", "$10.54"],
      "25%|10%": ["$26.00", "$12.54"],
      "30%|None": ["$28.00", "$10.54"],
      "30%|5%": ["$26.00", "$12.54"],
      "30%|10%": ["$24.00", "$14.54"],
    };
    const commission = section.getByRole("group", {
      name: "Commission you pay a marketplace",
    });
    const ads = section.getByRole("group", {
      name: "If you spend this on its ads and promotions",
    });
    for (const [pair, [keeps, more]] of Object.entries(expected)) {
      const [rate, spend] = pair.split("|");
      await commission.getByRole("radio", { name: rate, exact: true }).check();
      await ads.getByRole("radio", { name: spend, exact: true }).check();
      const receipt = section
        .locator("[data-a][data-b]")
        .filter({ visible: true })
        .filter({ hasText: "On a marketplace app" });
      await expect(receipt).toHaveCount(1);
      await expect(receipt).toContainText(`You keep${keeps}`);
      await expect(
        section.getByText(/^That is/).filter({ visible: true }),
      ).toHaveText(
        `That is ${more} more from every $40 card order, on any ${SITE_NAME} plan.`,
      );
    }
  });

  test("the arrow keys change the choice and the result is announced", async ({
    page,
  }) => {
    await page.goto("/#cost");
    const section = page.locator("#cost");
    await section.getByRole("radio", { name: "25%" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(section.getByRole("radio", { name: "30%" })).toBeChecked();
    await expect(section.getByRole("status")).toHaveText(
      `At 30% commission and no ads and promotions, a marketplace app leaves you $28.00. Your ${SITE_NAME} site leaves you $38.54, which is $10.54 more.`,
    );
    await pressTab(page);
    await page.keyboard.press("ArrowRight");
    await expect(
      section.getByRole("radio", { name: "5%", exact: true }),
    ).toBeChecked();
    await expect(
      section.getByText("You keep$26.00").filter({ visible: true }),
    ).toHaveCount(1);
  });

  test("the default reads, and the choices work, with script switched off", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/#cost");
    const section = page.locator("#cost");
    await expect(
      section.getByText("You keep$30.00").filter({ visible: true }),
    ).toHaveCount(1);
    await expect(
      section
        .getByText("That is $8.54 more from every $40 card order")
        .filter({ visible: true }),
    ).toHaveCount(1);
    await section.getByRole("radio", { name: "15%" }).check();
    await expect(
      section.getByText("You keep$34.00").filter({ visible: true }),
    ).toHaveCount(1);
    await expect(
      section.getByText("You keep$30.00").filter({ visible: true }),
    ).toHaveCount(0);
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
      page.getByRole("heading", { name: "What a $40 order leaves you" }),
    ).toBeInViewport();
  });

  test("no marketplace is named anywhere on the page", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator("body").innerText()).not.toMatch(
      /doordash|uber ?eats|grubhub|postmates|seamless|deliveroo/i,
    );
  });
});
