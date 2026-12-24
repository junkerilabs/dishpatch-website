// @vitest-environment node
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { resolveFile } from "./serve.ts";

describe("resolveFile", () => {
  let root: string;

  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), "site-"));
    mkdirSync(join(root, "demo"));
    writeFileSync(join(root, "index.html"), "home");
    writeFileSync(join(root, "pricing.html"), "pricing");
    writeFileSync(join(root, "demo", "index.html"), "demo");
    writeFileSync(join(root, "..", "outside.txt"), "outside");
  });

  it("serves the home page for /", () => {
    expect(resolveFile(root, "/")).toBe(join(root, "index.html"));
  });

  it("serves a page without its .html ending", () => {
    expect(resolveFile(root, "/pricing")).toBe(join(root, "pricing.html"));
    expect(resolveFile(root, "/pricing?plan=annual")).toBe(
      join(root, "pricing.html"),
    );
  });

  it("serves a folder's index page", () => {
    expect(resolveFile(root, "/demo")).toBe(join(root, "demo", "index.html"));
  });

  it("returns null for a page that does not exist", () => {
    expect(resolveFile(root, "/nope")).toBeNull();
  });

  it("never serves a file outside the site", () => {
    expect(resolveFile(root, "/../outside.txt")).toBeNull();
    expect(resolveFile(root, "/%2e%2e/outside.txt")).toBeNull();
    expect(resolveFile(root, "/%E0%A4%A")).toBeNull();
  });
});
