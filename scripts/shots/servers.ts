// Starts and stops what the picture run needs, all on this computer and all
// its own: a new, empty database (with mail and MQTT) in Docker, the backend,
// and the storefront. Nothing here can reach a shared or hosted backend: every
// address is localhost and the database is created for the run and deleted
// after it.
import { type ChildProcess, execFileSync, spawn } from "node:child_process";
import { randomBytes, randomInt } from "node:crypto";
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { connect } from "node:net";
import { resolve } from "node:path";
import { apiOrigin, settings, siteOrigin, stripeOrigin } from "./settings.ts";

const secret = (bytes = 36) => randomBytes(bytes).toString("base64url");
/** Stripe's keys are letters and digits only, and the backend checks that. */
const plain = (bytes = 24) => randomBytes(bytes).toString("hex");

/** The secrets that sign the stand-in Stripe's webhooks, made for this run. */
export const stripeSecrets = {
  connectWebhook: `whsec_${plain()}`,
  platformWebhook: `whsec_${plain()}`,
};

/** The first operator's sign-in, made for this run. */
export const operator = {
  email: "operator@coneeko-shots.example",
  name: "Shots Operator",
  password: `Shots-${secret(18)}`,
};

/** A key set for the backend's stored secrets, as its docs make one. */
function keyset(): string {
  const id = randomInt(1, 2 ** 31 - 1);
  const value = Buffer.concat([
    Buffer.from([0x1a, 0x20]),
    randomBytes(32),
  ]).toString("base64");
  return JSON.stringify({
    primaryKeyId: id,
    key: [
      {
        keyData: {
          typeUrl: "type.googleapis.com/google.crypto.tink.AesGcmKey",
          value,
          keyMaterialType: "SYMMETRIC",
        },
        status: "ENABLED",
        keyId: id,
        outputPrefixType: "TINK",
      },
    ],
  });
}

/**
 * The backend's settings for this run: its own `.env.example`, so a setting
 * added there is never missing here, with this run's ports and new secrets.
 */
export function backendEnv(slugs: string[]): Record<string, string> {
  const example = readFileSync(
    resolve(settings.backendDir, ".env.example"),
    "utf8",
  );
  const env: Record<string, string> = {};
  for (const line of example.split("\n")) {
    const found = /^([A-Z0-9_]+)=(.*)$/.exec(line);
    if (found) env[found[1]] = found[2];
  }
  // Seeding places a month of orders in a minute or two.
  for (const name of Object.keys(env))
    if (name.startsWith("RATE_LIMIT_") && name !== "RATE_LIMIT_SHARED")
      env[name] = "1000000";
  const { ports } = settings;
  const database = secret();
  const app = secret();
  return {
    ...env,
    COMPOSE_PROJECT_NAME: settings.composeProject,
    POSTGRES_PASSWORD: database,
    DATABASE_MIGRATION_PASSWORD: database,
    DATABASE_PASSWORD: app,
    POSTGRES_PORT: String(ports.postgres),
    DATABASE_URL: `jdbc:postgresql://localhost:${ports.postgres}/dishpatch`,
    MAIL_SMTP_PORT: String(ports.smtp),
    MAIL_UI_PORT: String(ports.mail),
    MQTT_PORT: String(ports.mqtt),
    MQTT_WORKER_PASSWORD: secret(),
    SERVER_PORT: String(ports.api),
    WORKER_HEALTH_PORT: String(ports.api),
    ACCESS_TOKEN_ISSUER: apiOrigin,
    ACCESS_TOKEN_CUSTOMER_KEYS: secret(48),
    ACCESS_TOKEN_STAFF_KEYS: secret(48),
    ACCESS_TOKEN_OPERATOR_KEYS: secret(48),
    SECRETS_KEYSET: keyset(),
    CORS_ALLOWED_ORIGINS: slugs.map(siteOrigin).join(","),
    // No bot check: nobody but this script signs up here.
    TURNSTILE_ENABLED: "false",
    INVITATION_MAX_PER_DAY: "1000",
    // Emails and refunds are sent by a background task; look for one every
    // second, not every ten, so seeding does not wait on each.
    DB_SCHEDULER_POLLING_INTERVAL: "1s",
    // Stripe is the stand-in in stripe.ts. The keys are made up.
    DISHPATCH_STRIPE_API_BASE: stripeOrigin,
    STRIPE_SECRET_KEY: `sk_test_${plain()}`,
    STRIPE_PUBLISHABLE_KEY: `pk_test_${plain()}`,
    STRIPE_WEBHOOK_SECRET: stripeSecrets.platformWebhook,
    STRIPE_CONNECT_WEBHOOK_SECRET: stripeSecrets.connectWebhook,
    DEPLOY_ENVIRONMENT: "local",
  };
}

