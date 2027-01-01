import type { Metadata } from "next";
import { BookDemo } from "@/components/demo/book-demo";
import { EmailToBook } from "@/components/demo/email-to-book";
import { Header } from "@/components/header";
import { CaptionedShot } from "@/components/shot";
import { pageMetadata } from "@/content/pages";
import { BOOKINGS_OPEN, CALL_MINUTES } from "@/lib/booking";

export const metadata: Metadata = pageMetadata("demo");

export default function DemoPage() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="wrap flex flex-wrap items-start gap-[clamp(1.75rem,5.6vw,5rem)] pt-[clamp(1.75rem,5vw,4rem)] pb-[clamp(2.75rem,6.4vw,5.5rem)]"
      >
        <div className="min-w-0 flex-[1_1_22.5rem]">
          <h1 className="d h1">Book a demo</h1>
          <p className="lead mt-4 max-w-[30em]">
            A {CALL_MINUTES}-minute video call with someone who knows the
            product. It is also how you get an account: we set it up with you.
          </p>
          <dl className="spec mt-6">
            <dt>We show you</dt>
            <dd>
              A restaurant’s site, an order from checkout to the kitchen ticket,
              and the admin.
            </dd>
            <dt>You bring</dt>
            <dd>
              Your menu, and your questions about delivery, payouts or your
              current set-up.
            </dd>
            <dt>Afterwards</dt>
            <dd>
              If you want to go ahead, we open your account, build your site and
              set it up with you.
            </dd>
          </dl>
          <CaptionedShot
            className="mt-7"
            file="admin-dashboard.webp"
            alt="The admin’s Today screen: sales, orders, the average order, sales by hour and the day’s best sellers."
            width={1280}
            height={800}
            sizes="(min-width: 1600px) 33vw, (min-width: 1280px) 500px, (min-width: 981px) 42vw, 90vw"
            caption="The admin’s Today screen, shown on the call"
            first
          />
        </div>
        {BOOKINGS_OPEN ? <BookDemo /> : <EmailToBook />}
      </main>
    </>
  );
}
