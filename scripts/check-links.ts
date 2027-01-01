// Fails when a page in `out/` links to a page, file or #anchor that is not there.
// Links to other sites are listed, not fetched: the site should have none
// without a reason, and `ALLOWED_EXTERNAL` is where that reason is written down.
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { LOGIN_HREF } from "../src/content/site.ts";
import { LOCAL_SITE_URL, siteUrl } from "../src/content/site-settings.ts";
import { resolveFile } from "./serve.ts";

export const ALLOWED_EXTERNAL: string[] = [
  // The operator console, where the Log in button leads.
  ...(LOGIN_HREF ? [LOGIN_HREF] : []),
];

const ATTRIBUTE = /\s(href|src|srcset|imagesrcset)="([^"]*)"/gi;
const ID = /\sid="([^"]+)"/g;

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

const decode = (value: string) =>
  value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'");

/** Every address a page points at. */
export function linksIn(html: string): string[] {
  const links: string[] = [];
  for (const [, name, raw] of html.matchAll(ATTRIBUTE)) {
    const value = decode(raw);
    if (name.toLowerCase().endsWith("srcset")) {
      for (const part of value.split(","))
        links.push(part.trim().split(/\s+/)[0]);
    } else links.push(value);
  }
  return links.filter(Boolean);
}

export const idsIn = (html: string) =>
  new Set([...html.matchAll(ID)].map((match) => match[1]));

export type Problem = { page: string; link: string; reason: string };

/**
 * `own` is the site's own address. The page's address and social picture are
 * written in full with it, and are checked like any other link in the site.
 */
export function checkSite(
  root: string,
  own: string = siteUrl() ?? LOCAL_SITE_URL,
): {
  problems: Problem[];
  external: string[];
} {
  const problems: Problem[] = [];
  const external = new Set<string>();
  for (const file of htmlFiles(root)) {
    const page = `/${relative(root, file).split(sep).join("/")}`;
    const html = readFileSync(file, "utf8");
    for (const written of linksIn(html)) {
      const link =
        written === own || written.startsWith(`${own}/`)
          ? written.slice(own.length) || "/"
          : written;
      if (/^(mailto:|tel:|data:)/.test(link)) continue;
      if (/^([a-z][a-z0-9+.-]*:)?\/\//i.test(link)) {
        external.add(link);
        if (!ALLOWED_EXTERNAL.includes(link))
          problems.push({ page, link, reason: "link to another site" });
        continue;
      }
      const [path, anchor] = link.split("#");
      const target = path
        ? resolveFile(
            root,
            path.startsWith("/") ? path : join(page, "..", path),
          )
        : file;
      if (!target) {
        problems.push({ page, link, reason: "no such page or file" });
        continue;
      }
      if (anchor && target.endsWith(".html")) {
        const ids =
          target === file ? idsIn(html) : idsIn(readFileSync(target, "utf8"));
        if (!ids.has(anchor))
          problems.push({
            page,
            link,
            reason: `no element with id "${anchor}"`,
          });
      }
    }
  }
  return { problems, external: [...external] };
}

if (import.meta.main) {
  const { problems } = checkSite("out");
  for (const { page, link, reason } of problems)
    console.error(`${page}: ${link} (${reason})`);
  if (problems.length > 0) process.exit(1);
  console.log("Every link inside the site leads somewhere.");
}
