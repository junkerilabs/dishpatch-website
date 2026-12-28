// A month of made-up trade for the sample restaurant, so Reports, Payments,
// the dashboard and the live orders list have something true to their own
// working to show. Every order goes through the backend as a guest's or a
// member's order would: placed, paid (card payments through the Stripe
// stand-in), then moved along by the owner. Afterwards the orders are moved
// back in time in the run's own database, because the backend has no other
// way to hold an order placed last week.
//
// Nobody here is real. Names are invented, emails end in .example and phone
// numbers are in the fictional 555-01xx range.
import { randomBytes, randomUUID } from "node:crypto";
import { emailToken, Session } from "./api.ts";
import { type Built, signIn } from "./seed.ts";
import { sql } from "./servers.ts";
import type { StripeStandIn } from "./stripe.ts";

/** The same "random" numbers every run, so the pictures change only when the product does. */
function numbers(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MEMBERS = [
  "Maya Ellis",
  "Daniel Osei",
  "Priya Raman",
  "Tom Becker",
  "Sara Lindqvist",
  "Andre Fontaine",
  "Mei Tanaka",
  "Lucas Moreau",
  "Hannah Weiss",
  "Omar Haddad",
];
// Guests who order without an account: 12 first names with 12 last names.
const FIRST = [
  "Nora",
  "Ben",
  "Ivy",
  "Felix",
  "Rosa",
  "Hugo",
  "Tessa",
  "Jonah",
  "Clara",
  "Miles",
  "Elena",
  "Theo",
];
const LAST = [
  "Castell",
  "Arkwright",
  "Halloran",
  "Brandt",
  "Delmar",
  "Lindahl",
  "Quill",
  "Reeve",
  "Voss",
  "Ashby",
  "Marsh",
  "Larkin",
];
/** 144 different names, with no first or last name twice in a row. */
const GUESTS = Array.from({ length: FIRST.length * LAST.length }, (_, i) => {
  const at = i % FIRST.length;
  const round = Math.floor(i / FIRST.length);
  return `${FIRST[at]} ${LAST[(at + round * 5 + 3) % LAST.length]}`;
});
const emailOf = (name: string, host: string) =>
  `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@${host}.example`;
/** 555-0100 to 555-0199 is kept for fiction in every US area code. */
const phoneOf = (index: number) =>
  `+1217555${String(100 + (index % 100)).padStart(4, "0")}`;

/** Favourites first: the higher the weight, the more often it is ordered. */
const POPULARITY: [dish: string, weight: number][] = [
  ["Dal bhat", 9],
  ["Momo and spring roll platter", 8],
  ["Chicken sekuwa", 6],
  ["Chicken chow mein", 6],
  ["Vegetable thukpa", 4],
  ["Sekuwa mixed grill", 3],
  ["Himalayan tea", 5],
  ["Fresh lemon soda", 4],
];

type Plan = {
  /** When it was placed. */
  at: Date;
  /** Index into MEMBERS, or undefined for a guest. */
  member?: number;
  guest?: number;
  card: boolean;
  lines: { dish: string; quantity: number; spice: string; extra?: string }[];
  tip?: string;
  coupon?: string;
  /** Where the order stands when the pictures are taken. */
  ends: "PICKED_UP" | "CANCELLED" | "READY_FOR_PICKUP" | "PREPARING" | "NEW";
  refund?: string;
  /** A member takes $5 off with 100 points, when they have them. */
  redeem?: boolean;
};

const parts = (date: Date, timeZone: string) =>
  Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      weekday: "short",
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value]),
  );

/** The moment a clock in `timeZone` shows this time, `days` from today. */
export function localTime(
  timeZone: string,
  days: number,
  hour: number,
  minute: number,
  now = new Date(),
): Date {
  const today = parts(now, timeZone);
  const wanted = Date.UTC(
    Number(today.year),
    Number(today.month) - 1,
    Number(today.day) + days,
    hour,
    minute,
  );
  // What the zone's clock shows at that UTC moment tells how far off it is.
  const shown = parts(new Date(wanted), timeZone);
  const shownAsUtc = Date.UTC(
    Number(shown.year),
    Number(shown.month) - 1,
    Number(shown.day),
    Number(shown.hour),
    Number(shown.minute),
  );
  return new Date(wanted - (shownAsUtc - wanted));
}

/**
 * The moment the pictures show: the last time the restaurant's clock read
 * 6:40 in the evening, with the dinner rush under way. The orders are made
 * around it and the browser that takes the pictures is set to it, so they look
 * the same whatever hour the run happens at.
 */
