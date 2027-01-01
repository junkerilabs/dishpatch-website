import { LiveResult } from "@/components/live-result";
import { Panel, Pick, Switcher } from "@/components/switcher";
import {
  breakEvenOrders,
  count,
  DEFAULT_ORDER_VOLUME,
  FLAT_PLAN_NAMES,
  LATER_MONTHLY_CENTS,
  OFFER_ANNUAL,
  ORDER_VOLUMES,
  PLAN_NAMES,
  PROCESSING_NOTE,
  planCosts,
  planVerdict,
  price,
  setupFeeCents,
  setupPlanNames,
  usd,
} from "@/lib/pricing";

const PAD =
  "px-[0.375rem] first:pl-0 last:pr-0 md:px-[0.875rem] md:first:pl-[0.875rem] md:last:pr-[0.875rem]";
const HEAD = `${PAD} border-b border-line py-[0.625rem] align-bottom text-[0.6875rem] font-bold tracking-[0.02em] text-mut uppercase md:text-[0.75rem] md:tracking-[0.06em]`;
const CELL = `${PAD} border-b border-line py-3 align-middle`;

/** What a screen reader hears when the number of orders changes. */
export const volumeAnnouncement = (orders: number) =>
  `${count(orders)} card orders a month. ${planVerdict(orders)}`;

/**
 * "Which plan costs least": what the owner pays, what guests pay in fees and
 * the two together, at three numbers of card orders a month. Every figure, the
 * "lowest" mark and the sentence are worked out from the shared prices.
 */
export function WhichPlan() {
  return (
    <section className="band" aria-labelledby="which-plan-heading">
      <Switcher className="wrap sec">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h2 id="which-plan-heading" className="d h2">
              Which plan costs least
            </h2>
            <p className="lead mt-3 max-w-[36em]">
              It depends on how many card orders you take. On Pay per order your
              guests cover the cost; on {FLAT_PLAN_NAMES} you do.
            </p>
          </div>
          <Pick
            name="volume"
            legend="Card orders a month"
            options={ORDER_VOLUMES.map(count)}
            defaultIndex={ORDER_VOLUMES.indexOf(DEFAULT_ORDER_VOLUME)}
          />
        </div>
        {ORDER_VOLUMES.map((orders, index) => (
          <Panel
            key={orders}
            a={index}
            className="mt-[clamp(1.125rem,2.8vw,2rem)]"
          >
            <table className="tbl w-full border-collapse text-[0.875rem] md:text-[1rem]">
              <caption className="sr">
                What each plan costs in a month at {count(orders)} card orders
              </caption>
              <thead>
                <tr>
                  <th scope="col" className={`${HEAD} w-[34%] text-left`}>
                    {count(orders)} card orders a month
                  </th>
                  {["You pay us", "Your guests pay in fees", "Together"].map(
                    (label) => (
                      <th
                        key={label}
                        scope="col"
                        className={`${HEAD} text-right`}
                      >
                        {label}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {planCosts(orders).map((row) => {
                  const cell = `${CELL} ${row.lowest ? "font-bold" : "font-medium"}`;
                  return (
                    <tr key={row.plan} className="[&:last-child>*]:border-b-0">
                      <th scope="row" className={`${cell} text-left`}>
                        {PLAN_NAMES[row.plan]}
                        {row.lowest && (
                          <span className="font-medium text-oktx">
                            {" "}
                            · lowest
                          </span>
                        )}
                      </th>
                      <td className={`${cell} num`}>{usd(row.ownerCents)}</td>
                      <td className={`${cell} num`}>{usd(row.guestCents)}</td>
                      <td className={`${cell} num`}>
                        {usd(row.togetherCents)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-[0.875rem] max-w-[46em]">{planVerdict(orders)}</p>
          </Panel>
        ))}
        <LiveResult
          messages={Object.fromEntries(
            ORDER_VOLUMES.map((orders, index) => [
              String(index),
              volumeAnnouncement(orders),
            ]),
          )}
        />
        <p className="mt-2 max-w-[46em] text-[0.9375rem] text-mut">
          {PROCESSING_NOTE} The {price(setupFeeCents())} set-up fee on{" "}
          {setupPlanNames().withFee} is paid once and is not in these sums.
          {LATER_MONTHLY_CENTS !== null &&
            " Monthly is counted at the early adopter price."}{" "}
          Monthly passes Pay per order at {count(breakEvenOrders("monthly"))}{" "}
          card orders a month
          {OFFER_ANNUAL &&
            `, and Annual at ${count(breakEvenOrders("annual"))}`}
          .
        </p>
      </Switcher>
    </section>
  );
}
