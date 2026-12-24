// Serves the built site in `out/` the way a plain static host would.
// Used by the browser tests and by `npm run preview`. It has no logic of its own
// beyond finding the file: that is the proof that no page needs a server.
// Like any static host, it sends text files compressed to a browser that asks.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".ics": "text/calendar; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

/** File types that shrink when compressed. Pictures and fonts already are. */
const TEXT = new Set([".html", ".css", ".js", ".json", ".txt", ".xml", ".svg"]);

/** True when this file should be sent compressed to this browser. */
export const shouldCompress = (path: string, acceptEncoding = "") =>
  TEXT.has(extname(path)) && /\bgzip\b/.test(acceptEncoding);

const isFile = (path: string) => existsSync(path) && statSync(path).isFile();

/** The file a request path maps to, or null. Never leaves `root`. */
export function resolveFile(root: string, urlPath: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  } catch {
    return null;
  }
  const base = resolve(root);
  const target = normalize(join(base, decoded));
  if (target !== base && !target.startsWith(base + sep)) return null;
  const candidates = [target, `${target}.html`, join(target, "index.html")];
  return candidates.find(isFile) ?? null;
}

export function startServer(root: string, port: number) {
  const server = createServer((request, response) => {
    const file = resolveFile(root, request.url ?? "/");
    const notFound = join(resolve(root), "404.html");
    const body = file ?? (isFile(notFound) ? notFound : null);
    if (!body) {
      response.writeHead(404, { "content-type": "text/plain" });
      response.end("Not found");
      return;
    }
    const compress = shouldCompress(
      body,
      String(request.headers["accept-encoding"] ?? ""),
    );
    response.writeHead(file ? 200 : 404, {
      "content-type": TYPES[extname(body)] ?? "application/octet-stream",
      "cache-control": body.includes(`${sep}_next${sep}static${sep}`)
        ? "public, max-age=31536000, immutable"
        : "no-cache",
      vary: "accept-encoding",
      ...(compress ? { "content-encoding": "gzip" } : {}),
    });
    const stream = createReadStream(body);
    if (compress) stream.pipe(createGzip()).pipe(response);
    else stream.pipe(response);
  });
  return server.listen(port);
}

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 4322);
  startServer("out", port);
  console.log(`Serving out/ at http://localhost:${port}`);
}
