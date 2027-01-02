import { expect, test } from "@playwright/test";

// Nothing may run off the side of the screen, from a small phone to a wide monitor.
const WIDTHS = [360, 390, 768, 1280, 1440, 1920, 2560, 3440];
const PAGES = [
  "/",
  "/pricing",
  "/demo",
  "/demo/booked",
  "/no-such-page",
  "/commission-calculator",
  "/blog",
  "/blog/delivery-app-commission-cost",
  "/blog/take-orders-on-your-own-website",
  "/blog/phone-orders-with-fewer-mistakes",
  "/help",
  "/help?q=refund",
  "/help/topics/orders",
  "/help/add-team-member",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/partner-terms",
];

test.beforeEach(({ isMobile }) => {
  test.skip(
    isMobile,
    "This test sets each width itself, so one run covers them all.",
  );
});

for (const width of WIDTHS)
  for (const path of PAGES)
    test(`${path} fits a screen ${width} px wide`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      // Open every group and question, so what is folded away is measured too.
      await page.evaluate(() => {
        for (const details of document.querySelectorAll("details"))
          details.open = true;
      });

      const result = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth;
        const insideScroller = (element: Element) => {
          for (let box = element.parentElement; box; box = box.parentElement) {
            const { overflowX } = getComputedStyle(box);
            if (
              overflowX === "auto" ||
              overflowX === "scroll" ||
              overflowX === "hidden"
            )
              return true;
          }
          return false;
        };
        const outside: string[] = [];
        for (const element of document.querySelectorAll("body *")) {
          const box = element.getBoundingClientRect();
          if (box.width === 0 || box.height === 0) continue;
          if (box.right <= limit + 1 && box.left >= -1) continue;
          if (insideScroller(element)) continue;
          outside.push(
            `${element.tagName.toLowerCase()}.${element.className} ${Math.round(box.left)}–${Math.round(box.right)}`,
          );
        }
        return {
          pageWidth: document.documentElement.scrollWidth,
          limit,
          outside: outside.slice(0, 5),
        };
      });

      expect(
        result.pageWidth,
        "the page does not scroll sideways",
      ).toBeLessThanOrEqual(result.limit);
      expect(result.outside, "nothing sticks out past the edge").toEqual([]);
    });
