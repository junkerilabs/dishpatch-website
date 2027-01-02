"use client";

import { type ChangeEvent, useId, useState } from "react";
import { Pick } from "@/components/switcher";
import { SITE_NAME } from "@/content/site";
import {
  ADS_PERCENTS,
  COMMISSION_PERCENTS,
  COMPETITOR,
  count,
  DEFAULT_ADS_PERCENT,
  DEFAULT_COMMISSION_PERCENT,
  DEFAULT_MONTH,
  EARLY_PRICE_LABEL,
  LATER_MONTHLY_CENTS,
  type Month,
  type MonthColumn,
  monthColumns,
  ordersToCoverMonthly,
  PLAN_CENTS,
  PLAN_NAMES,
  percent,
  price,
} from "@/lib/pricing";

const MOST_ORDERS = 20000;
const LARGEST_ORDER = 1000;

/** A typed number, kept between two limits. An empty or unreadable box counts as `last`. */
export function typedNumber(
  text: string,
  low: number,
  high: number,
  last: number,
): number {
  const value = Number.parseFloat(text);
  return Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : last;
}

/**
 * A number box and the number it stands for. While the box is empty the sums
 * keep the last number typed, and leaving the box writes the number in use back
 * into it, so what is shown is always what is counted.
 */
function useTypedNumber(
  start: number,
  low: number,
  high: number,
  round: (value: number) => number,
) {
  const [text, setText] = useState(String(start));
  const [value, setValue] = useState(start);
  return {
    value,
    box: {
      value: text,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        setText(event.target.value);
        setValue((last) =>
          round(typedNumber(event.target.value, low, high, last)),
        );
      },
      onBlur: () => setText(String(value)),
    },
  };
}

const toCents = (dollars: number) => Math.round(dollars * 100) / 100;

const TITLES: Record<MonthColumn["id"], { title: string; about: string }> = {
  monthly: {
    title: `${SITE_NAME}, ${PLAN_NAMES.monthly}`,
    about: LATER_MONTHLY_CENTS === null ? "No order fee" : EARLY_PRICE_LABEL,
  },
  payPerOrder: {
    title: `${SITE_NAME}, ${PLAN_NAMES.payPerOrder}`,
    about: "Guests pay the order fee",
  },
  competitor: {
    title: "A typical competitor",
    about: `${price(COMPETITOR.planCents)} a month and ${percent(COMPETITOR.salesPercent)} of sales`,
  },
  marketplace: {
    title: "A marketplace app",
    about: "Commission on each order",
  },
};

