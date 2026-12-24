import { expect, test } from "@playwright/test";
import { checkPage, fitsWidth, watch } from "./support.ts";

test("the home page opens, fits the screen and passes the accessibility scan", async ({
  page,
}) => {
  const problems = watch(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(/Dishpatch/);
  expect(await fitsWidth(page)).toBe(true);
  await checkPage(page, "home");
  expect(problems).toEqual([]);
});
