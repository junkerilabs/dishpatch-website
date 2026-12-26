// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SITE_NAME, SOCIAL_IMAGE_ALT } from "./site";

/** Every file under a folder, as paths. */
const filesIn = (folder: string): string[] =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? filesIn(join(folder, entry.name))
      : [join(folder, entry.name)],
  );

describe("the platform's name", () => {
  it("is Coneeko", () => {
    expect(SITE_NAME).toBe("Coneeko");
  });

  it("is written in one file: every other file reads it from there", () => {
    const written = filesIn("src")
      .filter((file) => /\.(ts|tsx|css|svg)$/.test(file))
      .filter((file) => !file.endsWith("site.test.ts"))
      .filter((file) => readFileSync(file, "utf8").includes(SITE_NAME));
    expect(written).toEqual([join("src", "content", "site.ts")]);
  });

  it("is in the social image's description, as scripts/make-social-image.ts wrote it", () => {
    for (const kind of ["opengraph", "twitter"])
      expect(readFileSync(`src/app/${kind}-image.alt.txt`, "utf8")).toBe(
        SOCIAL_IMAGE_ALT,
      );
  });
});
