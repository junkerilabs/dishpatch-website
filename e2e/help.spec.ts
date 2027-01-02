import { expect, test } from "@playwright/test";
import { checkPage, fitsWidth, watch } from "./support.ts";

const PATHS = [
  "/help",
  "/help/topics/orders",
  "/help/add-team-member",
  "/help/zoom-and-dark-mode",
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

test("the search answers while somebody types, and Back returns to the results", async ({
  page,
}) => {
  await page.goto("/help");
  const box = page.getByRole("searchbox", { name: "Search help" });
  await box.fill("refnd");
  const results = page.getByRole("list", { name: "Results" });
  const refund = results.getByRole("link", {
    name: /^How do I refund an order/,
  });
  await expect(refund).toBeVisible();
  await expect(page.getByRole("heading", { name: "First day" })).toBeHidden();
  await checkPage(page, "-help-results");
  await refund.click();
  await expect(page).toHaveURL("/help/refund-an-order");
  await page.goBack();
  await expect(box).toHaveValue("refnd");
  await expect(refund).toBeVisible();

  await box.fill("xylophone");
  await expect(page.getByRole("status")).toContainText("No results");
  await box.fill("");
  await expect(page.getByRole("heading", { name: "First day" })).toBeVisible();
});

test("an article's page searches too, and Enter opens the first result", async ({
  page,
}) => {
  await page.goto("/help/add-team-member");
  const box = page.getByRole("searchbox", { name: "Search help" });
  await box.fill("split check");
  await box.press("Enter");
  await expect(page).toHaveURL(/\/help\?q=split/);
  await expect(page.getByRole("list", { name: "Results" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Search help" }).press("Enter");
  await expect(page).toHaveURL("/help/split-a-check");
});

test("the header leads to the help center", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("banner").locator("summary").click();
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Help", exact: true })
    .click();
  await expect(page).toHaveURL("/help");
});
