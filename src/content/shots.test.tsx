import { readdirSync } from "node:fs";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import Booked from "@/app/demo/booked/page";
import Demo from "@/app/demo/page";
import Home from "@/app/page";
import Pricing from "@/app/pricing/page";
import { SAMPLE_SITES } from "@/components/home/website";
import { SHOT_WIDTHS } from "@/lib/image-loader";
import { filesOf, SHOTS, WIDTHS } from "../../scripts/shots/list.ts";
import { fingerprint, readRecord } from "../../scripts/shots/record.ts";
import {
  NAMCHE,
  SAMPLE_SITES as SAMPLE_RESTAURANTS,
} from "../../scripts/shots/restaurants.ts";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => "/",
}));

const PAGES: ReactElement[] = [
  <Home key="home" />,
  <Pricing key="pricing" />,
  <Demo key="demo" />,
  <Booked key="booked" />,
];

type Picture = { name: string; width: number; height: number; alt: string };

/** Every product picture the pages show, with the size each page gives it. */
function picturesOnTheSite(): Picture[] {
  const found: Picture[] = [];
  for (const page of PAGES) {
    const root = document.createElement("div");
    root.innerHTML = renderToStaticMarkup(page);
    for (const image of root.querySelectorAll("img")) {
      // Without the site's own loader the address is inside another one.
      const name = /\/shots\/(.+?)(-\d+)?\.webp/.exec(
        decodeURIComponent(image.getAttribute("src") ?? ""),
      )?.[1];
      if (!name) continue;
      found.push({
        name,
        width: Number(image.getAttribute("width")),
        height: Number(image.getAttribute("height")),
        alt: image.getAttribute("alt") ?? "",
      });
    }
    for (const link of root.querySelectorAll("a[href^='/shots/']")) {
      const name = /\/shots\/(.+?)(-\d+)?\.webp/.exec(
        link.getAttribute("href") ?? "",
      )?.[1];
      const shot = SHOTS.find((one) => one.name === name);
      found.push({
        name: name ?? link.getAttribute("href") ?? "",
        width: shot?.width ?? 0,
        height: shot?.height ?? 0,
        alt: "",
      });
    }
  }
  return found;
}

const expected = SHOTS.flatMap(({ name }) => filesOf(name)).sort();

describe("the product pictures", () => {
  const onTheSite = picturesOnTheSite();

  it("are on the pages at all, so this test reads them", () => {
    expect(onTheSite.length).toBeGreaterThan(10);
  });

  it("are each taken by `npm run shots`: none is on a page without being in its list", () => {
    const names = new Set(SHOTS.map(({ name }) => name));
    expect(
      [...new Set(onTheSite.map(({ name }) => name))].filter(
        (name) => !names.has(name),
      ),
      "Add the picture to scripts/shots/list.ts and run `npm run shots`.",
    ).toEqual([]);
  });

  it("are each used: the list has no picture that no page shows", () => {
    const used = new Set(onTheSite.map(({ name }) => name));
    expect(SHOTS.filter(({ name }) => !used.has(name))).toEqual([]);
  });

  it("are each on the page in the shape the script takes them in", () => {
    for (const { name, width, height } of onTheSite) {
      const shot = SHOTS.find((one) => one.name === name);
      expect([name, width, height]).toEqual([name, shot?.width, shot?.height]);
    }
  });

  it("are saved in the widths the site asks for", () => {
    expect(WIDTHS).toEqual([...SHOT_WIDTHS]);
  });

  it("are all in public/shots, in every width: a missing picture fails here", () => {
    const saved = new Set(readdirSync("public/shots"));
    expect(
      expected.filter((file) => !saved.has(file)),
      "Run `npm run shots`.",
    ).toEqual([]);
  });

  it("are the only files in public/shots", () => {
    expect(readdirSync("public/shots").sort()).toEqual(expected);
  });

  it("are the files the last run of `npm run shots` made, byte for byte", () => {
    const record = readRecord();
    expect(Object.keys(record.files).sort()).toEqual(expected);
    const changed = expected.filter(
      (file) => record.files[file] !== fingerprint(file),
    );
    expect(
      changed,
      "These were not made by `npm run shots`, or scripts/shots/taken.json was not committed with them.",
    ).toEqual([]);
    expect(record.storefront).toMatch(/^[0-9a-f]{7,}$/);
    expect(record.backend).toMatch(/^[0-9a-f]{7,}$/);
  });
});

describe("the sample restaurants", () => {
  it("are called samples where their home pages are shown", () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain(`${NAMCHE.name}, a sample restaurant`);
    expect(html).toContain("Three sample restaurants.");
    const samples = picturesOnTheSite().filter(
      ({ name, alt }) => alt && name.startsWith("sample-"),
    );
    expect(samples).toHaveLength(SAMPLE_SITES.length);
    for (const { name, alt } of samples)
      expect(alt, name).toContain("a sample restaurant site");
  });

  it("are the ones the script builds, under the same names", () => {
    expect(SAMPLE_SITES.map(({ restaurant }) => restaurant)).toEqual(
      SAMPLE_RESTAURANTS.map(({ name }) => name),
    );
  });
});
