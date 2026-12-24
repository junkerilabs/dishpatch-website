// @vitest-environment node
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkSite, linksIn } from "./check-links.ts";

function site(pages: Record<string, string>) {
  const root = mkdtempSync(join(tmpdir(), "links-"));
  for (const [name, html] of Object.entries(pages))
    writeFileSync(join(root, name), html);
  return root;
}

describe("linksIn", () => {
  it("reads href, src and every address in a srcset", () => {
    const html =
      '<a href="/pricing#plans">x</a><img src="/a.jpg" srcset="/a-640.jpg 640w, /a-1280.jpg 1280w">';
    expect(linksIn(html)).toEqual([
      "/pricing#plans",
      "/a.jpg",
      "/a-640.jpg",
      "/a-1280.jpg",
    ]);
  });
});

describe("checkSite", () => {
  it("passes when every page, file and anchor exists", () => {
    const root = site({
      "index.html":
        '<a href="/pricing#plans">p</a><a href="#top">t</a><h1 id="top">x</h1><img src="/shot.jpg">',
      "pricing.html": '<h2 id="plans">Plans</h2><a href="/">home</a>',
      "shot.jpg": "",
    });
    expect(checkSite(root).problems).toEqual([]);
  });

  it("reports a link to a page that does not exist", () => {
    const root = site({ "index.html": '<a href="/terms">Terms</a>' });
    expect(checkSite(root).problems).toEqual([
      { page: "/index.html", link: "/terms", reason: "no such page or file" },
    ]);
  });

  it("reports an anchor that is not on the target page", () => {
    const root = site({
      "index.html": '<a href="/pricing#nope">p</a>',
      "pricing.html": "<h2>Plans</h2>",
    });
    expect(checkSite(root).problems).toEqual([
      {
        page: "/index.html",
        link: "/pricing#nope",
        reason: 'no element with id "nope"',
      },
    ]);
  });

  it("reports a missing picture", () => {
    const root = site({ "index.html": '<img src="/missing.jpg">' });
    expect(checkSite(root).problems).toHaveLength(1);
  });

  it("reports a link to another site that is not on the allowed list", () => {
    const root = site({
      "index.html":
        '<a href="https://example.com/">x</a><a href="mailto:a@b.c">m</a>',
    });
    const { problems, external } = checkSite(root);
    expect(external).toEqual(["https://example.com/"]);
    expect(problems).toEqual([
      {
        page: "/index.html",
        link: "https://example.com/",
        reason: "link to another site",
      },
    ]);
  });

  it("follows the site's own address written in full, as a page's own address is", () => {
    const root = site({
      "index.html":
        '<link rel="canonical" href="https://www.example.com"><link rel="canonical" href="https://www.example.com/gone">',
    });
    expect(checkSite(root, "https://www.example.com").problems).toEqual([
      {
        page: "/index.html",
        link: "/gone",
        reason: "no such page or file",
      },
    ]);
  });

  it("does not take another site with a similar address for its own", () => {
    const root = site({
      "index.html": '<a href="https://www.example.com.evil.test/">x</a>',
    });
    expect(checkSite(root, "https://www.example.com").problems).toHaveLength(1);
  });
});
