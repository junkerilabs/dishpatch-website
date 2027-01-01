import { expect, type Page, test } from "@playwright/test";

// The opening fills the first screen on a computer, and the whole site grows
// with a large screen. Smaller screens keep the sizes they have always had.

test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, "This test sets each size itself.");
});

const rootSize = (page: Page) =>
  page.evaluate(() =>
    Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
  );

for (const [width, height] of [
  [1440, 820],
  [1920, 970],
  [2560, 1347],
] as const)
  test(`the opening fills the first screen at ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const opening = await page.locator("section.hero").boundingBox();
    const photo = await page
      .locator("section.hero")
      .getByRole("img")
      .boundingBox();
    expect((opening?.y ?? 0) + (opening?.height ?? 0)).toBeCloseTo(height, -1);
    expect(photo?.height).toBeCloseTo(opening?.height ?? 0, -1);
    expect((photo?.x ?? 0) + (photo?.width ?? 0)).toBeCloseTo(width, 0);
  });

test("text grows from 1600 px on, and not before", async ({ page }) => {
  await page.goto("/");
  for (const width of [390, 768, 1280, 1440, 1599]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await rootSize(page), `${width} px`).toBe(16);
  }
  let last = 16;
  for (const width of [1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const size = await rootSize(page);
    expect(size, `${width} px`).toBeGreaterThan(last);
    last = size;
  }
  await page.setViewportSize({ width: 5120, height: 1440 });
  expect(await rootSize(page), "and stops").toBeLessThanOrEqual(24);
});