function Column({ column }: { column: MonthColumn }) {
  const { title, about } = TITLES[column.id];
  const rows: { label: string; value: string; total?: boolean }[] = [
    { label: "Plan", value: price(column.planCents) },
    {
      label:
        column.id === "marketplace" ? "Commission and ads" : "Share of sales",
      value: price(column.fromSalesCents),
    },
    {
      label: "Card processing",
      value:
        column.processingCents === null
          ? "in the commission"
          : price(column.processingCents),
    },
    {
      label: "You pay in a month",
      value: price(column.ownerCents),
      total: true,
    },
    {
      label: "Guests pay in fees",
      value:
        column.guestCents === null
          ? "set by the app"
          : price(column.guestCents),
    },
    {
      label: "Set-up, once",
      value:
        column.setupCents === null
          ? "set by the app"
          : price(column.setupCents),
    },
  ];
  return (
    <div data-column={column.id} className="min-w-0">
      <h3 className="text-[1.0625rem] font-bold">{title}</h3>
      <p className="pb-2 text-[0.875rem] text-mut">{about}</p>
      <dl className="m-0">
        {rows.map(({ label, value, total }) => (
          <div
            key={label}
            className={`flex justify-between gap-3 border-t py-[0.4375rem] ${
              total
                ? "border-solid border-ink font-bold"
                : "border-dashed border-line"
            }`}
          >
            <dt>{label}</dt>
            <dd className="num m-0">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** When the Monthly plan pays for itself, and what the month comes to. */
export function monthVerdict(month: Month): string {
  const { orders, orderCents, commissionPercent, adsPercent } = month;
  const at = `At ${percent(commissionPercent)} marketplace commission${
    adsPercent ? `, ${percent(adsPercent)} on ads` : ""
  } and a ${price(orderCents)} order`;
  const cover = ordersToCoverMonthly(month);
  if (cover === null)
    return `${at}, card processing costs as much as the commission, so a flat plan does not pay for itself.`;
  const [monthly, , , marketplace] = monthColumns(month);
  const more = marketplace.ownerCents - monthly.ownerCents;
  return `${at}, the Monthly plan at ${LATER_MONTHLY_CENTS === null ? "" : "the early adopter price of "}${price(PLAN_CENTS.monthly)} pays for itself in about ${count(cover)} ${cover === 1 ? "order" : "orders"} a month.${
    more > 0
      ? ` At ${count(orders)} orders it leaves you ${price(more)} more each month than the marketplace.`
      : ""
  }`;
}

/**
 * A month of orders, four ways: two of our plans, a typical
 * competitor and a marketplace app. The page is built with the opening example
 * already worked out, so it reads without script; script lets an owner change it.
 */
export function Calculator() {
  const id = useId();
  const orders = useTypedNumber(
    DEFAULT_MONTH.orders,
    0,
    MOST_ORDERS,
    Math.round,
  );
  const order = useTypedNumber(
    DEFAULT_MONTH.orderCents / 100,
    1,
    LARGEST_ORDER,
    toCents,
  );
  const [commission, setCommission] = useState<number>(
    DEFAULT_COMMISSION_PERCENT,
  );
  const [ads, setAds] = useState<number>(DEFAULT_ADS_PERCENT);

  const month: Month = {
    orders: orders.value,
    orderCents: Math.round(order.value * 100),
    commissionPercent: commission,
    adsPercent: ads,
  };

  return (
    <div>
      <h2 className="d h2">What a month of orders costs you</h2>
      <p className="lead mt-3 max-w-[38em]">
        Put in your own month and compare.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 md:flex md:flex-wrap md:gap-x-8">
        <div className="lb md:w-[10.625rem]">
          <label htmlFor={`${id}-orders`}>Orders a month</label>
          <input
            id={`${id}-orders`}
            className="in"
            type="number"
            inputMode="numeric"
            min={0}
            max={MOST_ORDERS}
            step={1}
            {...orders.box}
          />
        </div>
        <div className="lb md:w-[10.625rem]">
          <label htmlFor={`${id}-order`}>Average order ($)</label>
          <input
            id={`${id}-order`}
            className="in"
            type="number"
            inputMode="decimal"
            min={1}
            max={LARGEST_ORDER}
            step="any"
            {...order.box}
          />
        </div>
        <div
          className="col-span-2"
          onChange={(event) =>
            setCommission(
              COMMISSION_PERCENTS[
                Number((event.target as HTMLInputElement).value)
              ],
            )
          }
        >
          <Pick
            name="commission"
            legend="Commission you pay a marketplace"
            options={COMMISSION_PERCENTS.map(percent)}
            defaultIndex={COMMISSION_PERCENTS.indexOf(
              DEFAULT_COMMISSION_PERCENT,
            )}
          />
        </div>
        <div
          className="col-span-2"
          onChange={(event) =>
            setAds(
              ADS_PERCENTS[Number((event.target as HTMLInputElement).value)],
            )
          }
        >
          <Pick
            name="ads"
            legend="What you spend on its ads"
            options={ADS_PERCENTS.map((value) =>
              value === 0 ? "None" : percent(value),
            )}
            defaultIndex={ADS_PERCENTS.indexOf(DEFAULT_ADS_PERCENT)}
            group="b"
          />
        </div>
      </div>
      <noscript>
        <p className="mt-3 text-[0.9375rem] text-mut">
          This is an example month. Changing it needs JavaScript.
        </p>
      </noscript>
      <p role="status" className="mt-5 max-w-[44em] font-bold">
        {monthVerdict(month)}
      </p>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(1.25rem,2.4vw,2rem)] gap-y-7 text-[1rem] sm:grid-cols-2 min-[69rem]:grid-cols-4">
        {monthColumns(month).map((column) => (
          <Column key={column.id} column={column} />
        ))}
      </div>
      <p className="mt-5 max-w-[56em] text-[0.9375rem] text-mut">
        Every order is counted as a card order, with the same card processing
        rate outside the marketplace. Tax and tip are left out. The typical
        competitor is a company that builds restaurant websites, at its
        published price on {COMPETITOR.checkedOn}, when its guests also paid{" "}
        {percent(COMPETITOR.guestPercent)}. A marketplace also brings new guests
        and drivers; {SITE_NAME} is for the guests who already know your name.
      </p>
    </div>
  );
}
