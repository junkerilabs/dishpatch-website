import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, pressTab, watch } from "./support.ts";

test("the home page opens, fits the screen and passes the accessibility scan", async ({
  page,
}) => {
  const problems = watch(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(new RegExp(SITE_NAME));
  expect(await fitsWidth(page)).toBe(true);
  await checkPage(page, "home");
  expect(problems).toEqual([]);
});

test("the header and footer are on the page, in the house look", async ({
  page,
}) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(
    header.getByRole("link", { name: `${SITE_NAME} home` }),
  ).toBeVisible();
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("no commission on food");
  await expect(footer).toContainText(
    `© ${new Date().getFullYear()} ${SITE_NAME}`,
  );

  // Tokens from the design source: paper behind, ink text, Red Hat type.
  const body = page.locator("body");
  await expect(body).toHaveCSS("background-color", "rgb(246, 242, 233)");
  await expect(body).toHaveCSS("color", "rgb(20, 17, 15)");
  await expect(body).toHaveCSS("font-family", /^redHatText/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
    "font-family",
    /^redHatDisplay/,
  );
  // The font files really load, and they are preloaded from the <head>.
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(() => [
      document.fonts.check("800 40px redHatDisplay"),
      document.fonts.check("400 17px redHatText"),
    ]),
  ).toEqual([true, true]);
  await expect(
    page.locator('head link[rel="preload"][as="font"][type="font/woff2"]'),
  ).toHaveCount(2);
});

test("no page offers a sign-in link", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /sign in/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /sign in/i })).toHaveCount(0);
});

test("the keyboard reaches a skip link first", async ({ page }) => {
  await page.goto("/");
  await pressTab(page);
  const skip = page.getByRole("link", { name: "Skip to the content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});

test("an address that does not exist shows a page that leads home", async ({
  page,
}) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "This page is not here" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
});