let env: Record<string, string> = {};
const started: ChildProcess[] = [];

function compose(...args: string[]) {
  return execFileSync(
    "docker",
    [
      "compose",
      "-p",
      settings.composeProject,
      "--project-directory",
      settings.backendDir,
      ...args,
    ],
    { env: { ...process.env, ...env }, encoding: "utf8", stdio: "pipe" },
  );
}

/** Runs SQL in this run's database as the schema's owner. */
export function sql(statements: string): string {
  return execFileSync(
    "docker",
    [
      "compose",
      "-p",
      settings.composeProject,
      "--project-directory",
      settings.backendDir,
      "exec",
      "-T",
      "postgres",
      "psql",
      "-U",
      env.POSTGRES_USER,
      "-d",
      env.POSTGRES_DB,
      "-At",
      "-v",
      "ON_ERROR_STOP=1",
    ],
    {
      env: { ...process.env, ...env },
      encoding: "utf8",
      input: statements,
      stdio: ["pipe", "pipe", "pipe"],
    },
  );
}

/** JDK 21 for the backend's Maven wrapper: JAVA_HOME, or the Mac's own finder. */
function javaHome(): Record<string, string> {
  if (process.env.SHOTS_JAVA_HOME)
    return { JAVA_HOME: process.env.SHOTS_JAVA_HOME };
  try {
    const home = execFileSync("/usr/libexec/java_home", ["-v", "21"], {
      encoding: "utf8",
      stdio: "pipe",
    }).trim();
    return { JAVA_HOME: home };
  } catch {
    return {};
  }
}

function run(
  name: string,
  command: string,
  args: string[],
  cwd: string,
  extra: Record<string, string>,
): ChildProcess {
  const log = openSync(resolve(settings.workDir, `${name}.log`), "w");
  const child = spawn(command, args, {
    cwd,
    env: { ...process.env, ...extra },
    stdio: ["ignore", log, log],
    // Its own process group, so stopping it also stops what it started.
    detached: true,
  });
  closeSync(log);
  started.push(child);
  return child;
}

async function answers(url: string, child: ChildProcess, name: string) {
  const until = Date.now() + 5 * 60_000;
  while (Date.now() < until) {
    if (child.exitCode !== null)
      throw new Error(
        `${name} stopped while starting. See ${resolve(settings.workDir, `${name}.log`)}`,
      );
    const up = await fetch(url)
      .then((response) => response.status < 500)
      .catch(() => false);
    if (up) return;
    await new Promise((done) => setTimeout(done, 1000));
  }
  throw new Error(`${name} did not answer at ${url} within 5 minutes`);
}

const listening = (port: number) =>
  new Promise<boolean>((done) => {
    const socket = connect({ port, host: "127.0.0.1" });
    socket.once("connect", () => {
      socket.destroy();
      done(true);
    });
    socket.once("error", () => done(false));
  });

/**
 * Refuses to start over something that is already listening: another
 * project's server is never stopped or shared. The Docker ports are checked
 * after this run's own containers are removed.
 */
async function portsAreFree(names: (keyof typeof settings.ports)[]) {
  for (const name of names) {
    const port = settings.ports[name];
    if (await listening(port))
      throw new Error(
        `Port ${port} is in use, and this run needs it for its ${name} server. Stop what uses it, or set SHOTS_${name.toUpperCase()}_PORT in .env.shots.`,
      );
  }
}

