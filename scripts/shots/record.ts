// The record of the last picture run: when it was, which storefront and
// backend it drew from, and a fingerprint of each file it made. A test compares
// the fingerprints with public/shots, so a picture that did not come from
// `npm run shots` fails the check.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { filesOf } from "./list.ts";

export type Record = {
  takenAt: string;
  storefront: string;
  backend: string;
  /** File name in public/shots, and the SHA-256 of its bytes. */
  files: { [file: string]: string };
};

export const RECORD_FILE = "scripts/shots/taken.json";
const SHOTS_DIR = "public/shots";

export const fingerprint = (file: string) =>
  createHash("sha256")
    .update(readFileSync(resolve(SHOTS_DIR, file)))
    .digest("hex");

export function readRecord(): Record {
  return JSON.parse(readFileSync(RECORD_FILE, "utf8")) as Record;
}

/** Notes the pictures just made, keeping the fingerprints of the others. */
export function writeRecord(
  names: string[],
  from: { storefront: string; backend: string },
) {
  const before = existsSync(RECORD_FILE) ? readRecord().files : {};
  const files = { ...before };
  for (const name of names)
    for (const file of filesOf(name)) files[file] = fingerprint(file);
  const record: Record = {
    takenAt: new Date().toISOString(),
    ...from,
    files: Object.fromEntries(
      Object.entries(files).sort(([a], [b]) => a.localeCompare(b)),
    ),
  };
  writeFileSync(RECORD_FILE, `${JSON.stringify(record, null, 2)}\n`);
}
