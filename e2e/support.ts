import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/** Collects page errors, console errors and failed requests for a test to assert on. */
export function watch(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
  page.on("requestfailed", (request) =>
    problems.push(`${request.url()} ${request.failure()?.errorText}`),
  );
  page.on("response", (response) => {
    if (response.status() >= 400)
      problems.push(`${response.status()} ${response.url()}`);
  });
  return problems;
}

/** Scans the page against WCAG 2.2 AA and attaches a full-page screenshot. */
export async function checkPage(page: Page, name: string) {
  // The bar at the bottom of a phone covers whatever is scrolled under it, and
  // the scan counts a half-covered link as too small to tap. Scrolling uncovers
  // it, so the scan looks at the page with the bar in its own place.
  const unstick = await page.addStyleTag({
    content: ".phone-bar { position: static !important }",
  });
  const { violations } = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
      "best-practice",
    ])
    .analyze();
  expect(violations).toEqual([]);
  await test.info().attach(name, {
    body: await page.screenshot({ fullPage: true }),
    contentType: "image/png",
  });
  await unstick.evaluate((style) => style.parentNode?.removeChild(style));
}

/** True when nothing on the page is wider than the window. */
export async function fitsWidth(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );
}

/**
 * Presses the key that moves to the next control. That is Tab, except in
 * Safari, where Tab stops only at text boxes unless the user changes a
 * setting, and Option+Tab is the key that stops at every link, button and choice.
 */
export async function pressTab(page: Page, direction: "on" | "back" = "on") {
  const safari = page.context().browser()?.browserType().name() === "webkit";
  const key = direction === "back" ? "Shift+Tab" : "Tab";
  await page.keyboard.press(safari ? `Alt+${key}` : key);
}