/** A new, empty database, then the backend with one platform operator. */
export async function startBackend(slugs: string[]) {
  mkdirSync(settings.workDir, { recursive: true });
  await portsAreFree(["api", "storefront"]);
  env = backendEnv(slugs);
  console.log("Starting a new database, mail and MQTT in Docker");
  compose("down", "--volumes", "--remove-orphans");
  await portsAreFree(["postgres", "smtp", "mail", "mqtt"]);
  compose("up", "--detach", "--wait");

  const mvnw = resolve(settings.backendDir, "mvnw");
  const java = javaHome();
  // The first operator is made by the backend's own one-off profile, which
  // also builds the schema. It reads the password from a file.
  const passwordFile = resolve(settings.workDir, "operator-password");
  writeFileSync(passwordFile, operator.password, { mode: 0o600 });
  console.log("Building the schema and the platform operator");
  try {
    execFileSync(
      mvnw,
      [
        "-q",
        "spring-boot:run",
        "-Dspring-boot.run.profiles=local,create-operator",
      ],
      {
        cwd: settings.backendDir,
        env: {
          ...process.env,
          ...env,
          ...java,
          DISHPATCH_OPERATOR_SETUP_EMAIL: operator.email,
          DISHPATCH_OPERATOR_SETUP_NAME: operator.name,
          DISHPATCH_OPERATOR_SETUP_PASSWORD_FILE: passwordFile,
        },
        stdio: "pipe",
        encoding: "utf8",
        maxBuffer: 256 * 1024 * 1024,
      },
    );
  } catch (error) {
    const output = (error as { stdout?: string }).stdout ?? "";
    writeFileSync(resolve(settings.workDir, "create-operator.log"), output);
    throw new Error(
      `The backend could not create the operator. See ${resolve(settings.workDir, "create-operator.log")}`,
    );
  } finally {
    writeFileSync(passwordFile, "");
  }

  console.log(`Starting the backend on ${apiOrigin}`);
  const backend = run(
    "backend",
    mvnw,
    ["-q", "spring-boot:run", "-Dspring-boot.run.profiles=local"],
    settings.backendDir,
    { ...env, ...java },
  );
  await answers(`${apiOrigin}/actuator/health`, backend, "backend");
}

/** What the storefront's build was made from: its commit and local changes. */
function storefrontState(): string {
  const git = (...args: string[]) =>
    execFileSync("git", args, {
      cwd: settings.storefrontDir,
      encoding: "utf8",
    });
  return `${git("rev-parse", "HEAD")}${git("status", "--porcelain")}`;
}

/** The storefront's commit, for the record of what the pictures show. */
export function commitOf(dir: string): string {
  return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
    cwd: dir,
    encoding: "utf8",
  }).trim();
}

/** Builds the storefront when its code changed, and serves it. */
export async function startStorefront(firstSlug: string) {
  const dir = settings.storefrontDir;
  const stamp = resolve(dir, ".next", "shots-build");
  const state = storefrontState();
  if (!existsSync(stamp) || readFileSync(stamp, "utf8") !== state) {
    console.log("Building the storefront (a few minutes)");
    execFileSync("npx", ["next", "build"], {
      cwd: dir,
      stdio: "pipe",
      encoding: "utf8",
      maxBuffer: 256 * 1024 * 1024,
    });
    writeFileSync(stamp, state);
  }
  const origin = siteOrigin(firstSlug);
  console.log(`Starting the storefront on ${origin}`);
  const storefront = run(
    "storefront",
    "npx",
    ["next", "start", "--port", String(settings.ports.storefront)],
    dir,
    // Nothing stands in front of this server here.
    { API_ORIGIN: apiOrigin, TRUSTED_PROXY_HOPS: "0" },
  );
  await answers(`${origin}/api/health`, storefront, "storefront");
}

/** Stops what this run started and deletes its database. */
export function stopAll() {
  for (const child of started.splice(0)) {
    if (child.pid && child.exitCode === null) {
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
        // Already gone.
      }
    }
  }
  if (env.COMPOSE_PROJECT_NAME) {
    try {
      compose("down", "--volumes", "--remove-orphans");
    } catch (error) {
      console.error(`Could not remove the run's containers: ${error}`);
    }
  }
}
