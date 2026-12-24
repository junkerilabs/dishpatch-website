import { expect, test } from "@playwright/test";
import { checkPage, watch } from "./support.ts";

// Runs against `next dev`, the only place a booking can be made while the
// submit is not connected.
test.describe("book a demo, in local development", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/demo");
    // Wait for the development server's script to be running on the page.
    await expect(page.getByRole("group", { name: "Day" })).toBeVisible({
      timeout: 60_000,
    });
  });

  test("the form is filled in and sent with the keyboard alone", async ({
    page,
  }) => {
    const form = page.getByRole("form", { name: "Book a demo" });
    await expect(form.getByRole("note")).toHaveCount(0);

    await form.getByLabel("Your name").focus();
    await page.keyboard.type("Asha Gurung");
    await page.keyboard.press("Tab");
    await expect(form.getByLabel("Restaurant name")).toBeFocused();
    await page.keyboard.type("Namche Kitchen");
    await page.keyboard.press("Tab");
    await page.keyboard.type("asha@example.com");
    await page.keyboard.press("Tab");
    await page.keyboard.type("555 010 0199");
    await page.keyboard.press("Tab");
    await expect(form.getByLabel("Locations")).toBeFocused();
    await form.getByLabel("Locations").selectOption("Two");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(form.getByLabel("Plan you have in mind")).toBeFocused();
    await form.getByLabel("Plan you have in mind").selectOption("Monthly");

    // Day: Tab reaches the group, Space picks the focused day, arrows move on.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowRight");
    const days = form.getByRole("group", { name: "Day" }).getByRole("radio");
    await expect(days.nth(1)).toBeChecked();

    // Time: taken times are skipped by the keyboard and cannot be picked.
    const times = form.getByRole("group", { name: "Time" });
    await expect(times.getByRole("radio").first()).toBeVisible();
    expect(
      await times.getByRole("radio", { disabled: true }).count(),
    ).toBeGreaterThan(0);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    const chosen = times.getByRole("radio", { checked: true });
    await expect(chosen).toHaveCount(1);
    await expect(chosen).toBeEnabled();

    await checkPage(page, "demo-filled");

    await page.keyboard.press("Tab");
    await expect(
      form.getByRole("checkbox", { name: /product news/ }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(
      form.getByRole("button", { name: "Book the call" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");

    await expect(page.getByRole("status")).toContainText(
      /Booked.+ at \d{1,2}:\d{2} [ap]m Eastern/,
    );
  });

  test("an empty form shows an error on each field and moves focus to the first", async ({
    page,
  }) => {
    const problems = watch(page);
    const form = page.getByRole("form", { name: "Book a demo" });
    await form.getByRole("button", { name: "Book the call" }).click();
    await expect(form.getByText("Enter your name.")).toBeVisible();
    await expect(form.getByText("Enter your restaurant’s name.")).toBeVisible();
    await expect(
      form.getByText("Enter an email address, like name@example.com."),
    ).toBeVisible();
    await expect(
      form.getByText("Enter a mobile number we can reach you on."),
    ).toBeVisible();
    await expect(form.getByText("Pick a day.")).toBeVisible();
    await expect(form.getByText("Pick a time.")).toBeVisible();
    await expect(form.getByLabel("Your name")).toBeFocused();
    await expect(form.getByLabel("Your name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await checkPage(page, "demo-errors");
    expect(
      problems.filter((problem) => !problem.includes("webpack-hmr")),
    ).toEqual([]);
  });

  test("a taken time is struck through and cannot be picked", async ({
    page,
  }) => {
    const form = page.getByRole("form", { name: "Book a demo" });
    await form
      .getByRole("group", { name: "Day" })
      .getByRole("radio")
      .first()
      .check();
    const taken = form
      .getByRole("group", { name: "Time" })
      .getByRole("radio", { disabled: true })
      .first();
    await expect(taken).toBeDisabled();
    await expect(taken).toHaveAccessibleName(/\(taken\)$/);
    const style = await taken.evaluate(
      (node) =>
        getComputedStyle(node.nextElementSibling as Element).textDecorationLine,
    );
    expect(style).toBe("line-through");
  });
});
