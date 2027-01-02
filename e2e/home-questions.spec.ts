import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

test.describe("home: getting live, questions and the closing call", () => {
  test("shows the three sections and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Getting live" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Questions owners ask" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "See it running before you decide" }),
    ).toBeVisible();
    await expect(page.locator("#faq details")).toHaveCount(7);
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "home-questions");
    expect(problems).toEqual([]);
  });

  test("a question opens and closes with the keyboard", async ({ page }) => {
    await page.goto("/");
    const answer = page.getByText("For now, delivery is by your own drivers.", {
      exact: false,
    });
    await expect(answer).toBeHidden();
    const question = page.locator("summary", {
      hasText: `Does ${SITE_NAME} deliver the food?`,
    });
    await question.focus();
    await page.keyboard.press("Enter");
    await expect(answer).toBeVisible();
    await checkPage(page, "home-question-open");
    await page.keyboard.press("Space");
    await expect(answer).toBeHidden();
  });

  test("a question has its own link, and opening that link opens the question", async ({
    page,
  }) => {
    await page.goto("/#faq-own-domain");
    const answer = page.getByText("We connect your domain with you", {
      exact: false,
    });
    await expect(answer).toBeVisible();
    await expect(page.locator("#faq-own-domain")).toBeInViewport();
    const link = page
      .locator("#faq-own-domain")
      .getByRole("link", { name: "Link to this question" });
    await expect(link).toHaveAttribute("href", "#faq-own-domain");

    // Following a link to another question on the same page opens that one too.
    await page.evaluate(() => {
      window.location.hash = "#faq-locations";
    });
    await expect(
      page.getByText("Each location has its own hours", { exact: false }),
    ).toBeVisible();
  });

  test("the answers are in the page with script switched off", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("#faq")).toContainText(
      "A guest can check out with a name, an email address and a phone number",
    );
    const question = page.locator("summary", {
      hasText: "Do guests need an account?",
    });
    await question.click();
    await expect(
      page.getByText("Signing in adds order history and rewards.", {
        exact: false,
      }),
    ).toBeVisible();
    await context.close();
  });

  test("the questions are marked up for search engines", async ({ page }) => {
    await page.goto("/");
    const names = await page
      .locator(
        '[itemtype="https://schema.org/FAQPage"] [itemtype="https://schema.org/Question"] [itemprop="name"]',
      )
      .allTextContents();
    expect(names).toHaveLength(7);
    expect(names[0]).toBe("Do I have to change my point of sale?");
    await expect(
      page.locator('[itemtype="https://schema.org/Answer"] [itemprop="text"]'),
    ).toHaveCount(7);
  });

  test("the Questions link in the header leads here", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("banner").getByLabel("Menu").click();
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Questions" })
      .click();
    await expect(page).toHaveURL(/#faq$/);
    await expect(
      page.getByRole("heading", { name: "Questions owners ask" }),
    ).toBeInViewport();
  });

  test("no step or question links to an admin screen", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page
      .locator("main a")
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? ""),
      );
    for (const href of hrefs)
      expect(href).toMatch(/^(#|\/#|\/shots\/|\/$|\/(pricing|demo)\b)/);
  });
});
