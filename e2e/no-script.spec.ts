import { expect, test } from "@playwright/test";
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

test("the demo form says that picking a time needs script, and cannot be sent", async ({
  page,
}) => {
  // Switching script off in a test does not make the browser show what is
  // inside <noscript>, as a real browser with script off does. So the page is
  // served with each <noscript> opened up, which is what that browser sees.
  await page.route("**/demo", async (route) => {
    const response = await route.fetch();
    const html = (await response.text()).replace(/<(\/?)noscript>/g, "<$1div>");
    await route.fulfill({ response, body: html });
  });
  await page.goto("/demo");
  await expect(
    page.getByText("Picking a time needs scripts switched on in your browser."),
  ).toBeVisible();
  await expect(page.getByText("Loading the days and times…")).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Book the call" }),
  ).toBeDisabled();
});
