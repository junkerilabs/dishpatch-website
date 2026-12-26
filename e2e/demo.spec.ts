import { expect, test } from "@playwright/test";
import { SITE_NAME } from "../src/content/site.ts";
import { checkPage, fitsWidth, watch } from "./support.ts";

// These run against the built site, where bookings are switched off.
test.describe("book a demo, on a built site", () => {
  test("shows the page and the form, and passes the accessibility scan", async ({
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
    const form = page.getByRole("form", { name: "Book a demo" });
    for (const label of [
      "Your name",
      "Restaurant name",
      "Email",
      "Mobile number",
      "Locations",
      "Online orders today",
      "Plan you have in mind",
    ])
      await expect(form.getByLabel(label, { exact: true })).toBeVisible();
    await expect(
      form.getByRole("heading", { name: /Pick a time/ }),
    ).toContainText("Eastern time");
    expect(await fitsWidth(page)).toBe(true);
    await checkPage(page, "demo");
    expect(problems).toEqual([]);
  });

  test("the button is off and the page says bookings open soon", async ({
    page,
  }) => {
    const sent: string[] = [];
    page.on("request", (request) => {
      // Links are prefetched with GET and HEAD. Anything else would be a booking being sent.
      if (!["GET", "HEAD"].includes(request.method()))
        sent.push(`${request.method()} ${request.url()}`);
    });
    await page.goto("/demo");
    const form = page.getByRole("form", { name: "Book a demo" });
    await expect(form.getByRole("note")).toHaveText(
      "Online booking opens soon. This form cannot send a booking yet.",
    );
    await expect(
      form.getByRole("button", { name: "Book the call" }),
    ).toBeDisabled();
    // No made-up times are offered while there is no calendar behind the form.
    await expect(
      form.getByText(
        "Days and times will show here when online booking opens.",
      ),
    ).toBeVisible();
    await expect(form.getByRole("radio")).toHaveCount(0);

    // Pressing Enter in a field sends nothing either.
    await form.getByLabel("Your name").fill("Asha Gurung");
    await form.getByLabel("Restaurant name").fill("Namche Kitchen");
    await form.getByLabel("Email", { exact: true }).fill("asha@example.com");
    await form.getByLabel("Mobile number").fill("555 010 0199");
    await form.getByLabel("Mobile number").press("Enter");
    await expect(page).toHaveURL("/demo");
    await expect(page.getByRole("status")).toHaveCount(0);
    expect(sent).toEqual([]);
  });

  test("the product news box is not ticked beforehand", async ({ page }) => {
    await page.goto("/demo");
    await expect(
      page.getByRole("checkbox", { name: /product news/ }),
    ).not.toBeChecked();
  });

  test("a plan box carries its plan into the form", async ({ page }) => {
    await page.goto("/pricing");
    await page.getByRole("link", { name: "Choose Annual" }).click();
    await expect(page).toHaveURL("/demo?plan=annual");
    await expect(page.getByLabel("Plan you have in mind")).toHaveValue(
      "Annual",
    );

    await page.goto("/pricing");
    await page.getByRole("link", { name: "Start on Pay per order" }).click();
    await expect(page).toHaveURL("/demo?plan=pay-per-order");
    await expect(page.getByLabel("Plan you have in mind")).toHaveValue(
      "Pay per order",
    );

    await page.goto("/demo");
    await expect(page.getByLabel("Plan you have in mind")).toHaveValue(
      "Not sure yet",
    );
  });

  test("every call to action on the home and pricing pages leads to Book a demo", async ({
    page,
  }) => {
    for (const path of ["/", "/pricing"]) {
      await page.goto(path);
      const demoLinks = page.getByRole("link", {
        name: /^(Book a demo|Reach out to get set up|Start on Pay per order|Choose Monthly|Choose Annual)$/,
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

test("with script on, the note about script is not shown", async ({ page }) => {
  await page.goto("/demo");
  await expect(
    page.getByText("Picking a time needs scripts switched on in your browser."),
  ).toHaveCount(0);
});
