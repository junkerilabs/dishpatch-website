import { expect, test } from "@playwright/test";
import { pressTab } from "./support.ts";

// Every link, button, choice and field on every page can be reached with the
// Tab key alone, and shows where the keyboard is when it gets there.
const PAGES = [
  "/",
  "/pricing",
  "/demo",
  "/demo/booked",
  "/commission-calculator",
  "/blog",
  "/blog/delivery-app-commission-cost",
  "/help",
  "/help/add-team-member",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/partner-terms",
];

/** What Tab should stop at: one stop per link, button, field or question, and one per set of choices. */
const STOPS =
  "a[href], button:not([disabled]), summary, select, textarea, input:not([type=hidden]):not([disabled])";

for (const path of PAGES)
  test(`${path}: Tab reaches every control, in page order, and focus shows`, async ({
    page,
  }) => {
    await page.goto(path);

    const expected = await page.evaluate((selector) => {
      const seenGroups = new Set<string>();
      const stops: string[] = [];
      for (const element of document.querySelectorAll<HTMLElement>(selector)) {
        if (!element.checkVisibility({ visibilityProperty: true })) continue;
        if (element.closest("details:not([open]) > :not(summary)")) continue;
        if (element instanceof HTMLInputElement && element.type === "radio") {
          // A set of radio buttons is one stop; the arrow keys move inside it.
          if (seenGroups.has(element.name)) continue;
          seenGroups.add(element.name);
          stops.push(`radio:${element.name}`);
          continue;
        }
        element.dataset.stop = String(stops.length);
        stops.push(`${element.tagName.toLowerCase()}:${stops.length}`);
      }
      return stops;
    }, STOPS);
    expect(expected.length).toBeGreaterThan(3);

    const reached: string[] = [];
    const unmarked: string[] = [];
    for (let presses = 0; presses < expected.length + 5; presses++) {
      await pressTab(page);
      const stop = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        const ring =
          (style.outlineStyle !== "none" &&
            Number.parseFloat(style.outlineWidth) >= 2) ||
          style.boxShadow !== "none";
        // A radio button is drawn by its label, so the ring may be on the label.
        const label = element.closest("label") ?? element.parentElement;
        const labelStyle = label ? getComputedStyle(label) : null;
        const labelRing =
          !!labelStyle &&
          ((labelStyle.outlineStyle !== "none" &&
            Number.parseFloat(labelStyle.outlineWidth) >= 2) ||
            labelStyle.boxShadow !== "none");
        const name =
          element instanceof HTMLInputElement && element.type === "radio"
            ? `radio:${element.name}`
            : `${element.tagName.toLowerCase()}:${element.dataset.stop}`;
        return { name, shown: ring || labelRing };
      });
      if (!stop) break;
      if (reached.includes(stop.name)) break;
      reached.push(stop.name);
      if (!stop.shown) unmarked.push(stop.name);
    }

    expect(
      reached,
      "Tab stops at every control, in the order it is on the page",
    ).toEqual(expected);
    expect(unmarked, "every stop shows a focus ring").toEqual([]);
  });
