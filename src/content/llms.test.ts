// @vitest-environment node

import { describe, expect, it } from "vitest";
import { LATER_MONTHLY_CENTS, PLAN_CENTS, price } from "@/lib/pricing";
import { ARTICLES, articlePath } from "./articles";
import { CLAIMS } from "./claims";
import { llmsText, provenFacts } from "./llms";
import { PAGES } from "./pages";
import { CONTACT_EMAIL, SITE_NAME } from "./site";

const LIVE = {
  NEXT_PUBLIC_SITE_URL: "https://www.example.com",
  NEXT_PUBLIC_ALLOW_SEARCH: "true",
};

describe("/llms.txt", () => {
  const text = llmsText(LIVE) ?? "";

  it("does not exist until search engines are let in", () => {
    expect(llmsText({})).toBeNull();
    expect(
      llmsText({ NEXT_PUBLIC_SITE_URL: "https://www.example.com" }),
    ).toBeNull();
  });

  it("opens with the name and what it is, and ends with the address to write to", () => {
    expect(text).toMatch(new RegExp(`^# ${SITE_NAME}\n\n> `));
    expect(text).toContain("small, independent restaurants");
    expect(text.trimEnd()).toMatch(new RegExp(`- ${CONTACT_EMAIL}$`));
  });

  it("lists every page in the sitemap with its one line, and no hidden page", () => {
    for (const page of Object.values(PAGES)) {
      const address = `(https://www.example.com${page.path}): ${page.description}`;
      if (page.listed) expect(text).toContain(address);
      else expect(text).not.toContain(address);
    }
    for (const article of Object.values(ARTICLES))
      expect(text).toContain(articlePath(article));
    expect(text).not.toContain("/vs");
  });

  it("gives the prices that the pages show", () => {
    expect(text).toContain(`${price(PLAN_CENTS.monthly)} a month`);
    if (LATER_MONTHLY_CENTS !== null)
      expect(text).toContain(`${price(LATER_MONTHLY_CENTS)} a month`);
  });

  it("says only what has been checked: a waiting claim is left out", () => {
    expect(provenFacts().length).toBeGreaterThan(5);
    const waiting = CLAIMS.map((claim) => ({
      ...claim,
      status: "waiting" as const,
    }));
    expect(provenFacts(undefined, waiting)).toEqual([]);
    expect(provenFacts(["We deliver by drone."])).toEqual([]);
  });
});
