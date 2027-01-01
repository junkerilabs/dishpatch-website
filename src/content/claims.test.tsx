import { readFileSync } from "node:fs";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import About from "@/app/about/page";
import Commission from "@/app/blog/delivery-app-commission-cost/page";
import Blog from "@/app/blog/page";
import PhoneOrders from "@/app/blog/phone-orders-with-fewer-mistakes/page";
import OwnWebsite from "@/app/blog/take-orders-on-your-own-website/page";
import Calculator from "@/app/commission-calculator/page";
import Contact from "@/app/contact/page";
import Booked from "@/app/demo/booked/page";
import Demo from "@/app/demo/page";
import Home from "@/app/page";
import Pricing from "@/app/pricing/page";
import VsChowNow from "@/app/vs/chownow/page";
import VsLightspeed from "@/app/vs/lightspeed/page";
import VsOwner from "@/app/vs/owner/page";
import Compare from "@/app/vs/page";
import VsToast from "@/app/vs/toast/page";
import { isSentence, sentencesOn } from "@/test/sentences";
import {
  CLAIMS,
  type Claim,
  claimsStoppingLaunch,
  NOT_CLAIMS,
  withoutFigures,
} from "./claims";
import { claimsDocument } from "./claims-document";
import { baseMetadata } from "./pages";
import { SITE_NAME } from "./site";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => "/",
}));

const PAGES: Record<string, () => ReactElement> = {
  "/": Home,
  "/pricing": Pricing,
  "/demo": Demo,
  "/demo/booked": Booked,
  "/commission-calculator": Calculator,
  "/blog": Blog,
  "/about": About,
  "/contact": Contact,
};

/**
 * An article is advice, a comparison quotes another company, and its outside facts carry their sources under it.
 * What it says about us is a claim like any other.
 */
const ARTICLE_PAGES: Record<string, () => ReactElement> = {
  "/blog/delivery-app-commission-cost": Commission,
  "/blog/take-orders-on-your-own-website": OwnWebsite,
  "/blog/phone-orders-with-fewer-mistakes": PhoneOrders,
  "/vs": Compare,
  "/vs/owner": VsOwner,
  "/vs/chownow": VsChowNow,
  "/vs/toast": VsToast,
  "/vs/lightspeed": VsLightspeed,
};
const ABOUT_US = new RegExp(`${SITE_NAME}|\\b(we|our|us)\\b`, "i");

/** Every sentence on the site, figures taken out, with the first page it is on. */
function sentencesOnTheSite() {
  const found = new Map<string, string>();
  for (const [path, Page] of Object.entries({ ...PAGES, ...ARTICLE_PAGES })) {
    const root = document.createElement("div");
    root.innerHTML = renderToStaticMarkup(<Page />);
    for (const sentence of sentencesOn(root).filter(isSentence)) {
      if (path in ARTICLE_PAGES && !ABOUT_US.test(sentence)) continue;
      const key = withoutFigures(sentence);
      if (!found.has(key)) found.set(key, path);
    }
  }
  return found;
}

const claimed = CLAIMS.flatMap((claim) => claim.says);
const notClaims = NOT_CLAIMS.flatMap((group) => group.says);

describe("the claims list and the pages are in step", () => {
  const onTheSite = sentencesOnTheSite();

  it("every sentence on the site is in the list, as a claim with a source or as not a claim", () => {
    const listed = new Set([...claimed, ...notClaims]);
    const missing = [...onTheSite]
      .filter(([sentence]) => !listed.has(sentence))
      .map(([sentence, path]) => `${path}: ${sentence}`);
    expect(
      missing,
      "Add each sentence to src/content/claims.ts: to a claim, with where it was checked, or to NOT_CLAIMS.",
    ).toEqual([]);
  });

  it("every sentence in the list is still on the site", () => {
    const gone = [...claimed, ...notClaims].filter(
      (sentence) => !onTheSite.has(sentence),
    );
    expect(gone, "Take these out of src/content/claims.ts.").toEqual([]);
  });

  it("no sentence is listed twice", () => {
    const all = [...claimed, ...notClaims];
    expect(all.filter((sentence, at) => all.indexOf(sentence) !== at)).toEqual(
      [],
    );
  });
});

describe("each claim", () => {
  it("has its own id, a source and at least one sentence", () => {
    const ids = CLAIMS.map((claim) => claim.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const claim of CLAIMS) {
      expect(claim.source.trim().length, claim.id).toBeGreaterThan(10);
      expect(claim.says.length, claim.id).toBeGreaterThan(0);
    }
  });

  it("says what it was before when it was changed, and what it waits for when it is waiting", () => {
    for (const claim of CLAIMS) {
      if (claim.status === "changed") expect(claim.was, claim.id).toBeTruthy();
      if (claim.status === "waiting")
        expect(claim.waitsFor, claim.id).toBeTruthy();
    }
  });

  it("is not allowed at launch unless someone set that by hand, and none is yet", () => {
    expect(CLAIMS.filter((claim) => claim.allowedAtLaunch)).toEqual([]);
  });
});

describe("going live", () => {
  const LIVE = {
    NEXT_PUBLIC_SITE_URL: "https://www.example.com",
    NEXT_PUBLIC_ALLOW_SEARCH: "true",
  };
  const waiting: Claim = {
    id: "not-yet",
    status: "waiting",
    source: "A board.",
    waitsFor: "The backend.",
    says: ["It does this."],
  };

  it("is stopped by a claim that is still waiting", () => {
    expect(claimsStoppingLaunch([waiting])).toEqual([waiting]);
    expect(() => baseMetadata(LIVE, [waiting])).toThrow(/not-yet/);
  });

  it("is not stopped before launch, by a true claim, or by one Manish allowed", () => {
    expect(() => baseMetadata({}, [waiting])).not.toThrow();
    expect(() =>
      baseMetadata(LIVE, [{ ...waiting, status: "true" }]),
    ).not.toThrow();
    expect(() =>
      baseMetadata(LIVE, [{ ...waiting, allowedAtLaunch: true }]),
    ).not.toThrow();
  });

  it("is stopped today, because some claims are still waiting", () => {
    expect(claimsStoppingLaunch().length).toBeGreaterThan(0);
    expect(() => baseMetadata(LIVE)).toThrow(/cannot go live/);
  });
});

describe("docs/claims.md", () => {
  it("is the list as it stands. Run `npm run claims` after changing the list", () => {
    expect(readFileSync("docs/claims.md", "utf8")).toBe(claimsDocument());
  });
});
