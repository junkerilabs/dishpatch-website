import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { fitsWidth } from "./support.ts";

// The site with script switched off: every page still reads, links still
// lead somewhere, and the choices still change what is shown.
test.use({ javaScriptEnabled: false });

const PAGES = [
  { path: "/", heading: "Online ordering on your own website. No commission." },
  {
    path: "/pricing",
    heading: "Start with no monthly fee. Switch when it pays to.",
  },
  { path: "/demo", heading: "Book a demo" },
  { path: "/demo/booked", heading: "No call is booked from this page yet" },
  {
    path: "/commission-calculator",
    heading: "Delivery app commission calculator",
  },
  { path: "/blog", heading: "For restaurant owners" },
  {
    path: "/blog/delivery-app-commission-cost",
    heading: "What delivery app commission really costs a restaurant",
  },
  { path: "/about", heading: `About ${SITE_NAME}` },
  { path: "/contact", heading: "Contact us" },
  { path: "/privacy", heading: "Privacy Policy" },
  { path: "/terms", heading: "Terms and Conditions" },
  { path: "/partner-terms", heading: "Partner Terms and Conditions" },
];

/** The text of each heading in the main content that can be seen. */
const shownHeadings = () =>
  [...document.querySelectorAll("main h1, main h2, main h3")]
    .filter((heading) =>
      heading.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      }),
    )
    .map((heading) => heading.textContent);

for (const { path, heading } of PAGES)
  test(`${path} reads with script off`, async ({ page, browser }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    expect(await fitsWidth(page)).toBe(true);

    // Every heading that shows with script on shows with script off too.
    const scriptOn = await browser.newPage({ javaScriptEnabled: true });
    await scriptOn.setViewportSize(
      page.viewportSize() ?? { width: 1280, height: 800 },
    );
    await scriptOn.goto(path);
    expect(await page.evaluate(shownHeadings)).toEqual(
      await scriptOn.evaluate(shownHeadings),
    );
    await scriptOn.close();

    // Pictures are plain <img> tags with a real file behind each.
    const first = page.locator("main img").first();
    if ((await first.count()) > 0) {
      await first.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          first.evaluate((image: HTMLImageElement) => image.naturalWidth),
        )
        .toBeGreaterThan(0);
    }
  });

test("the header and footer links work with script off", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("banner").getByLabel("Menu").click();
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Pricing" })
    .filter({ visible: true })
    .click();
  await expect(page).toHaveURL("/pricing");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Book a demo" })
    .click();
  await expect(page).toHaveURL("/demo");
});
