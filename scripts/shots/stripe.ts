// A stand-in for Stripe's API, for the picture run only. The local backend is
// pointed at it (`dishpatch.stripe.api-base`), so card payments, payouts and
// refunds in the pictures are made up here and no real Stripe account, card or
// bank is involved. It answers only the calls the backend makes, and reports
// each payment back with a signed webhook, as Stripe does.
//
// Payouts follow from the payments: one day's card payments become a payout
// made the next day, which reaches the bank the day after.
import { createHmac, randomBytes } from "node:crypto";
import { createServer, type Server } from "node:http";
import { apiOrigin, settings } from "./settings.ts";

const DAY = 86_400;
/** Stripe's standard US card rate, for the made-up processing fee. */
const feeOn = (amount: number) => Math.round(amount * 0.029) + 30;
const id = (prefix: string) => `${prefix}_${randomBytes(12).toString("hex")}`;

type Intent = {
  id: string;
  account: string;
  amount: number;
  currency: string;
  status: string;
  metadata: Record<string, string>;
  applicationFee: number;
  created: number;
  charge?: string;
};
type Movement = {
  id: string;
  account: string;
  category: "charge" | "refund";
  /** The charge or refund it is about. */
  source: string;
  amount: number;
  fee: number;
  /** The part of the fee that is the platform's own, not Stripe's. */
  platformFee: number;
  created: number;
};
type Refund = {
  id: string;
  account: string;
  charge: string;
  intent: string;
  amount: number;
  created: number;
  metadata: Record<string, string>;
};

export class StripeStandIn {
  private server?: Server;
  private intents = new Map<string, Intent>();
  private movements: Movement[] = [];
  private refunds: Refund[] = [];
  private accounts = new Set<string>();
  private webhookSecret: string;
  /** Seconds since 1970 that the stand-in takes as "now" for what it records. */
  private clock?: number;
  /** The start of today in the restaurant's time zone, in seconds. */
  private today = 0;
  private sending = new Set<Promise<void>>();
  /** Calls the backend made that have no answer here, for the run's report. */
  readonly unknown: string[] = [];

  constructor(webhookSecret: string) {
    this.webhookSecret = webhookSecret;
  }

  /** Seeding sets the time before each order, so a month of payments has dates. */
  setClock(seconds: number | undefined) {
    this.clock = seconds;
  }

  setToday(startOfToday: number) {
    this.today = startOfToday;
  }

  private now() {
    return this.clock ?? Math.floor(Date.now() / 1000);
  }

  async start() {
    this.server = createServer(async (request, response) => {
      const chunks: Buffer[] = [];
      for await (const chunk of request) chunks.push(chunk as Buffer);
      const url = new URL(request.url ?? "/", "http://stripe.localhost");
      const raw = Buffer.concat(chunks).toString("utf8");
      const body = raw.startsWith("{")
        ? new URLSearchParams(
            Object.entries(JSON.parse(raw) as Record<string, unknown>).map(
              ([key, value]) => [key, String(value)],
            ),
          )
        : new URLSearchParams(raw);
      const account = String(request.headers["stripe-account"] ?? "");
      let status = 200;
      let answer: unknown;
      try {
        answer = this.answer(
          request.method ?? "GET",
          url.pathname,
          url.searchParams,
          body,
          account,
        );
      } catch (error) {
        status = 404;
        answer = {
          error: {
            type: "invalid_request_error",
            code: "resource_missing",
            message: String(error),
          },
        };
      }
      response.writeHead(status, {
        "Content-Type": "application/json",
        "Request-Id": id("req"),
      });
      response.end(JSON.stringify(answer));
    });
    await new Promise<void>((done, failed) => {
      this.server?.once("error", () =>
        failed(
          new Error(
            `Port ${settings.ports.stripe} is in use, and this run needs it for its Stripe stand-in. Stop what uses it, or set SHOTS_STRIPE_PORT in .env.shots.`,
          ),
        ),
      );
      this.server?.listen(settings.ports.stripe, "127.0.0.1", done);
    });
  }

