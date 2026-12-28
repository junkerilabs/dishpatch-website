// A small client for the local backend, as one browser session: it keeps the
// cookies, sends the CSRF token back and carries the sign-in's access token.
import { apiOrigin, mailOrigin } from "./settings.ts";

export type Answer<T = unknown> = {
  status: number;
  body: T;
  etag: string;
};

export class Session {
  private cookies = new Map<string, string>();
  private token = "";
  /** The restaurant's slug, sent as X-Tenant. Empty for a platform operator. */
  readonly tenant: string;

  constructor(tenant = "") {
    this.tenant = tenant;
  }

  private get csrfPath() {
    return this.tenant ? "/api/v1/auth/csrf" : "/api/v1/platform/auth/csrf";
  }

  withToken(token: string) {
    this.token = token;
  }

  async call<T = unknown>(
    method: string,
    path: string,
    body?: unknown,
    headers: Record<string, string> = {},
  ): Promise<Answer<T>> {
    if (method !== "GET" && !this.csrf()) await this.call("GET", this.csrfPath);
    const sent: Record<string, string> = { ...headers };
    if (this.tenant) sent["X-Tenant"] = this.tenant;
    if (this.token) sent.Authorization = `Bearer ${this.token}`;
    if (this.cookies.size)
      sent.Cookie = [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; ");
    const csrf = this.csrf();
    if (csrf) sent["X-XSRF-TOKEN"] = csrf;
    if (body !== undefined && !sent["Content-Type"])
      sent["Content-Type"] = "application/json";
    const response = await fetch(apiOrigin + path, {
      method,
      headers: sent,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    for (const cookie of response.headers.getSetCookie()) {
      const [pair] = cookie.split(";");
      const at = pair.indexOf("=");
      this.cookies.set(pair.slice(0, at), pair.slice(at + 1));
    }
    const text = await response.text();
    let parsed: unknown = text;
    try {
      parsed = text ? JSON.parse(text) : undefined;
    } catch {
      // Not JSON: keep the text.
    }
    return {
      status: response.status,
      body: parsed as T,
      etag: response.headers.get("etag") ?? "",
    };
  }

  /** The call, or an error that says what was asked and what came back. */
  async expect<T = unknown>(
    status: number,
    method: string,
    path: string,
    body?: unknown,
    headers: Record<string, string> = {},
  ): Promise<Answer<T>> {
    const answer = await this.call<T>(method, path, body, headers);
    if (answer.status !== status)
      throw new Error(
        `${method} ${path} answered ${answer.status}, not ${status}: ${JSON.stringify(answer.body).slice(0, 600)}`,
      );
    return answer;
  }

  /** Reads a record and writes it back changed, with its ETag. */
  async change<T = unknown>(
    readPath: string,
    method: string,
    path: string,
    body: unknown,
    status = 200,
  ): Promise<Answer<T>> {
    const now = await this.expect(200, "GET", readPath);
    return this.expect<T>(status, method, path, body, { "If-Match": now.etag });
  }

  private csrf() {
    return (
      this.cookies.get("__Host-XSRF-TOKEN") ?? this.cookies.get("XSRF-TOKEN")
    );
  }
}

/** The token in the newest email to an address, from the local Mailpit. */
export async function emailToken(email: string): Promise<string> {
  for (let waited = 0; waited < 60; waited++) {
    const found = (await (
      await fetch(
        `${mailOrigin}/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`,
      )
    ).json()) as { messages: { ID: string }[] };
    const id = found.messages[0]?.ID;
    if (id) {
      const message = (await (
        await fetch(`${mailOrigin}/api/v1/message/${id}`)
      ).json()) as { Text: string };
      const token = /token=([A-Za-z0-9_-]+)/.exec(message.Text)?.[1];
      if (token) return token;
    }
    await new Promise((done) => setTimeout(done, 500));
  }
  throw new Error(`No email with a link reached ${email} in 30 seconds`);
}
