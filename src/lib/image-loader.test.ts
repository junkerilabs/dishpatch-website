import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import shotLoader, { PHOTO_WIDTHS } from "./image-loader";

describe("the picture files", () => {
  it("gives a photo its own phone width, and a shot the next one up", () => {
    expect(shotLoader({ src: "/photos/a.webp", width: 828 })).toBe(
      "/photos/a-828.webp",
    );
    expect(shotLoader({ src: "/shots/a.webp", width: 828 })).toBe(
      "/shots/a-1080.webp",
    );
  });

  it("has the opening photo in every width", () => {
    for (const width of PHOTO_WIDTHS)
      expect(
        existsSync(
          `public${shotLoader({ src: "/photos/kitchen-flame.webp", width })}`,
        ),
      ).toBe(true);
  });
});