  stop() {
    this.server?.close();
    this.server?.closeAllConnections();
  }

  private answer(
    method: string,
    path: string,
    query: URLSearchParams,
    body: URLSearchParams,
    account: string,
  ): unknown {
    const parts = path.split("/").filter(Boolean);
    const [, kind, key, action] = parts;
    const route = `${method} /${parts.slice(0, 2).join("/")}`;

    if (path === "/v2/core/accounts" && method === "POST") {
      const made = id("acct");
      this.accounts.add(made);
      return { id: made, object: "v2.core.account" };
    }
    if (path === "/v2/core/account_links" && method === "POST")
      return {
        object: "v2.core.account_link",
        url: "https://connect.stripe.localhost/setup",
        expires_at: new Date(Date.now() + 300_000).toISOString(),
      };
    if (route === "GET /v1/accounts" && key) return this.account(key);
    if (route === "POST /v1/payment_method_domains")
      return { id: id("pmd"), object: "payment_method_domain", enabled: true };

    if (route === "POST /v1/payment_intents" && !key) {
      const intent: Intent = {
        id: id("pi"),
        account,
        amount: Number(body.get("amount")),
        currency: body.get("currency") ?? "usd",
        status: "requires_payment_method",
        metadata: metadata(body),
        applicationFee: Number(body.get("application_fee_amount") ?? 0),
        created: this.now(),
      };
      this.intents.set(intent.id, intent);
      return this.intent(intent);
    }
    if (kind === "payment_intents" && key) {
      const intent = this.intents.get(key);
      if (!intent) throw new Error(`No such payment_intent: ${key}`);
      if (method === "POST" && !action && body.has("amount"))
        intent.amount = Number(body.get("amount"));
      if (method === "POST" && action === "confirm") this.pay(intent);
      if (method === "POST" && action === "cancel") intent.status = "canceled";
      return this.intent(intent);
    }
    if (route === "GET /v1/confirmation_tokens" && key)
      return {
        id: key,
        object: "confirmation_token",
        payment_intent: null,
        setup_future_usage: null,
        payment_method_preview: {
          type: "card",
          card: { brand: "visa", funding: "credit", last4: "4242" },
        },
      };

    if (route === "POST /v1/refunds" && !key) {
      const intent = this.intents.get(body.get("payment_intent") ?? "");
      if (!intent?.charge) throw new Error("No such payment to refund");
      const refund: Refund = {
        id: id("re"),
        account: intent.account,
        charge: intent.charge,
        intent: intent.id,
        amount: Number(body.get("amount") ?? intent.amount),
        created: this.now(),
        metadata: metadata(body),
      };
      this.refunds.push(refund);
      this.movements.push({
        id: id("txn"),
        account: intent.account,
        category: "refund",
        source: refund.id,
        amount: -refund.amount,
        fee: 0,
        platformFee: 0,
        created: refund.created,
      });
      return this.refund(refund);
    }
    if (route === "GET /v1/refunds")
      return list(
        this.refunds
          .filter(
            (refund) =>
              !query.get("payment_intent") ||
              refund.intent === query.get("payment_intent"),
          )
          .map((refund) => this.refund(refund)),
      );
    if (route === "GET /v1/payment_method_configurations") return list([]);
    if (route === "GET /v1/application_fees") return list([]);

    if (route === "GET /v1/balance") {
      // Today's payments are not in a payout yet.
      const pending = this.movements
        .filter((m) => m.account === account && m.created >= this.today)
        .reduce((sum, m) => sum + m.amount - m.fee, 0);
      return {
        object: "balance",
        available: [{ amount: 0, currency: "usd" }],
        pending: [{ amount: pending, currency: "usd" }],
      };
    }
    if (route === "GET /v1/balance_transactions") {
      if (key) {
        const movement = this.movements.find((m) => m.id === key);
        if (!movement) throw new Error(`No such balance transaction: ${key}`);
        return this.movement(movement);
      }
      const payout = this.payouts(account).find(
        (p) => p.id === query.get("payout"),
      );
      if (!payout) throw new Error(`No such payout: ${query.get("payout")}`);
      return page(
        this.movements
          .filter((m) => m.account === account && this.dayOf(m) === payout.day)
          .reverse()
          .map((m) => this.movement(m)),
        query,
      );
    }
    if (route === "GET /v1/payouts") {
      const payouts = this.payouts(account);
      const expand =
        query.getAll("expand[]").length > 0 ||
        [...query.keys()].some((name) => name.startsWith("expand"));
      if (key) {
        const payout = payouts.find((p) => p.id === key);
        if (!payout) throw new Error(`No such payout: ${key}`);
        return this.payout(payout, expand);
      }
      const from = Number(query.get("arrival_date[gte]") ?? 0);
      return page(
        payouts
          .filter((p) => p.arrival >= from)
          .map((p) => this.payout(p, expand)),
        query,
      );
    }

    this.unknown.push(`${method} ${path}`);
    throw new Error(`The Stripe stand-in has no answer for ${method} ${path}`);
  }

