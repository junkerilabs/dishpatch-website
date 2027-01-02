// @vitest-environment node
// Runs deploy/deploy.sh in a throwaway checkout with a stand-in for Docker.
import { execFileSync, spawnSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";

let checkout: string;
let bin: string;

const env = () => readFileSync(join(checkout, "deploy/.env"), "utf8");
const running = () =>
  env()
    .split("\n")
    .find((line) => line.startsWith("WEBSITE_IMAGE="))
    ?.slice("WEBSITE_IMAGE=".length);

/** An image named in `broken` never comes up. */
function deploy(args: string[] = [], broken = "") {
  return spawnSync("sh", [join(checkout, "deploy/deploy.sh"), ...args], {
    encoding: "utf8",
    env: {
      ...process.env,
      PATH: `${bin}${delimiter}${process.env.PATH}`,
      BROKEN: broken,
    },
  });
}

beforeEach(() => {
  checkout = mkdtempSync(join(tmpdir(), "checkout-"));
  bin = mkdtempSync(join(tmpdir(), "bin-"));
  mkdirSync(join(checkout, "deploy"));
  copyFileSync("deploy/deploy.sh", join(checkout, "deploy/deploy.sh"));
  copyFileSync(".gitignore", join(checkout, ".gitignore"));
  const git = (...args: string[]) =>
    execFileSync("git", ["-C", checkout, ...args], { stdio: "ignore" });
  git("init");
  git("add", ".");
  git(
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.test",
    "-c",
    "commit.gpgsign=false",
    "commit",
    "-m",
    "start",
  );
  writeFileSync(
    join(checkout, "deploy/.env"),
    "WEBSITE_URL=https://www.example.test\nWEBSITE_IMAGE=site:two\nWEBSITE_PREVIOUS_IMAGE=site:one\n",
  );
  // `docker build` works. `docker compose up` fails for a broken image.
  const docker = join(bin, "docker");
  writeFileSync(
    docker,
    `#!/bin/sh
[ "$1" = "compose" ] || exit 0
image="$(sed -n 's/^WEBSITE_IMAGE=//p' .env)"
[ -z "$BROKEN" ] || case "$image" in *"$BROKEN"*) exit 1 ;; esac
`,
  );
  chmodSync(docker, 0o755);
});

describe("deploy.sh", () => {
  it("starts the checked-out commit and keeps the image before it", () => {
    expect(deploy().status).toBe(0);
    expect(running()).toMatch(/^dishpatch-website:[0-9a-f]{12}$/);
    expect(env()).toContain("WEBSITE_PREVIOUS_IMAGE=site:two");
  });

  it("refuses a checkout with a file git does not know", () => {
    writeFileSync(join(checkout, "notes.txt"), "not for the site");
    const { status, stderr } = deploy();
    expect(status).toBe(1);
    expect(stderr).toContain("notes.txt");
    expect(running()).toBe("site:two");
  });

  it("goes back one image", () => {
    expect(deploy(["rollback"]).status).toBe(0);
    expect(running()).toBe("site:one");
  });

  it("keeps the running image when the one before it does not come up", () => {
    const { status, stderr } = deploy(["rollback"], "site:one");
    expect(status).toBe(1);
    expect(stderr).toContain("Going back to site:two");
    expect(running()).toBe("site:two");
    expect(env()).toContain("WEBSITE_PREVIOUS_IMAGE=site:one");
  });
});
