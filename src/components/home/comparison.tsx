import type { ReactNode } from "react";
import { LiveResult } from "@/components/live-result";
import { Panel, Pick, Switcher } from "@/components/switcher";
import { SITE_NAME } from "@/content/site";
import {
  ADS_PERCENTS,
  COMMISSION_PERCENTS,
  DEFAULT_ADS_PERCENT,
  DEFAULT_COMMISSION_PERCENT,
  dishpatchAdvantageCents,
  dishpatchKeepsCents,
  marketplaceKeepsCents,
  minus,
  ORDER_FEE_CENTS,
  percent,
  price,
  processingFeeCents,
  SAMPLE_ORDER_CENTS,
  shareCents,
  usd,
} from "@/lib/pricing";

type Row = { label: string; value: string; total?: boolean };

function Receipt({
  title,
  rows,
  note,
}: {
  title: string;
  rows: Row[];
  note: ReactNode;
}) {
  return (
    <>
      <h3 className="pb-[10px] text-[17px] font-bold">{title}</h3>
      <dl className="m-0">
        {rows.map(({ label, value, total }) => (
          <div
            key={label}
            className={`flex justify-between gap-4 border-t py-[9px] ${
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
      <p className="mt-2 text-[14px] text-mut">{note}</p>
    </>
  );
}

const ORDER = SAMPLE_ORDER_CENTS;

/** Every pair of choices, with the sums worked out from the shared prices. */
export const COMBINATIONS = COMMISSION_PERCENTS.flatMap((commission, a) =>
  ADS_PERCENTS.map((ads, b) => ({
    a,
    b,
    commission,
    ads,
    keeps: marketplaceKeepsCents(ORDER, commission, ads),
    more: dishpatchAdvantageCents(ORDER, commission, ads),
  })),
);

const adsLabel = (ads: number) => (ads === 0 ? "None" : percent(ads));

/** What a screen reader hears when a choice changes. */
export const announcement = (combination: (typeof COMBINATIONS)[number]) =>
  `At ${percent(combination.commission)} commission and ${
    combination.ads === 0 ? "no" : percent(combination.ads)
  } ads and promotions, a marketplace app leaves you ${usd(combination.keeps)}. Your ${SITE_NAME} site leaves you ${usd(dishpatchKeepsCents(ORDER))}, which is ${usd(combination.more)} more.`;

/**
 * What one order leaves the owner: their own site beside a marketplace app.
 * No marketplace is named. The receipt follows the board and takes card
 * processing off the Dishpatch side; see the note for Manish in DWEB-13.
 */
export function Comparison() {
  const lowest = Math.min(...COMMISSION_PERCENTS);
  const highest = Math.max(...COMMISSION_PERCENTS);
  return (
    <section id="cost" className="band">
      <Switcher className="wrap sec flex flex-wrap items-start gap-[clamp(24px,5.6vw,80px)]">
        <div className="min-w-0 flex-[1_1_340px]">
          <h2 className="d h2">What a {price(ORDER)} order leaves you</h2>
          <p className="lead mt-3 max-w-[30em]">
            A marketplace app takes a commission on each order, commonly between{" "}
            {percent(lowest)} and {percent(highest)}. Ads, sponsored listings
            and promotions are charged on top. Set what you pay and compare.
          </p>
          <div className="mt-5 grid gap-4">
            <Pick
              name="commission"
              legend="Commission you pay a marketplace"
              options={COMMISSION_PERCENTS.map(percent)}
              defaultIndex={COMMISSION_PERCENTS.indexOf(
                DEFAULT_COMMISSION_PERCENT,
              )}
            />
            <Pick
              name="ads"
              legend="If you spend this on its ads and promotions"
              options={ADS_PERCENTS.map(adsLabel)}
              defaultIndex={ADS_PERCENTS.indexOf(DEFAULT_ADS_PERCENT)}
              group="b"
            />
          </div>
          {COMBINATIONS.map(({ a, b, more }) => (
            <Panel key={`${a}-${b}`} a={a} b={b}>
              <p className="mt-5 max-w-[30em]">
                That is <b>{usd(more)} more</b> from every {price(ORDER)} card
                order, on any {SITE_NAME} plan.
              </p>
            </Panel>
          ))}
          <LiveResult
            messages={Object.fromEntries(
              COMBINATIONS.map((combination) => [
                `${combination.a}-${combination.b}`,
                announcement(combination),
              ]),
            )}
          />
          <p className="mt-[14px] max-w-[32em] text-[15px] text-mut">
            Tax and tip are left out to keep the sums short. A marketplace also
            brings new guests and drivers; {SITE_NAME} is for the guests who
            already know your name.
          </p>
        </div>
        <div className="grid min-w-0 flex-[1.3_1_420px] grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-[clamp(16px,2.4vw,28px)] text-[16px]">
          <div>
            <Receipt
              title={`On your ${SITE_NAME} site`}
              rows={[
                { label: "Food", value: usd(ORDER) },
                { label: "Commission", value: usd(0) },
                { label: "Ads and promotions", value: usd(0) },
                {
                  label: "Card processing",
                  value: minus(processingFeeCents(ORDER)),
                },
                {
                  label: "You keep",
                  value: usd(dishpatchKeepsCents(ORDER)),
                  total: true,
                },
              ]}
              note={`On Pay per order the guest also pays a ${usd(ORDER_FEE_CENTS)} service fee at checkout.`}
            />
          </div>
          {COMBINATIONS.map(({ a, b, commission, ads, keeps }) => (
            <Panel key={`${a}-${b}`} a={a} b={b}>
              <Receipt
                title="On a marketplace app"
                rows={[
                  { label: "Food", value: usd(ORDER) },
                  {
                    label: `Commission, ${percent(commission)}`,
                    value: minus(shareCents(ORDER, commission)),
                  },
                  {
                    label:
                      ads === 0
                        ? "Ads and promotions"
                        : `Ads and promotions, ${percent(ads)}`,
                    value: minus(shareCents(ORDER, ads)),
                  },
                  { label: "Card processing", value: "in the commission" },
                  { label: "You keep", value: usd(keeps), total: true },
                ]}
                note="Some apps also charge for a tablet, for joining, or a higher rate on orders that came through an ad."
              />
            </Panel>
          ))}
        </div>
      </Switcher>
    </section>
  );
}