  private account(key: string) {
    return {
      id: key,
      object: "account",
      charges_enabled: true,
      payouts_enabled: true,
      details_submitted: true,
      country: "US",
      default_currency: "usd",
      requirements: { past_due: [], currently_due: [], disabled_reason: null },
    };
  }

  /** Marks a location's account ready, as Stripe reports a finished sign-up. */
  async finishOnboarding(account: string) {
    await this.send({
      id: id("evt"),
      object: "event",
      type: "account.updated",
      account,
      created: Math.floor(Date.now() / 1000),
      data: { object: this.account(account) },
    });
  }

  private pay(intent: Intent) {
    if (intent.status === "succeeded") return;
    intent.status = "succeeded";
    intent.charge = id("ch");
    const movement: Movement = {
      id: id("txn"),
      account: intent.account,
      category: "charge",
      source: intent.charge,
      amount: intent.amount,
      fee: feeOn(intent.amount) + intent.applicationFee,
      platformFee: intent.applicationFee,
      created: this.now(),
    };
    this.movements.push(movement);
    const created = this.now();
    // After the answer has gone back, as Stripe's webhooks follow its answers.
    this.sendSoon({
      id: id("evt"),
      object: "event",
      type: "charge.succeeded",
      account: intent.account,
      created,
      data: {
        object: {
          id: intent.charge,
          object: "charge",
          amount: intent.amount,
          currency: intent.currency,
          payment_intent: intent.id,
          balance_transaction: movement.id,
          application_fee: null,
          status: "succeeded",
          paid: true,
        },
      },
    });
  }

  /** Sends a webhook shortly, and again if the backend was not ready for it. */
  private sendSoon(event: object) {
    const sending = (async () => {
      let failure: unknown;
      for (let attempt = 0; attempt < 6; attempt++) {
        await new Promise((done) => setTimeout(done, 150 * 2 ** attempt));
        try {
          return await this.send(event);
        } catch (error) {
          failure = error;
        }
      }
      this.unknown.push(`webhook: ${failure}`);
    })().finally(() => this.sending.delete(sending));
    this.sending.add(sending);
  }

  /** Resolves once every webhook on its way has been delivered. */
  async settled() {
    await Promise.all(this.sending);
  }

  private intent(intent: Intent) {
    return {
      id: intent.id,
      object: "payment_intent",
      amount: intent.amount,
      amount_received: intent.status === "succeeded" ? intent.amount : 0,
      currency: intent.currency,
      status: intent.status,
      client_secret: `${intent.id}_secret_${"standin"}`,
      metadata: intent.metadata,
      latest_charge: intent.charge ?? null,
      application_fee_amount: intent.applicationFee || null,
      created: intent.created,
      livemode: false,
    };
  }

  private refund(refund: Refund) {
    return {
      id: refund.id,
      object: "refund",
      amount: refund.amount,
      currency: "usd",
      charge: refund.charge,
      payment_intent: refund.intent,
      status: "succeeded",
      created: refund.created,
      metadata: refund.metadata,
    };
  }

