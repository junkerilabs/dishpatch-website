import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Partner from "@/app/partner-terms/page";
import Privacy from "@/app/privacy/page";
import Terms from "@/app/terms/page";
import {
  LATER_MONTHLY_CENTS,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PROCESSING_LABEL,
  price,
  SETUP_CENTS,
  usd,
} from "@/lib/pricing";
import { CONTACT_EMAIL, LEGAL_UPDATED, SITE_NAME } from "./site";

const textOf = (Page: () => React.ReactElement) => {
  const root = document.createElement("div");
  root.innerHTML = renderToStaticMarkup(<Page />);
  return (root.querySelector("main")?.textContent ?? "").replace(/\s+/g, " ");
};
const PAGES = { Privacy, Terms, Partner };

// These pages are agreements, not sales text, so src/content/claims.ts does
// not list their sentences. What they say of the product and its prices is
// held to the rest of the site here.
describe("the pages of terms", () => {
  it.each(Object.entries(PAGES))(
    "%s has no gap left, names us, gives the address and its day",
    (_, Page) => {
      const text = textOf(Page);
      expect(text).not.toMatch(/\[|\]|TODO|lorem|to be confirmed/i);
      expect(text).toContain(SITE_NAME);
      expect(text).toContain(CONTACT_EMAIL);
      const root = document.createElement("div");
      root.innerHTML = renderToStaticMarkup(<Page />);
      expect(root.querySelector("time")?.dateTime).toBe(LEGAL_UPDATED);
      // The only mail address on a public page is ours.
      expect(new Set(text.match(/[\w.+-]+@[\w-]+\.\w+/g))).toEqual(
        new Set([CONTACT_EMAIL]),
      );
    },
  );

  it("the partner terms take every price from the shared prices", () => {
    const text = textOf(Partner);
    for (const figure of [
      usd(ORDER_FEE_CENTS),
      price(SETUP_CENTS.payPerOrder),
      `${price(PLAN_CENTS.monthly)} a month`,
      PROCESSING_LABEL,
      ...(LATER_MONTHLY_CENTS === null
        ? []
        : [`${price(LATER_MONTHLY_CENTS)} a month`]),
    ])
      expect(text).toContain(figure);
    expect(text).toContain("No plan takes a commission on your food.");
  });

  it("the privacy page says what may be used and that none of it is set today", () => {
    const text = textOf(Privacy);
    expect(text).toContain("We may use Google remarketing pixels or cookies");
    expect(text).toContain("None of these is set on this website today.");
    expect(text).toContain("Cloudflare Web Analytics");
  });
});