export function showTime(timeZone: string, now = new Date()): Date {
  const today = localTime(timeZone, 0, 18, 40, now);
  return today.getTime() <= now.getTime() - 5 * 60_000
    ? today
    : localTime(timeZone, -1, 18, 40, now);
}

/** Reports show 30 days beside the 30 before, so two months are made. */
const DAYS = 60;

/** The month's orders, oldest first, then today's. */
export function plan(
  timeZone: string,
  prices: Map<string, number>,
  now = new Date(),
): Plan[] {
  const random = numbers(20261227);
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
  const total = POPULARITY.reduce((sum, [, weight]) => sum + weight, 0);
  const dish = () => {
    let at = random() * total;
    for (const [name, weight] of POPULARITY) {
      at -= weight;
      if (at < 0) return name;
    }
    return POPULARITY[0][0];
  };
  const lines = () => {
    const count = 1 + Math.floor(random() * 3);
    const chosen = new Map<string, Plan["lines"][number]>();
    for (let i = 0; i < count; i++) {
      const name = dish();
      const line = chosen.get(name);
      if (line) line.quantity++;
      else
        chosen.set(name, {
          dish: name,
          quantity: random() < 0.25 ? 2 : 1,
          spice: pick(["Mild", "Medium", "Medium", "Hot"]),
          extra:
            random() < 0.2 ? pick(["Extra achar", "Fried egg"]) : undefined,
        });
    }
    return [...chosen.values()];
  };
  // A guest without an account is nearly always new: each of the 144 names
  // is used in turn. A few come back.
  let nextGuest = 0;
  const guest = () => ({
    guest:
      nextGuest > 5 && random() < 0.15
        ? Math.floor(random() * nextGuest)
        : nextGuest++ % GUESTS.length,
  });
  const who = (): Pick<Plan, "member" | "guest"> =>
    random() < 0.5
      ? // The first few members are the regulars.
        { member: Math.floor(random() ** 2 * MEMBERS.length) }
      : guest();

  const orders: Plan[] = [];
  for (let day = -DAYS; day < 0; day++) {
    const weekday = parts(localTime(timeZone, day, 12, 0, now), timeZone)
      .weekday as string;
    const busy = { Fri: 5, Sat: 7, Sun: 5 }[weekday] ?? 3;
    // The older month is a little quieter, so this one compares well.
    const count = busy + Math.floor(random() * 3) - (day < -30 ? 1 : 0);
    const times: Date[] = [];
    for (let i = 0; i < count; i++) {
      const dinner = random() < 0.62;
      const hour = dinner
        ? 17 + Math.floor(random() ** 1.4 * 4)
        : 11 + Math.floor(random() * 3);
      times.push(
        localTime(timeZone, day, hour, Math.floor(random() * 60), now),
      );
    }
    times.sort((a, b) => a.getTime() - b.getTime());
    for (const at of times) {
      const order: Plan = {
        at,
        ...who(),
        card: random() < 0.74,
        lines: lines(),
        tip:
          random() < 0.5 ? pick(["2.00", "3.00", "4.00", "5.00"]) : undefined,
        ends: random() < 0.03 ? "CANCELLED" : "PICKED_UP",
      };
      const food = order.lines.reduce(
        (sum, line) => sum + (prices.get(line.dish) ?? 0) * line.quantity,
        0,
      );
      if (random() < 0.2)
        // MOMO5 needs $25 of food; a smaller order uses the lunch code.
        order.coupon = food >= 25 && random() < 0.5 ? "MOMO5" : "LUNCH15";
      // Now and then a member spends points, in the last two weeks. Points
      // pay for half an order at most, so the $5 needs a big enough order.
      else if (
        order.member !== undefined &&
        day > -14 &&
        food >= 14 &&
        random() < 0.3
      )
        order.redeem = true;
      orders.push(order);
    }
  }
  // Three refunds, each for a card order on a different day of the last weeks.
  const reasons = [
    "An item was missing",
    "The order was late",
    "An item was missing",
  ];
  for (const day of [-19, -11, -4]) {
    const from = localTime(timeZone, day, 0, 0, now).getTime();
    const found = orders.find(
      (order) =>
        order.at.getTime() >= from && order.card && order.ends === "PICKED_UP",
    );
    if (found) found.refund = reasons.pop();
  }

  // Today: lunch and the early evening done, and the open orders the live
  // list shows.
  const ago = (minutes: number) => new Date(now.getTime() - minutes * 60_000);
  const today: [number, Plan["ends"]][] = [
    [395, "PICKED_UP"],
    [371, "PICKED_UP"],
    [340, "PICKED_UP"],
    [96, "PICKED_UP"],
    [64, "PICKED_UP"],
    [52, "PICKED_UP"],
    [41, "PICKED_UP"],
    [27, "READY_FOR_PICKUP"],
    [19, "READY_FOR_PICKUP"],
    [14, "PREPARING"],
    [11, "PREPARING"],
    [8, "PREPARING"],
    [4, "NEW"],
    [2, "NEW"],
  ];
  for (const [minutes, ends] of today)
    orders.push({
      at: ago(minutes),
      // Guests, whose names the live orders list shows.
      ...guest(),
      card: random() < 0.74,
      lines: lines(),
      tip: random() < 0.5 ? "3.00" : undefined,
      ends,
    });
  return orders;
}

