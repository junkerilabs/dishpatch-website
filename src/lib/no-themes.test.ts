// @vitest-environment node
// The site never shows or mentions themes. Dishpatch designs and builds each
// restaurant's website. (`@theme` in globals.css is Tailwind's own keyword for
// design tokens and never reaches a page.)
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

describe("no themes", () => {
  it("no page, component or content file uses the word", () => {
    const found = ["src/app", "src/components", "src/content"]
      .flatMap(files)
      .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file))
      .filter((file) => /theme/i.test(readFileSync(file, "utf8")));
    expect(found).toEqual([]);
  });

  it("no picture's file name uses the word", () => {
    expect(
      readdirSync("public/shots").filter((name) => /theme/i.test(name)),
    ).toEqual([]);
  });
});
