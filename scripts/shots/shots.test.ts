// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { localTime, plan, showTime } from "./activity.ts";
import { SHOTS } from "./list.ts";
import { authenticatorCode } from "./operator.ts";
import { LICENCE, PHOTOS } from "./photos.ts";
import { NAMCHE, RESTAURANTS } from "./restaurants.ts";

/** Every value under a key called `photo`, `imageUrl` or `imageUrls`. */
function picturesIn(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) for (const one of value) picturesIn(one, found);
  else if (value && typeof value === "object")
    for (const [key, inside] of Object.entries(value)) {
      if (key === "photo" && typeof inside === "string")
        found.push(PHOTOS[inside as keyof typeof PHOTOS]?.url ?? inside);
      else if (key === "imageUrl" && typeof inside === "string")
        found.push(inside);
      else if (key === "imageUrls" && Array.isArray(inside))
        found.push(...(inside as string[]));
      else picturesIn(inside, found);
    }
  return found;
}

describe("the food photos", () => {
  const photos = Object.values(PHOTOS);

  it("each have a source and a licence written down", () => {
    expect(photos.length).toBeGreaterThan(0);
    for (const { name, url, source, published, licence } of photos) {
      expect(url, name).toMatch(
        /^https:\/\/raw\.githubusercontent\.com\/feedmejefferson\/images\/[0-9a-f]{40}\/images\/\d+\.jpg$/,
      );
      expect(source, name).toMatch(/^https:\/\/www\.pexels\.com\/photo\/\d+$/);
      expect(published, name).toMatch(/^20\d\d-\d\d-\d\d$/);
      expect(licence, name).toBe(LICENCE);
    }
  });

  it("are the only photos the sample restaurants use", () => {
    const known = new Set(photos.map(({ url }) => url));
    const used = RESTAURANTS.flatMap((restaurant) => [
      ...picturesIn(restaurant.menu),
      ...picturesIn(restaurant.home(() => "dish")),
    ]);
    expect(used.length).toBeGreaterThan(20);
    expect(used.filter((url) => !known.has(url))).toEqual([]);
  });

  it("are each in docs/shots.md with their source", () => {
    const doc = readFileSync("docs/shots.md", "utf8");
    expect(photos.filter(({ source }) => !doc.includes(source))).toEqual([]);
  });
});

describe("the sample restaurants", () => {
  it("use addresses and phone numbers that belong to no one", () => {
    for (const { name, owner, location } of RESTAURANTS) {
      expect(owner.email, name).toMatch(/\.example$/);
      // 555-0100 to 555-0199 is kept for made-up numbers.
      expect(location.phone, name).toMatch(/^\+1\d{3}55501\d\d$/);
    }
  });

  it("have a site for every picture in the list", () => {
    const slugs = new Set(RESTAURANTS.map(({ slug }) => slug));
    expect(SHOTS.filter(({ site }) => !slugs.has(site))).toEqual([]);
  });
});

describe("the made-up orders", () => {
  const now = new Date("2026-12-28T05:00:00Z");

  it("are the same on every run", () => {
    const prices = new Map(
      NAMCHE.menu.flatMap(({ dishes }) =>
        dishes.map(({ name, price }) => [name, Number(price)] as const),
      ),
    );
    const orders = plan("America/Chicago", prices, now);
    expect(orders.length).toBeGreaterThan(200);
    expect(JSON.stringify(plan("America/Chicago", prices, now))).toBe(
      JSON.stringify(orders),
    );
  });

  it("are shown at the last 6:40 pm on the restaurant's clock", () => {
    // 5:00 UTC is 11 pm the evening before in Chicago, in winter.
    expect(showTime("America/Chicago", now).toISOString()).toBe(
      "2026-12-28T00:40:00.000Z",
    );
    // At 6:41 pm the same evening it is still too close: the day before.
    expect(
      showTime(
        "America/Chicago",
        new Date("2026-12-28T00:41:00Z"),
      ).toISOString(),
    ).toBe("2026-12-27T00:40:00.000Z");
  });

  it("keep the restaurant's time across a clock change", () => {
    expect(
      localTime(
        "America/Chicago",
        0,
        12,
        0,
        new Date("2026-07-01T15:00:00Z"),
      ).toISOString(),
    ).toBe("2026-07-01T17:00:00.000Z");
  });
});

describe("the operator's sign-in code", () => {
  it("is the one an authenticator app shows (RFC 6238's own example)", () => {
    // The RFC's secret "12345678901234567890" in base 32, at 59 seconds.
    expect(authenticatorCode("GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ", 59_000)).toBe(
      "287082",
    );
  });
});
