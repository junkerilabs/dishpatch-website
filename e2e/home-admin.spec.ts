import { expect, test } from "@playwright/test";
import { checkPage, fitsWidth, pressTab, watch } from "./support.ts";

const MENU = /^The menu editor/;
const REPORTS = /^The reports screen/;
const PAYMENTS = /^The payments screen/;

test.describe("home: live orders, rewards and the admin switcher", () => {
  test("shows live orders and rewards and passes the accessibility scan", async ({
    page,
    isMobile,
  }) => {
    const problems = watch(page);
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Every order in one list" }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /^The live orders list/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Rewards and promo codes that bring guests back",
      }),
    ).toBeVisible();
    // The board drops the rewards screenshot and the admin switcher on a phone.
    const promos = page.getByRole("img", {
      name: /^The rewards and promos screen/,
    });
    const switcher = page.getByRole("group", { name: "Show me" });
    if (isMobile) {
      await expect(promos).toBeHidden();
      await expect(switcher).toBeHidden();
    } else {
      await expect(promos).toBeVisible();
      await expect(switcher).toBeVisible();
    }
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "home-admin");
    expect(problems).toEqual([]);
  });

  test("on a phone the wide screenshot scrolls inside its own box", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "phone only");
    await page.goto("/");
    const link = page.getByRole("link", { name: /^The live orders list/ });
    const sizes = await link.evaluate((node) => {
      const box = node.parentElement as HTMLElement;
      return { inner: box.scrollWidth, outer: box.clientWidth };
    });
    expect(sizes.inner).toBeGreaterThan(sizes.outer);
    // The keyboard can get into the box, and the page itself still fits.
    await link.focus();
    await expect(link).toBeFocused();
    expect(await fitsWidth(page)).toBe(true);
  });
});

test.describe("the admin switcher", () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(isMobile, "the switcher is desktop only, as on the board");
  });

  test("a click changes the picture and the text together", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("img", { name: MENU })).toBeVisible();
    await expect(
      page.getByText(/One switch marks an item sold out/),
    ).toBeVisible();
    await expect(page.getByRole("img", { name: REPORTS })).toBeHidden();

    await page.getByRole("radio", { name: "Reports" }).check();
    await expect(page.getByRole("radio", { name: "Reports" })).toBeChecked();
    await expect(page.getByRole("img", { name: REPORTS })).toBeVisible();
    await expect(page.getByText(/Sales and orders for each day/)).toBeVisible();
    await expect(page.getByRole("img", { name: MENU })).toBeHidden();
    await expect(
      page.getByText(/One switch marks an item sold out/),
    ).toBeHidden();
  });

  test("the arrow keys change it, and focus shows", async ({ page }) => {
    await page.goto("/");
    // Arrive at the choices with the keyboard, as someone using one would:
    // a browser shows the focus ring only after a key has been used.
    await page.getByRole("radio", { name: "Menu" }).focus();
    await pressTab(page, "back");
    await pressTab(page);
    await expect(page.getByRole("radio", { name: "Menu" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name: "Payments" })).toBeChecked();
    await expect(page.getByRole("img", { name: PAYMENTS })).toBeVisible();
    await expect(
      page.getByText(/Card payments go to your own Stripe account/),
    ).toBeVisible();
    const outline = await page
      .getByRole("radio", { name: "Payments" })
      .evaluate(
        (node) =>
          getComputedStyle(node.nextElementSibling as Element).outlineStyle,
      );
    expect(outline).toBe("solid");
    await checkPage(page, "home-admin-payments");
  });

  test("a picture that is not showing loads only when it is chosen", async ({
    page,
  }) => {
    const loaded: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("/shots/")) loaded.push(request.url());
    });
    await page.goto("/");
    await page.getByRole("group", { name: "Show me" }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("img", { name: MENU })).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(loaded.some((url) => url.includes("admin-menu"))).toBe(true);
    expect(loaded.some((url) => url.includes("admin-reports"))).toBe(false);
    expect(loaded.some((url) => url.includes("admin-payments"))).toBe(false);

    await page.getByRole("radio", { name: "Reports" }).check();
    await expect
      .poll(() => loaded.some((url) => url.includes("admin-reports")))
      .toBe(true);
    expect(loaded.some((url) => url.includes("admin-payments"))).toBe(false);
  });

  test("works with script switched off", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(
      page.getByText(/One switch marks an item sold out/),
    ).toBeVisible();
    await page.getByRole("radio", { name: "Payments" }).check();
    await expect(
      page.getByText(/Card payments go to your own Stripe account/),
    ).toBeVisible();
    await expect(
      page.getByText(/One switch marks an item sold out/),
    ).toBeHidden();
    await expect(page.getByRole("img", { name: PAYMENTS })).toBeVisible();
    await context.close();
  });
});
