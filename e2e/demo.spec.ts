import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

// These run against the built site, where bookings are switched off.
test.describe("book a demo, on a built site", () => {
  test("shows the page, and passes the accessibility scan", async ({
    page,
  }) => {
    const problems = watch(page);
    await page.goto("/demo");
    await expect(page).toHaveTitle(`Book a demo · ${SITE_NAME}`);
    await expect(
      page.getByRole("heading", { level: 1, name: "Book a demo" }),
    ).toBeVisible();
    await expect(
      page.getByText("A 20-minute video call", { exact: false }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /^The admin’s Today screen/ }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "demo");
    expect(problems).toEqual([]);
  });

  test("says bookings open soon, with no field to fill in for nothing", async ({
    page,
  }) => {
    await page.goto("/demo");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: "Online booking opens soon." }),
    ).toBeVisible();
    await expect(page.getByRole("form")).toHaveCount(0);
    await expect(page.getByRole("textbox")).toHaveCount(0);
  });

  test("a plan box leads to Book a demo and carries its plan", async ({
    page,
  }) => {
    await page.goto("/pricing");
    await page.getByRole("link", { name: "Choose Annual" }).click();
    await expect(page).toHaveURL("/demo?plan=annual");
  });

  test("every call to action on the home and pricing pages leads to Book a demo", async ({
    page,
  }) => {
    for (const path of ["/", "/pricing"]) {
      await page.goto(path);
      const demoLinks = page.getByRole("link", {
        name: /^(Book a demo|Reach out to get set up|Start on Pay per order|Choose Pay per order|Choose Monthly|Choose Annual)$/,
      });
      const hrefs = await demoLinks.evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")),
      );
      expect(hrefs.length).toBeGreaterThan(2);
      for (const href of hrefs)
        expect(href).toMatch(/^\/demo(\?plan=[a-z-]+)?$/);
    }
    await page.goto("/");
    await page
      .getByRole("main")
      .getByRole("link", { name: "Book a demo" })
      .first()
      .click();
    await expect(page).toHaveURL("/demo");
  });

  test("the header's Book a demo button shows on a phone too", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Book a demo" }),
    ).toBeVisible();
    expect(await fitsWidth(page)).toBe(true);
  });
});
