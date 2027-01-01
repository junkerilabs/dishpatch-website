import { expect, test } from "@playwright/test";
import { ARTICLES, articlePath } from "../src/content/articles.ts";
import { CONTACT_EMAIL } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

const PATHS = [
  "/commission-calculator",
  "/blog",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/partner-terms",
  ...Object.values(ARTICLES).map(articlePath),
];

for (const path of PATHS)
  test(`${path} opens, fits the screen and passes the accessibility scan`, async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, path.replaceAll("/", "-"));
    expect(problems).toEqual([]);
  });

test("the footer leads to every new page", async ({ page }) => {
  for (const name of [
    "Calculator",
    "Blog",
    "About",
    "Contact",
    "Privacy Policy",
    "Terms and Conditions",
    "Partner Terms and Conditions",
  ]) {
    await page.goto("/");
    const link = page
      .getByRole("contentinfo")
      .getByRole("link", { name, exact: true });
    const href = (await link.getAttribute("href")) as string;
    await link.click();
    await expect(page).toHaveURL(href);
  }
});

test("the blog leads to an article, and the article to its sources and the next one", async ({
  page,
}) => {
  await page.goto("/blog");
  await page
    .getByRole("main")
    .getByRole("link", { name: ARTICLES.commission.title })
    .click();
  await expect(page).toHaveURL(articlePath(ARTICLES.commission));
  await expect(
    page.getByRole("region", { name: "Sources" }).getByRole("link"),
  ).toHaveCount(ARTICLES.commission.sources.length);
  await page
    .getByRole("region", { name: "Keep reading" })
    .getByRole("link", { name: ARTICLES.phoneOrders.title })
    .click();
  await expect(page).toHaveURL(articlePath(ARTICLES.phoneOrders));
});

test("the calculator on its own page follows the owner's numbers", async ({
  page,
}) => {
  await page.goto("/commission-calculator");
  await page.getByLabel("Orders a month").fill("100");
  await expect(page.getByRole("status")).toContainText("At 100 orders");
});

test("the contact page shows the address to write to", async ({ page }) => {
  await page.goto("/contact");
  await expect(
    page.getByRole("main").getByRole("link", { name: CONTACT_EMAIL }),
  ).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
});

test("the facts for search engines can be read, and claim no ratings", async ({
  page,
}) => {
  for (const [path, type] of [
    ["/", "Organization"],
    [articlePath(ARTICLES.commission), "BlogPosting"],
  ]) {
    await page.goto(path);
    const text = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const data = JSON.parse(text as string);
    expect(data["@context"]).toBe("https://schema.org");
    expect(
      data["@graph"].map((part: { "@type": string }) => part["@type"]),
    ).toContain(type);
    expect(text).not.toMatch(/rating|review/i);
  }
});
