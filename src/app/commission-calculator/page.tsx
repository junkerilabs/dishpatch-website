import type { Metadata } from "next";
import { MoreLink } from "@/components/button";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { Calculator } from "@/components/home/calculator";
import { JsonLd } from "@/components/json-ld";
import { PhoneBarArea } from "@/components/phone-bar";
import { Sources } from "@/components/sources";
import { ARTICLES, articlePath } from "@/content/articles";
import { pageMetadata } from "@/content/pages";
import { DEMO_HREF, PRICING_HREF, SITE_NAME } from "@/content/site";
import { pageData } from "@/content/structured-data";
import {
  DEFAULT_COMMISSION_PERCENT,
  DEFAULT_MONTH,
  PROCESSING_LABEL,
  percent,
  price,
  processingFeeCents,
  shareCents,
  usd,
} from "@/lib/pricing";

export const metadata: Metadata = pageMetadata("calculator");

const ORDER = DEFAULT_MONTH.orderCents;

export default function CalculatorPage() {
  return (
    <>
      <JsonLd
        data={pageData("calculator", "Delivery app commission calculator")}
      />
      <Header />
      <main id="main">
        <div className="wrap pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.25rem,5vw,4rem)]">
          <h1 className="d h1 max-w-[16em]">
            Delivery app commission calculator
          </h1>
          <p className="lead mt-4 max-w-[38em]">
            Type in your orders and see what a month costs on a delivery app, on
            a typical ordering website and on {SITE_NAME}.
          </p>
        </div>
        <PhoneBarArea pricingHref={PRICING_HREF}>
          <div className="band">
            <div className="wrap sec">
              <Calculator />
            </div>
          </div>
          <div className="wrap sec">
            <h2 className="d h2">How the sums work</h2>
            <div className="prose mt-5">
              <ul>
                <li>
                  <strong>The app’s share</strong> is your orders, times the
                  average order, times the commission. At{" "}
                  {percent(DEFAULT_COMMISSION_PERCENT)}, a {price(ORDER)} order
                  costs you {usd(shareCents(ORDER, DEFAULT_COMMISSION_PERCENT))}
                  .
                </li>
                <li>
                  <strong>Card processing</strong> is {PROCESSING_LABEL} on each
                  order, Stripe’s published rate. On a {price(ORDER)} order that
                  is {usd(processingFeeCents(ORDER))}. A marketplace is shown
                  with it inside the commission, as DoorDash counts it.
                </li>
                <li>
                  <strong>Ads</strong> are counted as a share of sales, because
                  that is how you can read them off a statement.
                </li>
                <li>
                  <strong>Set-up</strong> is paid once, so it has its own line
                  and is never in the month.
                </li>
              </ul>
              <p>
                Not sure which commission is yours? Divide what the app kept
                last month by your food sales there.
              </p>
            </div>
            <p className="mt-3">
              <MoreLink href={articlePath(ARTICLES.commission)}>
                What each app charges, and how to find your real rate
              </MoreLink>
            </p>
            <Sources ids={["doordash", "uberEats", "stripe"]} />
          </div>
        </PhoneBarArea>
        <ClosingCall
          title="Want us to check your numbers?"
          text="Bring a month of your own order numbers to a 20-minute call and we will work it out with you."
          demoHref={DEMO_HREF}
          secondary={{ label: "See pricing", href: "/pricing" }}
        />
      </main>
    </>
  );
}
