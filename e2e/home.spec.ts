import { expect, test } from "@playwright/test";
import { checkPage, fitsWidth, pressTab, watch } from "./support.ts";

test.describe("home: opening and ordering", () => {
  test("shows the headline and the kitchen photo, and no cost figures", async ({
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

    // Hidden for now: SHOW_COST_STRIP in src/content/site.ts.
    await expect(
      page.getByRole("region", { name: "What it costs" }),
    ).toHaveCount(0);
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
      // The photo covers its box, so in a tall box it is drawn wider than the box.
      const box = image.getBoundingClientRect();
      const shape = image.naturalWidth / image.naturalHeight;
      return {
        file: image.currentSrc,
        needed:
          Math.max(box.width, box.height * shape) * window.devicePixelRatio,
      };
    });
    // The saved file is the smallest of 360, 720, 828, 1080, 1280 and 1900 px that is still sharp here.
    const fileWidth = Number(
      drawn.file.match(/kitchen-flame-(\d+)\.webp$/)?.[1],
    );
    const wanted =
      [360, 720, 828, 1080, 1280, 1900].find((w) => w >= drawn.needed) ?? 1900;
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

test("the price, Book a demo and See pricing show without scrolling", async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/");
  const main = page.getByRole("main");
  for (const part of [
    main
      .getByText("from $149 a month for early adopters", { exact: false })
      .first(),
    main.getByRole("link", { name: "Book a demo" }).first(),
    main.getByRole("link", { name: "See pricing" }).first(),
  ])
    await expect(part).toBeInViewport({ ratio: 1 });
});

test.describe("the bar at the bottom of a phone", () => {
  const bar = (page: import("@playwright/test").Page) =>
    page.getByRole("navigation", { name: "Pricing and demo" });

  test("stays away from the opening, shows after it, and never covers the closing call", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "phones only");
    for (const width of [360, 390]) {
      await page.setViewportSize({ width, height: 740 });
      await page.goto("/");
      await expect(bar(page)).not.toBeInViewport();
      await page.evaluate(() =>
        document
          .querySelector("#cost")
          ?.scrollIntoView({ behavior: "instant" }),
      );
      // A phone rounds the last part of a pixel away, so not quite all of it.
      await expect(bar(page)).toBeInViewport({ ratio: 0.98 });
      await expect(
        bar(page).getByRole("link", { name: "See pricing" }),
      ).toHaveAttribute("href", "/pricing");
      for (const link of await bar(page).getByRole("link").all()) {
        const box = await link.boundingBox();
        expect(box?.height).toBeGreaterThanOrEqual(44);
      }
      await page.evaluate(() =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "instant",
        }),
      );
      // At the end of the page the bar stays where its part of the page ends.
      const closing = await page
        .getByRole("heading", { name: "See it running before you decide" })
        .boundingBox();
      const last = await bar(page).boundingBox();
      expect((last?.y ?? 0) + (last?.height ?? 0)).toBeLessThan(
        closing?.y ?? 0,
      );
    }
  });

  test("is not there on a wide screen", async ({ page, isMobile }) => {
    test.skip(isMobile, "wide screens only");
    await page.goto("/");
    await expect(bar(page)).toBeHidden();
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
