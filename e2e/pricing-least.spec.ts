import { expect, test } from "@playwright/test";
import { checkPage, fitsWidth, watch } from "./support.ts";

const shownTable = (page: import("@playwright/test").Page) =>
  page.locator("table.tbl").filter({ visible: true });

test.describe("pricing: which plan costs least", () => {
  test("opens on 150 card orders with Annual lowest, and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/pricing");
    await expect(
      page.getByRole("heading", { name: "Which plan costs least" }),
    ).toBeVisible();
    await expect(page.getByRole("radio", { name: "150" })).toBeChecked();
    await expect(shownTable(page)).toHaveCount(1);
    await expect(shownTable(page).getByRole("rowheader")).toHaveText([
      "Pay per order",
      "Monthly",
      "Annual · lowest",
    ]);
    await expect(
      shownTable(page).getByRole("row").nth(1).getByRole("cell"),
    ).toHaveText(["$0.00", "$150.00", "$150.00"]);
    await expect(
      page.getByText(
        "A flat plan passes Pay per order at 99 card orders a month on Monthly and 79 on Annual.",
        { exact: false },
      ),
    ).toBeVisible();
    await expect(
      page.getByText("Additional card processing fees may apply.", {
        exact: false,
      }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "pricing-least");
    expect(problems).toEqual([]);
  });

  test("60 orders makes Pay per order lowest; 400 makes Annual lowest", async ({
    page,
  }) => {
    await page.goto("/pricing");
    await page.getByRole("radio", { name: "60" }).check();
    await expect(shownTable(page)).toHaveCount(1);
    await expect(shownTable(page).getByRole("rowheader")).toHaveText([
      "Pay per order · lowest",
      "Monthly",
      "Annual",
    ]);
    await expect(
      page.getByText(
        "At this volume Pay per order costs least each month, and your guests pay all of it.",
        { exact: true },
      ),
    ).toBeVisible();

    await page.getByRole("radio", { name: "400" }).check();
    await expect(shownTable(page).getByRole("rowheader")).toHaveText([
      "Pay per order",
      "Monthly",
      "Annual · lowest",
    ]);
    await expect(
      shownTable(page).getByRole("row").nth(1).getByRole("cell"),
    ).toHaveText(["$0.00", "$400.00", "$400.00"]);
  });

  test("the arrow keys change the number of orders and the result is announced", async ({
    page,
  }) => {
    await page.goto("/pricing");
    await page.getByRole("radio", { name: "150" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("radio", { name: "60" })).toBeChecked();
    await expect(page.locator("main").getByRole("status")).toHaveText(
      "60 card orders a month. At this volume Pay per order costs least each month, and your guests pay all of it.",
    );
  });

  test("the table fits its box at this width, with nothing cut off", async ({
    page,
  }) => {
    await page.goto("/pricing");
    for (const orders of ["60", "150", "400"]) {
      await page.getByRole("radio", { name: orders }).check();
      const sizes = await shownTable(page).evaluate((table) => {
        const box = table.parentElement as HTMLElement;
        return {
          table: table.getBoundingClientRect().width,
          box: box.getBoundingClientRect().width,
          scroll: box.scrollWidth,
          client: box.clientWidth,
        };
      });
      expect(sizes.table).toBeLessThanOrEqual(sizes.box + 0.5);
      expect(sizes.scroll).toBeLessThanOrEqual(sizes.client);
    }
    expect(await fitsWidth(page)).toBe(true);
  });

  test("the default table reads with script switched off", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/pricing");
    await expect(shownTable(page)).toHaveCount(1);
    await expect(shownTable(page)).toContainText("Annual · lowest");
    await page.getByRole("radio", { name: "60" }).check();
    await expect(shownTable(page)).toContainText("Pay per order · lowest");
    await context.close();
  });
});