type Order = {
  id: string;
  guestToken?: string;
  lines: { lineId: string }[];
};

/** Minutes after an order was placed that each step happened. */
const STEP_MINUTES: Record<string, [from: number, to: number]> = {
  PREPARING: [1, 4],
  READY_FOR_PICKUP: [12, 24],
  PICKED_UP: [18, 34],
  CANCELLED: [3, 9],
};

const key = () => ({ "Idempotency-Key": randomUUID() });

/** Returns the moment the pictures show (see showTime). */
export async function seedActivity(
  built: Built,
  stripe: StripeStandIn,
): Promise<Date> {
  const { owner, restaurant, locationId, dishes, choices } = built;
  const { slug } = restaurant;
  const zone = restaurant.location.timeZone;
  const now = showTime(zone);
  stripe.setToday(Math.floor(localTime(zone, 0, 0, 0, now).getTime() / 1000));

  // The location's own Stripe account, finished at once by the stand-in.
  await owner.expect(
    200,
    "POST",
    `/api/v1/admin/locations/${locationId}/payments/onboarding`,
  );
  await owner.expect(
    200,
    "GET",
    `/api/v1/admin/locations/${locationId}/payments/account`,
  );

  // Rewards: points, three tiers, two rewards and a birthday bonus.
  await owner.change(
    "/api/v1/loyalty/settings",
    "PUT",
    "/api/v1/loyalty/settings",
    {
      enabled: true,
      pointsPerDollar: "1.00",
      pointsDiscountEnabled: true,
      redeemPoints: 100,
      redeemValue: "5.00",
      minRedeemPoints: 100,
      maxRedeemPercent: 50,
      signupBonus: 25,
      tiersEnabled: true,
      tierWindowMonths: 12,
      expiryEnabled: false,
      expiryMonths: 12,
      locationIds: [],
    },
  );
  for (const tier of [
    {
      name: "Friend",
      minPoints: 0,
      earnMultiplier: "1.00",
      benefits: "Points on every order",
    },
    {
      name: "Regular",
      minPoints: 150,
      earnMultiplier: "1.25",
      benefits: "25% more points",
    },
    {
      name: "Family",
      minPoints: 400,
      earnMultiplier: "1.50",
      benefits: "50% more points and a tea on us",
    },
  ])
    await owner.expect(201, "POST", "/api/v1/loyalty/tiers", {
      ...tier,
      active: true,
    });
  const rewards = [
    {
      name: "A pot of Himalayan tea",
      type: "FREE_ITEM",
      pointsCost: 60,
      menuItemId: dishes.get("Himalayan tea"),
    },
    {
      name: "$5 off your order",
      type: "AMOUNT_OFF",
      pointsCost: 100,
      amountOff: "5.00",
    },
  ];
  for (const [displayOrder, reward] of rewards.entries())
    await owner.expect(201, "POST", "/api/v1/loyalty/rewards", {
      ...reward,
      active: true,
      displayOrder,
      locationIds: [],
    });
  await owner.expect(201, "POST", "/api/v1/loyalty/campaigns", {
    name: "Birthday bonus",
    type: "BIRTHDAY",
    bonusPoints: 50,
    active: true,
    daysOfWeek: [],
    locationIds: [],
    menuItemIds: [],
  });

  // Promo codes.
  const until = localTime(zone, 21, 23, 0, now);
  for (const coupon of [
    {
      code: "LUNCH15",
      type: "PERCENTAGE",
      percentOff: "15",
      description: "15% off lunch orders",
      validUntil: until.toISOString(),
      maxUses: 200,
    },
    {
      code: "MOMO5",
      type: "FIXED_AMOUNT",
      amountOff: "5.00",
      minimumOrder: "25.00",
      description: "$5 off orders of $25 or more",
      maxUses: 100,
    },
    {
      code: "WELCOME10",
      type: "PERCENTAGE",
      percentOff: "10",
      description: "10% off a first order",
      firstOrderOnly: true,
    },
  ])
    await owner.expect(201, "POST", "/api/v1/coupons", {
      ...coupon,
      // The backend takes a start that is not in the past; it is moved back below.
      validFrom: new Date(Date.now() + 2000).toISOString(),
    });
  await new Promise((done) => setTimeout(done, 2500));

  // Rewards members: each signs up, confirms the email and joins.
  const members: Session[] = [];
  for (const name of MEMBERS) {
    const email = emailOf(name, "members");
    const secret = `Shots-${randomBytes(15).toString("base64url")}`;
    await new Session(slug).expect(202, "POST", "/api/v1/auth/register", {
      email,
      name,
      password: secret,
    });
    await new Session(slug).expect(204, "POST", "/api/v1/auth/email/verify", {
      token: await emailToken(email),
    });
    const member = await signIn(slug, email, secret);
    const joined = await member.call("POST", "/api/v1/loyalty/me/join");
    if (![200, 201, 204, 409].includes(joined.status))
      throw new Error(`Joining rewards answered ${joined.status}`);
    members.push(member);
  }

  const prices = new Map(
    restaurant.menu.flatMap(({ dishes: list }) =>
      list.map((dish): [string, number] => [dish.name, Number(dish.price)]),
    ),
  );
  const orders = plan(zone, prices, now);
  console.log(
    `${new Date().toISOString().slice(11, 19)} Placing ${orders.length} sample orders at ${restaurant.name}`,
  );
  const placed: { id: string; order: Plan; steps: string[] }[] = [];
  for (const [index, order] of orders.entries()) {
    stripe.setClock(Math.floor(order.at.getTime() / 1000));
    const session =
      order.member === undefined ? new Session(slug) : members[order.member];
    const guestName = GUESTS[order.guest ?? 0];
    const made = await session.expect<Order>(
      201,
      "POST",
      `/api/v1/locations/${locationId}/orders`,
      {
        fulfillment: "PICKUP",
        paymentMethod: order.card ? "ONLINE" : "CASH_ON_PICKUP",
        guest:
          order.member === undefined
            ? {
                name: guestName,
                email: emailOf(guestName, "guests"),
                phone: phoneOf(order.guest ?? 0),
              }
            : undefined,
        lines: order.lines.map((line) => ({
          itemId: dishes.get(line.dish),
          quantity: line.quantity,
          choiceIds: line.dish.match(/tea|soda/)
            ? []
            : [
                choices.get(`Spice level/${line.spice}`),
                ...(line.extra &&
                ["Dal bhat", "Chicken chow mein"].includes(line.dish)
                  ? [choices.get(`Add to your plate/${line.extra}`)]
                  : []),
              ],
        })),
        tip: order.tip,
        couponCode: order.coupon,
        redeemPoints:
          order.redeem && (await hasPoints(session)) ? 100 : undefined,
      },
      key(),
    );
    const { id, guestToken } = made.body;
    if (order.card) {
      const pay = guestToken
        ? `/api/v1/orders/lookup/${guestToken}/payment`
        : `/api/v1/orders/${id}/payment`;
      await session.expect(200, "POST", pay, undefined, key());
      await session.expect(
        200,
        "POST",
        `${pay}/confirmation`,
        { confirmationToken: `ctoken_shots${index}` },
        key(),
      );
    }
    const steps =
      order.ends === "NEW"
        ? []
        : order.ends === "CANCELLED"
          ? ["CANCELLED"]
          : ["PREPARING", "READY_FOR_PICKUP", "PICKED_UP"].slice(
              0,
              ["PREPARING", "READY_FOR_PICKUP", "PICKED_UP"].indexOf(
                order.ends,
              ) + 1,
            );
    let current = await owner.expect(200, "GET", `/api/v1/orders/${id}`);
    for (const status of steps)
      current = await owner.expect(
        200,
        "PATCH",
        `/api/v1/orders/${id}/status`,
        status === "CANCELLED"
          ? { status, reason: "The guest asked to cancel" }
          : { status },
        { "If-Match": current.etag },
      );
    placed.push({ id, order, steps });
    // A cancelled card order is paid back by the backend itself.
    if (order.ends === "CANCELLED" && order.card) await refunded(owner, id);
    if (order.refund) {
      // A day later, one item of the order is refunded.
      stripe.setClock(Math.floor(order.at.getTime() / 1000) + 20 * 3600);
      await owner.expect(
        202,
        "POST",
        `/api/v1/orders/${id}/refunds`,
        {
          kind: "ITEMS",
          items: [{ lineId: made.body.lines[0].lineId, units: 1 }],
          reason: order.refund,
        },
        key(),
      );
      await refunded(owner, id);
    }
  }
  stripe.setClock(undefined);
  await stripe.settled();
  backdate(placed, built, now);
  return now;
}

