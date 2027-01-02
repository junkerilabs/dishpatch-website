// @vitest-environment node

import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SHOT_WIDTHS } from "@/lib/image-loader";
import { articleBy, FIRST_DAY, HELP, searchEntries } from "./index";
import { PICTURES } from "./pictures";
import { type HelpArticle, TOPICS } from "./types";

const textsOf = ({ title, answer, needs, parts }: HelpArticle) => [
  title,
  answer,
  ...(needs ?? []),
  ...parts.flatMap(({ heading, text, steps, points, picture }) =>
    [heading, text, ...(steps ?? []), ...(points ?? []), picture?.alt].filter(
      (one) => one !== undefined,
    ),
  ),
];

describe("the help center's articles", () => {
  it("each have their own address and title", () => {
    expect(new Set(HELP.map(({ slug }) => slug)).size).toBe(HELP.length);
    expect(new Set(HELP.map(({ title }) => title)).size).toBe(HELP.length);
    for (const { slug } of HELP)
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(HELP.map((article) => [article.slug, article] as const))(
    "%s is short, plain and leads on",
    (slug, article) => {
      expect(article.title.length).toBeLessThanOrEqual(60);
      expect(article.answer.length).toBeLessThanOrEqual(175);
      expect(article.parts.length).toBeGreaterThan(0);
      for (const { steps } of article.parts)
        expect(steps?.length ?? 1).toBeLessThanOrEqual(9);
      expect(article.related.length).toBeGreaterThan(1);
      for (const other of article.related) {
        expect(articleBy(other), other).toBeDefined();
        expect(other).not.toBe(slug);
      }
      for (const text of textsOf(article)) {
        // Names on the screen are marked in pairs.
        expect(text.split("**").length % 2, text).toBe(1);
        // The words in docs: POS, KDS, payment methods. No dashes, no "we".
        expect(text.replaceAll(/\*\*[^*]+\*\*/g, "")).not.toMatch(
          /[–—!]|\b(we|our|us|till|kitchen screen|ways to pay|simply)\b/i,
        );
        // Only for restaurants in general, and nothing about how it is run.
        expect(text).not.toMatch(
          /ekta|coneeko|point of success|dishpatch|operator|mqtt|\d+\.\d+\.\d+\.\d+/i,
        );
      }
    },
  );

  it("the first day's articles exist, and every topic is used", () => {
    for (const slug of Object.values(FIRST_DAY).flat())
      expect(articleBy(slug), slug).toBeDefined();
    const used = new Set(HELP.map(({ topic }) => topic));
    expect(
      Object.keys(TOPICS).filter((topic) => !used.has(topic as never)),
    ).toEqual([]);
  });

  it("every picture is there in each width", () => {
    for (const { parts } of HELP)
      for (const { picture } of parts)
        if (picture)
          for (const width of SHOT_WIDTHS)
            expect(
              existsSync(`public/help-pictures/${picture.file}-${width}.webp`),
              `${picture.file}-${width}`,
            ).toBe(true);
  });

  it("every picture found its place in an article", () => {
    const placed = HELP.flatMap(({ parts }) =>
      parts.flatMap(({ picture }) => (picture ? [picture.file] : [])),
    );
    expect(placed.sort()).toEqual(Object.keys(PICTURES).sort());
  });

  it("what the search looks through has no asterisks", () => {
    expect(JSON.stringify(searchEntries())).not.toContain("**");
  });
});
