// @vitest-environment node
// No page may hold a price or a result typed by hand. Prices live in
// src/lib/pricing.ts; pages build their sentences from it.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  annualSavingCents,
  annualTotalCents,
  breakEvenOrders,
  LATER_MONTHLY_CENTS,
  PLAN_CENTS,
  setupFeeCents,
} from "./pricing";

const FOLDERS = ["src/app", "src/components", "src/content"];

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sources(path);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)
      ? [path]
      : [];
  });
}

/** The decided numbers, as digits someone might type: 149, 199, 500. */
const decided = [
  PLAN_CENTS.monthly / 100,
  PLAN_CENTS.annual / 100,
  annualTotalCents() / 100,
  annualSavingCents() / 100,
  (LATER_MONTHLY_CENTS ?? 0) / 100,
  setupFeeCents() / 100,
  breakEvenOrders("monthly"),
  breakEvenOrders("annual"),
].flatMap((n) => [String(n), n.toLocaleString("en-US")]);

const TYPED_PRICE = new RegExp(
  [
    String.raw`\$\s?\d`, // $40, $ 1.00
    String.raw`\d\s?\u00a2`, // 30¢
    String.raw`\d(\.\d+)?%(?![\]\w)])`, // 25%, but not a CSS width such as w-[46%]
    String.raw`(?<![\w.#\[-])(${[...new Set(decided)].join("|")})(?![\w\]-]|px)`,
  ].join("|"),
);

describe("no typed prices", () => {
  it("the pattern catches a typed price, fee, rate or decided number", () => {
    for (const text of [
      "only $40 an order",
      "costs $1.00",
      "30¢",
      "a 25% commission",
      "2.9% +",
      "149 a month",
      "199 later",
      "save 500",
    ])
      expect(text, text).toMatch(TYPED_PRICE);
  });

  it("the pattern leaves layout numbers and template values alone", () => {
    for (const text of [
      "w-[46%] max-w-[250px]",
      "min-h-[44px] text-[17px]",
      "A 20-minute call",
      // biome-ignore lint/suspicious/noTemplateCurlyInString: this is the source text being checked
      "${usd(ORDER_FEE_CENTS)} per card order",
      "clamp(20px,5.6vw,72px)",
      "width={1280} height={820}",
    ])
      expect(text, text).not.toMatch(TYPED_PRICE);
  });

  it("no page, component or content file holds one", () => {
    // The help center's amounts are limits and examples of the product's own.
    const pages = FOLDERS.flatMap(sources).filter(
      (file) => !file.startsWith(join("src", "content", "help")),
    );
    const found = pages.flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .map((line, index) => ({ line, at: `${file}:${index + 1}` }))
        // The logo's outline is a long row of numbers, none of them a price.
        .filter(({ line }) => !/^\s*d="M/.test(line))
        .filter(({ line }) => TYPED_PRICE.test(line))
        .map(({ line, at }) => `${at} ${line.trim()}`),
    );
    expect(found).toEqual([]);
  });
});