async function hasPoints(member: Session) {
  const mine = await member.expect<{ points?: number; balance?: number }>(
    200,
    "GET",
    "/api/v1/loyalty/me",
  );
  return (mine.body.points ?? mine.body.balance ?? 0) >= 100;
}

/** Waits until the backend has sent a refund to the stand-in and heard back. */
async function refunded(owner: Session, orderId: string) {
  for (let tries = 0; tries < 60; tries++) {
    const refunds = await owner.expect<{ refunds: { status: string }[] }>(
      200,
      "GET",
      `/api/v1/orders/${orderId}/refunds`,
    );
    const list = refunds.body.refunds;
    if (list.length && list.every(({ status }) => status === "SUCCEEDED"))
      return;
    await new Promise((done) => setTimeout(done, 500));
  }
  throw new Error(
    `The refund on order ${orderId} did not finish in 30 seconds`,
  );
}

/**
 * Moves each order, and what follows from it, back to the time it was planned
 * for. This is the one thing done in the database directly: the backend only
 * places orders now.
 */
function backdate(
  placed: { id: string; order: Plan; steps: string[] }[],
  built: Built,
  now: Date,
) {
  const random = numbers(7);
  const statements: string[] = ["BEGIN;"];
  // The points ledger is left alone: the database lets nothing change it, so
  // the month's points all show as earned on the day of the run.
  const tables = [
    ["order_items", "created_at"],
    ["order_status_history", "changed_at"],
    ["order_status_history", "created_at"],
    ["payments", "created_at"],
    ["refunds", "created_at"],
    ["loyalty_orders", "created_at"],
    ["coupon_redemptions", "created_at"],
    ["guest_order_links", "created_at"],
  ];
  for (const { id, order, steps } of placed) {
    const at = order.at.toISOString();
    const shift = `(timestamptz '${at}' - (SELECT placed_at FROM orders WHERE id = '${id}'))`;
    for (const [table, column] of tables)
      statements.push(
        `UPDATE ${table} SET ${column} = ${column} + ${shift} WHERE order_id = '${id}';`,
      );
    // A refund is made the day after its order.
    statements.push(
      `UPDATE refunds SET created_at = created_at + interval '20 hours' WHERE order_id = '${id}';`,
    );
    // The kitchen takes its time over each step.
    for (const step of steps) {
      const [from, to] = STEP_MINUTES[step];
      const minutes = from + Math.floor(random() * (to - from + 1));
      const reached = Math.min(
        order.at.getTime() + minutes * 60_000,
        now.getTime() - 20_000,
      );
      statements.push(
        `UPDATE order_status_history SET changed_at = '${new Date(reached).toISOString()}' WHERE order_id = '${id}' AND to_status = '${step}';`,
      );
    }
    statements.push(
      `UPDATE orders SET placed_at = '${at}', created_at = '${at}', kitchen_at = kitchen_at + ${shift} WHERE id = '${id}';`,
    );
  }
  const tenant = `'${built.tenantId}'`;
  statements.push(
    // A member joined just before their first order, and a code began before its first use.
    `UPDATE users u SET created_at = f.first - interval '10 minutes', email_verified_at = f.first - interval '8 minutes'
       FROM (SELECT customer_id, MIN(placed_at) AS first FROM orders WHERE tenant_id = ${tenant} GROUP BY 1) f
      WHERE u.id = f.customer_id;`,
    `UPDATE loyalty_members m SET created_at = u.created_at FROM users u WHERE u.id = m.user_id AND m.tenant_id = ${tenant};`,
    `UPDATE coupons SET valid_from = (SELECT MIN(placed_at) FROM orders WHERE tenant_id = ${tenant}) - interval '5 days', created_at = (SELECT MIN(placed_at) FROM orders WHERE tenant_id = ${tenant}) - interval '5 days' WHERE tenant_id = ${tenant};`,
    // The days' totals are added up from the orders again.
    `DELETE FROM sales_day_hours WHERE tenant_id = ${tenant};`,
    `DELETE FROM sales_day_items WHERE tenant_id = ${tenant};`,
    `DELETE FROM sales_days WHERE tenant_id = ${tenant};`,
    "COMMIT;",
  );
  sql(statements.join("\n"));
}
