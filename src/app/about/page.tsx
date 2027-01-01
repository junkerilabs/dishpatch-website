import type { Metadata } from "next";
import { MoreLink } from "@/components/button";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/content/pages";
import { DEMO_HREF, SITE_NAME } from "@/content/site";
import { pageData } from "@/content/structured-data";

export const metadata: Metadata = pageMetadata("about");

// Who is behind the company, where it is and since when are for Manish to
// tell. Nothing here stands in for them.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageData("about", "About")} />
      <Header />
      <main id="main">
        <div className="wrap pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]">
          <h1 className="d h1">About {SITE_NAME}</h1>
          <p className="lead mt-4 max-w-[38em]">
            {SITE_NAME} builds an independent restaurant its own website with
            pickup and delivery ordering, a rewards program, and a live list of
            orders for the kitchen.
          </p>
          <div className="mt-[clamp(2.25rem,5vw,4rem)] grid gap-x-[clamp(2rem,5vw,4.5rem)] gap-y-10 md:grid-cols-2">
            <section aria-labelledby="who-for">
              <h2 id="who-for" className="d h2">
                Who it is for
              </h2>
              <p className="mt-4 text-ink2">
                Independent restaurants that take pickup orders, deliver with
                their own drivers, or do both. It works for one location or
                several.
              </p>
              <p className="mt-3 text-ink2">
                It suits you best when guests already know your name and you
                would like them to order from you directly.
              </p>
            </section>
            <section aria-labelledby="what-not">
              <h2 id="what-not" className="d h2">
                What it is not
              </h2>
              <p className="mt-4 text-ink2">
                It is not a marketplace. It does not list you beside other
                restaurants, and it has no drivers to send. A delivery app does
                both, and you can keep one beside your own site.
              </p>
              <p className="mt-3 text-ink2">
                It does not ask you to change your POS. Keep the one you already
                have: there is nothing to rip out or replace.
              </p>
            </section>
          </div>
          <section
            aria-labelledby="hold-to"
            className="mt-[clamp(2.5rem,5.6vw,4.5rem)]"
          >
            <h2 id="hold-to" className="d h2">
              What we hold to
            </h2>
            <dl className="spec mt-5 max-w-[56em]">
              <dt>Your sales</dt>
              <dd>No plan takes a commission on your food.</dd>
              <dt>Your money</dt>
              <dd>
                Guests pay you directly. Card payments go to your own Stripe
                account.
              </dd>
              <dt>Your name</dt>
              <dd>
                The site is on your own domain name, with your menu, your photos
                and your brand color.
              </dd>
              <dt>Plain prices</dt>
              <dd>
                Every price is on the pricing page: the plans, the set-up, what
                your guests pay, and what Monthly costs once the early adopter
                offer ends.
              </dd>
            </dl>
            <p className="mt-3">
              <MoreLink href="/pricing">See the prices</MoreLink>
            </p>
          </section>
          <section
            aria-labelledby="how-start"
            className="mt-[clamp(2.25rem,5vw,4rem)]"
          >
            <h2 id="how-start" className="d h2">
              How it starts
            </h2>
            <p className="mt-4 max-w-[40em] text-ink2">
              You reach out, we open your account and build your site. You see
              it before it goes live. After that you run it yourself, and we
              make the design changes you ask for.
            </p>
            <p className="mt-3">
              <MoreLink href="/contact">Write to us</MoreLink>
            </p>
          </section>
        </div>
        <ClosingCall
          title="See it running before you decide"
          text="A 20-minute call with someone who knows the product. We walk through a restaurant’s site, live orders and the admin, and answer what you ask."
          demoHref={DEMO_HREF}
          secondary={{ label: "See pricing", href: "/pricing" }}
        />
      </main>
    </>
  );
}