  private movement(movement: Movement) {
    return {
      id: movement.id,
      object: "balance_transaction",
      amount: movement.amount,
      fee: movement.fee,
      net: movement.amount - movement.fee,
      currency: "usd",
      created: movement.created,
      reporting_category: movement.category,
      type: movement.category,
      source: movement.source,
      status: "available",
      fee_details:
        movement.category === "charge"
          ? [
              {
                type: "stripe_fee",
                amount: movement.fee - movement.platformFee,
                currency: "usd",
                description: "Stripe processing fees",
              },
              ...(movement.platformFee
                ? [
                    {
                      type: "application_fee",
                      amount: movement.platformFee,
                      currency: "usd",
                      description: "Heyord application fee",
                    },
                  ]
                : []),
            ]
          : [],
    };
  }

  private dayOf(movement: Movement) {
    return Math.floor((movement.created - this.today) / DAY);
  }

  /** One payout for each finished day with payments, newest first. */
  private payouts(account: string) {
    const days = new Map<number, number>();
    for (const movement of this.movements) {
      if (movement.account !== account) continue;
      const day = this.dayOf(movement);
      if (day >= 0) continue;
      days.set(day, (days.get(day) ?? 0) + movement.amount - movement.fee);
    }
    return [...days]
      .sort(([a], [b]) => b - a)
      .map(([day, amount]) => ({
        id: `po_shots${String(-day).padStart(4, "0")}`,
        day,
        amount,
        created: this.today + (day + 1) * DAY + 3600,
        // Noon UTC of the arrival day, so the date reads the same anywhere.
        arrival: utcNoon(this.today + (day + 2) * DAY),
      }));
  }

  private payout(
    payout: { id: string; amount: number; created: number; arrival: number },
    expand: boolean,
  ) {
    const bank = {
      id: "ba_shots",
      object: "bank_account",
      // The name Stripe's own test mode gives its test bank.
      bank_name: "STRIPE TEST BANK",
      last4: "6789",
      currency: "usd",
      country: "US",
    };
    return {
      id: payout.id,
      object: "payout",
      amount: payout.amount,
      currency: "usd",
      created: payout.created,
      arrival_date: payout.arrival,
      status: payout.arrival < this.today ? "paid" : "in_transit",
      automatic: true,
      method: "standard",
      type: "bank_account",
      destination: expand ? bank : bank.id,
      failure_code: null,
      failure_message: null,
      livemode: false,
    };
  }

  private async send(event: object) {
    const payload = JSON.stringify(event);
    const at = Math.floor(Date.now() / 1000);
    const signature = createHmac("sha256", this.webhookSecret)
      .update(`${at}.${payload}`)
      .digest("hex");
    const response = await fetch(`${apiOrigin}/webhooks/stripe/connect`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Stripe-Signature": `t=${at},v1=${signature}`,
      },
      body: payload,
    });
    if (!response.ok)
      throw new Error(
        `The backend answered ${response.status} to a ${(event as { type: string }).type} webhook: ${await response.text()}`,
      );
  }
}

const utcNoon = (seconds: number) =>
  Math.floor((seconds + DAY / 2) / DAY) * DAY + DAY / 2;

function metadata(body: URLSearchParams) {
  const found: Record<string, string> = {};
  for (const [key, value] of body) {
    const name = /^metadata\[(.+)\]$/.exec(key)?.[1];
    if (name) found[name] = value;
  }
  return found;
}

const list = (data: unknown[]) => ({
  object: "list",
  data,
  has_more: false,
  url: "/v1/list",
});

/** One page of a list, the way Stripe pages: `limit` and `starting_after`. */
function page(all: { id: string }[], query: URLSearchParams) {
  const after = query.get("starting_after");
  const from = after ? all.findIndex((item) => item.id === after) + 1 : 0;
  const limit = Number(query.get("limit") ?? 10);
  return {
    object: "list",
    data: all.slice(from, from + limit),
    has_more: from + limit < all.length,
    url: "/v1/list",
  };
}
