// Signs the run's platform operator in. Only an operator creates restaurants
// and picks their look, and an operator signs in with a password and then a
// code from an authenticator app, which this file works out as the app would.
import { createHmac } from "node:crypto";
import { Session } from "./api.ts";
import { operator } from "./servers.ts";

/** The six-digit code an authenticator app shows for a secret (RFC 6238). */
export function authenticatorCode(secret: string, at = Date.now()): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const letter of secret.replace(/=+$/, "").toUpperCase())
    bits += alphabet.indexOf(letter).toString(2).padStart(5, "0");
  const key = Buffer.from(
    (bits.match(/.{8}/g) ?? []).map((byte) => Number.parseInt(byte, 2)),
  );
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(at / 30_000)));
  const hash = createHmac("sha1", key).update(counter).digest();
  const offset = hash[hash.length - 1] & 0xf;
  const code = (hash.readUInt32BE(offset) & 0x7fffffff) % 1_000_000;
  return String(code).padStart(6, "0");
}

type Step = { accessToken: string; nextStep?: string; secret?: string };

/** A signed-in operator session on a new backend: sets the authenticator up. */
export async function signInOperator(): Promise<Session> {
  const session = new Session();
  const login = await session.expect<Step>(
    200,
    "POST",
    "/api/v1/platform/auth/login",
    { email: operator.email, password: operator.password },
  );
  session.withToken(login.body.accessToken);
  const enrolment = await session.expect<Step>(
    200,
    "POST",
    "/api/v1/platform/auth/totp/enrolment",
  );
  session.withToken(enrolment.body.accessToken);
  const confirmed = await session.expect<Step>(
    200,
    "POST",
    "/api/v1/platform/auth/totp/enrolment/confirm",
    { code: authenticatorCode(enrolment.body.secret ?? "") },
  );
  session.withToken(confirmed.body.accessToken);
  return session;
}
