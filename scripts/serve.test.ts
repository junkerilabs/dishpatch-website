// @vitest-environment node
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import {
  everyPageHeaders,
  resolveFile,
  shouldCompress,
  startServer,
} from "./serve.ts";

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

describe("links in the file system", () => {
  it("are not followed out of the site", () => {
    const root = mkdtempSync(join(tmpdir(), "site-"));
    const outside = mkdtempSync(join(tmpdir(), "other-"));
    writeFileSync(join(outside, "secret.txt"), "outside");
    writeFileSync(join(root, "page.html"), "page");
    symlinkSync(join(outside, "secret.txt"), join(root, "secret.txt"));
    symlinkSync(outside, join(root, "folder"));
    symlinkSync(join(root, "page.html"), join(root, "same.html"));
    expect(resolveFile(root, "/secret.txt")).toBeNull();
    expect(resolveFile(root, "/folder/secret.txt")).toBeNull();
    expect(resolveFile(root, "/same")).toBe(join(root, "same.html"));
  });
});

describe("the server", () => {
  it("answers on this computer only, with the site's own headers", async () => {
    const root = mkdtempSync(join(tmpdir(), "site-"));
    writeFileSync(join(root, "index.html"), "home");
    writeFileSync(join(root, "_headers"), "/*\n  X-Frame-Options: DENY\n");
    const server = startServer(root, 0);
    await new Promise((ready) => server.once("listening", ready));
    const address = server.address();
    if (typeof address !== "object" || !address) throw new Error("No address");
    try {
      expect(["127.0.0.1", "::1"]).toContain(address.address);
      const answer = await fetch(`http://localhost:${address.port}/`);
      expect(answer.headers.get("x-frame-options")).toBe("DENY");
    } finally {
      server.close();
    }
  });
});

describe("the headers of every page", () => {
  const cloudflare = everyPageHeaders(readFileSync("public/_headers", "utf8"));

  it("close the site to frames, other sites' files and a visitor's devices", () => {
    expect(Object.keys(cloudflare).sort()).toEqual([
      "Content-Security-Policy",
      "Permissions-Policy",
      "Referrer-Policy",
      "Strict-Transport-Security",
      "X-Content-Type-Options",
      "X-Frame-Options",
    ]);
    const policy = cloudflare["Content-Security-Policy"].split("; ");
    for (const rule of [
      "default-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ])
      expect(policy).toContain(rule);
  });

  it("are the same on Cloudflare and in the staging container", () => {
    const container = Object.fromEntries(
      [
        ...readFileSync("deploy/nginx.conf", "utf8").matchAll(
          /add_header (\S+) (?:"([^"]+)"|(\S+)) always;/g,
        ),
      ].map(([, name, quoted, plain]) => [name, quoted ?? plain]),
    );
    expect(container).toEqual(cloudflare);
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
    await new Promise((ready) => server.once("listening", ready));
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
