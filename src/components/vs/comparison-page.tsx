import Link from "next/link";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { Sources } from "@/components/sources";
import {
  COMPARISONS,
  type Comparison,
  type ComparisonId,
  comparisonPath,
} from "@/content/comparisons";
import { DEMO_HREF, SITE_NAME } from "@/content/site";
import { trailData } from "@/content/structured-data";
import { OWNER } from "@/lib/market";
import {
  count,
  DEFAULT_MONTH,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  price,
  shareCents,
} from "@/lib/pricing";

/** A month of orders on each plan, before card processing: what you pay, what guests pay. */
function OwnerMonth() {
  const { orders, orderCents } = DEFAULT_MONTH;
  const share = (rate: number) => orders * shareCents(orderCents, rate);
  const rows = [
    { plan: `${SITE_NAME}, Monthly`, you: PLAN_CENTS.monthly, guests: 0 },
    {
      plan: `${SITE_NAME}, Pay per order`,
      you: 0,
      guests: orders * ORDER_FEE_CENTS,
    },
    {
      plan: `${OWNER.name}, Flexible`,
      you: OWNER.flexCents + share(OWNER.flexPercent),
      guests: share(OWNER.guestPercent),
    },
    {
      plan: `${OWNER.name}, Flat Rate`,
      you: OWNER.flatCents,
      guests: share(OWNER.guestPercent),
    },
  ];
  return (
    <>
      <h2>A month, worked out</h2>
      <p>
        {count(orders)} card orders of {price(orderCents)}, which is{" "}
        {price(orders * orderCents)} of food.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">You pay</th>
            <th scope="col">Your guests pay</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ plan, you, guests }) => (
            <tr key={plan}>
              <th scope="row">{plan}</th>
              <td>{price(you)}</td>
              <td>{price(guests)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Card processing comes on top on every line, and so does our set-up fee
        on Pay per order, which is paid once.
      </p>
    </>
  );
}

/** Us beside one other company: the short answer, the facts, what it does better, when to choose which. */
export function ComparisonPage({ id }: { id: ComparisonId }) {
  const comparison: Comparison = COMPARISONS[id];
  const { name, title, short, rows, theyHave } = comparison;
  const others = Object.values(COMPARISONS).filter(
    ({ slug }) => slug !== comparison.slug,
  );
  return (
    <>
      <JsonLd
        data={trailData([
          { name: "Compare", path: "/vs" },
          { name, path: comparisonPath(comparison) },
        ])}
      />
      <Header />
      <main id="main">
        <div className="wrap pt-[clamp(28px,5vw,64px)] pb-[clamp(44px,6.4vw,88px)]">
          <p>
            <Link href="/vs" className="more">
              Compare
            </Link>
          </p>
          <h1 className="d h1 max-w-[18em]">{title}</h1>
          <p className="lead mt-4 max-w-[40em]">{short}</p>
          <div className="prose mt-8">
            <h2>Side by side</h2>
            <table className="vs">
              <thead>
                <tr>
                  <td />
                  <th scope="col">{SITE_NAME}</th>
                  <th scope="col">{name}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ what, us, them }) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td>{us}</td>
                    <td>{them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {id === "owner" && <OwnerMonth />}
            <h2>What {name} has that we do not</h2>
            <ul>
              {theyHave.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Which one to choose</h2>
            <p>{comparison.chooseThem}</p>
            <p>{comparison.chooseUs}</p>
          </div>
          <Sources ids={comparison.sources} />
          <p className="mt-4 max-w-[48em] text-[14px] text-mut">
            Prices change. Check the other company’s page before you decide.{" "}
            {name} is a trademark of its owner. We are not connected to it, and
            it has not reviewed this page.
          </p>
          <p className="mt-8 font-bold">Also compared</p>
          <ul className="mt-1 flex list-none flex-wrap gap-x-6 p-0">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={comparisonPath(other)} className="more">
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ClosingCall
          title="Put both side by side on a call"
          text="Bring a month of your own order numbers to a 20-minute call and we will work it out with you."
          demoHref={DEMO_HREF}
          secondary={{ label: "See pricing", href: "/pricing" }}
        />
      </main>
    </>
  );
}
