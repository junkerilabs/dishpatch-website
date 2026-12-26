import { expect, test } from "@playwright/test";

// The one place a browser test spells the name out: it checks what a person
// sees, not what the code says the name is.
const NAME = "Coneeko";
const OLD_NAME = /dishpatch/i;

test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, "the words are the same at every width");
});

for (const path of ["/", "/pricing", "/demo", "/demo/booked", "/no-such-page"])
  test(`${path} shows the name and never the old one: text, title, labels and tags`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(new RegExp(NAME));
    await expect(
      page.getByRole("banner").getByRole("link", { name: `${NAME} home` }),
    ).toHaveText(NAME.toLowerCase());
    await expect(page.getByRole("contentinfo")).toContainText(NAME);
    // Everything a person, a screen reader or a preview can read: the text and
    // every tag's attributes. Scripts and styles are left out.
    const readable = await page.evaluate(() => {
      const copy = document.documentElement.cloneNode(true) as HTMLElement;
      for (const hidden of copy.querySelectorAll("script, style"))
        hidden.remove();
      return copy.outerHTML;
    });
    expect(readable).not.toMatch(OLD_NAME);
  });
