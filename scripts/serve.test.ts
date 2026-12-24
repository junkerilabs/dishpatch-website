// @vitest-environment node
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { resolveFile, shouldCompress, startServer } from "./serve.ts";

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

describe("compression", () => {
  it("is for text files, when the browser asks for it", () => {
    expect(shouldCompress("out/index.html", "gzip, deflate, br")).toBe(true);
    expect(shouldCompress("out/_next/static/chunks/a.js", "gzip")).toBe(true);
    expect(shouldCompress("out/index.html", "")).toBe(false);
    expect(shouldCompress("out/index.html", undefined)).toBe(false);
  });

  it("is not for pictures and fonts, which are compressed already", () => {
    expect(shouldCompress("out/shots/a-720.webp", "gzip")).toBe(false);
    expect(shouldCompress("out/a.woff2", "gzip")).toBe(false);
  });

  it("sends the same page either way", async () => {
    const root = mkdtempSync(join(tmpdir(), "site-"));
    writeFileSync(join(root, "index.html"), "<h1>home</h1>".repeat(50));
    const server = startServer(root, 0);
    const address = server.address();
    const port = typeof address === "object" && address ? address.port : 0;
    try {
      const plain = await fetch(`http://localhost:${port}/`, {
        headers: { "accept-encoding": "identity" },
      });
      const packed = await fetch(`http://localhost:${port}/`, {
        headers: { "accept-encoding": "gzip" },
      });
      expect(plain.headers.get("content-encoding")).toBeNull();
      expect(packed.headers.get("content-encoding")).toBe("gzip");
      expect(await packed.text()).toBe(await plain.text());
    } finally {
      server.close();
    }
  });
});
