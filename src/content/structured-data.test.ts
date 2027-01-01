// @vitest-environment node

import { describe, expect, it } from "vitest";
import { ORDER_FEE_CENTS, PLAN_CENTS, SETUP_CENTS } from "@/lib/pricing";
import { PAGES, type PageId } from "./pages";
import { pageData, pricingData, siteData } from "./structured-data";

describe("what search engines are told", () => {
  it("the plans carry the prices that the pricing page shows", () => {
    const text = JSON.stringify(pricingData());
    for (const cents of [
      SETUP_CENTS.payPerOrder,
      ORDER_FEE_CENTS,
      PLAN_CENTS.monthly,
    ])
      expect(text).toContain(`"price":"${(cents / 100).toFixed(2)}"`);
  });

  it("no rating, review or number of customers, because there is none", () => {
    expect(JSON.stringify([pricingData(), siteData()])).not.toMatch(
      /rating|review|customer/i,
    );
  });

  it("a page's trail starts at home and ends at the page", () => {
    for (const id of Object.keys(PAGES) as PageId[]) {
      const { itemListElement } = pageData(id, "A page");
      expect(itemListElement).toHaveLength(2);
      expect(new URL(itemListElement[0].item).pathname).toBe("/");
      expect(new URL(itemListElement[1].item).pathname).toBe(PAGES[id].path);
    }
  });
});
