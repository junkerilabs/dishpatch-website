import { expect, test } from "@playwright/test";
import { checkPage, fitsWidth, pressTab, watch } from "./support.ts";

test.describe("home: opening, cost figures and ordering", () => {
  test("shows the headline, the kitchen photo and the three cost figures", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Online ordering on your own website. No commission.",
      }),
    ).toBeVisible();
    const hero = page.getByRole("img", {
      name: /cook laughs .* restaurant kitchen/,
    });
    await expect(hero).toBeVisible();
    await expect(
      page.getByText("Namche Kitchen, a sample restaurant"),
    ).toBeVisible();

    const costs = page.getByRole("region", { name: "What it costs" });
    await expect(costs.getByRole("definition")).toHaveText([
      "$0",
      "$0 a month",
      "2.9% + 30¢",
    ]);
    await expect(
      page.getByRole("heading", { name: "A site your guests can order from" }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "home-opening");
    expect(problems).toEqual([]);
  });

  test("the first picture is loaded first, in a size fit for the screen, and nothing jumps", async ({
    page,
  }) => {
    await page.goto("/");
    // Preloaded from the <head>, so the browser fetches it before it reads the body.
    await expect(
      page.locator(
        'head link[rel="preload"][as="image"][imagesrcset*="kitchen-flame"]',
      ),
    ).toHaveCount(1);
    const hero = page.getByRole("img", {
      name: /cook laughs .* restaurant kitchen/,
    });
    const drawn = await hero.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return {
        file: image.currentSrc,
        needed: image.getBoundingClientRect().width * window.devicePixelRatio,
      };
    });
    // The saved file is the smallest of 360, 720, 828, 1080 and 1280 px that is still sharp here.
    const fileWidth = Number(
      drawn.file.match(/kitchen-flame-(\d+)\.webp$/)?.[1],
    );
    const wanted =
      [360, 720, 828, 1080, 1280].find((w) => w >= drawn.needed) ?? 1280;
    expect(fileWidth).toBe(wanted);

    // The pictures further down wait until they are needed.
    await expect(
      page.getByRole("img", { name: /Checkout on a phone/ }),
    ).toHaveAttribute("loading", "lazy");

    // Layout shift across load and a full scroll stays at zero.
    const shift = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as (PerformanceEntry & {
              value: number;
              hadRecentInput: boolean;
            })[])
              if (!entry.hadRecentInput) total += entry.value;
          }).observe({ type: "layout-shift", buffered: true });
          window.scrollTo(0, document.body.scrollHeight);
          setTimeout(() => resolve(total), 600);
        }),
    );
    expect(shift).toBeLessThan(0.01);
  });

  test("the Product link in the header goes to the product section", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("banner").getByLabel("Menu").click();
    await page.getByRole("link", { name: "Product" }).click();
    await expect(page).toHaveURL(/#product$/);
    await expect(
      page.getByRole("heading", { name: "A site your guests can order from" }),
    ).toBeInViewport();
  });
});

test.describe("the phone menu", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button shows only at phone width");
    await page.goto("/");
  });

  test("opens and closes with the keyboard and returns focus to its button", async ({
    page,
  }) => {
    const button = page.getByRole("banner").getByLabel("Menu");
    const link = page
      .getByRole("navigation", { name: "Main, phone" })
      .getByRole("link", { name: "Product" });
    await expect(link).toBeHidden();
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(link).toBeVisible();
    await checkPage(page, "phone-menu-open");
    await pressTab(page);
    await expect(link).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(link).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("closes when a link is chosen or the page is tapped", async ({
    page,
  }) => {
    const button = page.getByRole("banner").getByLabel("Menu");
    const nav = page.getByRole("navigation", { name: "Main, phone" });
    await button.click();
    await nav.getByRole("link", { name: "Product" }).click();
    await expect(nav).toBeHidden();
    await button.click();
    await expect(nav).toBeVisible();
    // Tap the page below the open menu.
    await page.mouse.click(195, 760);
    await expect(nav).toBeHidden();
  });

  test("the desktop links are hidden at phone width", async ({ page }) => {
    await expect(
      page.getByRole("navigation", { name: "Main", exact: true }),
    ).toBeHidden();
  });
});

test("at desktop width the header shows its links and no menu button", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "desktop only");
  await page.goto("/");
  await expect(
    page
      .getByRole("navigation", { name: "Main", exact: true })
      .getByRole("link", { name: "Product" }),
  ).toBeVisible();
  await expect(page.getByRole("banner").getByLabel("Menu")).toBeHidden();
});
