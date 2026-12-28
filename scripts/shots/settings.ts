// Where the picture run finds the two projects it draws from, and the ports
// it uses. Everything can be set in `.env.shots`, which git ignores.
import { existsSync } from "node:fs";
import { resolve } from "node:path";

try {
  process.loadEnvFile(".env.shots");
} catch {
  // No file: the settings come from the environment, or the defaults below.
}

const env = process.env;
const port = (name: string, fallback: number) => Number(env[name] ?? fallback);

export const settings = {
  /** A checkout of junkerilabs/dishpatch-storefront, with `npm ci` done. */
  storefrontDir: resolve(env.SHOTS_STOREFRONT_DIR ?? "../dishpatch-storefront"),
  /** A checkout of junkerilabs/dishpatch, the backend. */
  backendDir: resolve(env.SHOTS_BACKEND_DIR ?? "../dishpatch"),
  /** Scratch files: logs, raw screenshots. Git ignores it. */
  workDir: resolve(".shots"),
  /** The Docker Compose project of this run's own database, mail and MQTT. */
  composeProject: env.SHOTS_COMPOSE_PROJECT ?? "coneeko-shots",
  // Ports no other Coneeko project on this computer uses by default.
  ports: {
    api: port("SHOTS_API_PORT", 8195),
    storefront: port("SHOTS_STOREFRONT_PORT", 3295),
    postgres: port("SHOTS_POSTGRES_PORT", 5495),
    smtp: port("SHOTS_SMTP_PORT", 1095),
    mail: port("SHOTS_MAIL_PORT", 8196),
    mqtt: port("SHOTS_MQTT_PORT", 1995),
    stripe: port("SHOTS_STRIPE_PORT", 8197),
  },
};

export const apiOrigin = `http://localhost:${settings.ports.api}`;
export const mailOrigin = `http://127.0.0.1:${settings.ports.mail}`;
export const stripeOrigin = `http://127.0.0.1:${settings.ports.stripe}`;

/** A restaurant's site on the local storefront: its slug names it. */
export const siteOrigin = (slug: string) =>
  `http://${slug}.localhost:${settings.ports.storefront}`;

/** What is missing before anything starts, in words. Empty when ready. */
export function missing(): string[] {
  const problems: string[] = [];
  if (!existsSync(resolve(settings.storefrontDir, "package.json")))
    problems.push(
      `No storefront at ${settings.storefrontDir}. Clone junkerilabs/dishpatch-storefront there or set SHOTS_STOREFRONT_DIR in .env.shots.`,
    );
  else if (!existsSync(resolve(settings.storefrontDir, "node_modules")))
    problems.push(
      `The storefront at ${settings.storefrontDir} has no node_modules. Run npm ci there.`,
    );
  if (!existsSync(resolve(settings.backendDir, "mvnw")))
    problems.push(
      `No backend at ${settings.backendDir}. Clone junkerilabs/dishpatch there or set SHOTS_BACKEND_DIR in .env.shots.`,
    );
  return problems;
}
