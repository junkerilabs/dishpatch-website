import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { EmailToBook } from "@/components/demo/email-to-book";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { CaptionedShot } from "@/components/shot";
import { pageMetadata } from "@/content/pages";
import { pageData } from "@/content/structured-data";
import { CALL_MINUTES } from "@/lib/booking";

// The form brings its own libraries. Nobody downloads them while it is switched
// off, and every page that links here would otherwise fetch them ahead. The
// condition is BOOKINGS_OPEN's own, written out: the build leaves the form out
// only when it can see the answer here.
const BookDemo =
  process.env.NODE_ENV === "development"
    ? dynamic(() =>
        import("@/components/demo/book-demo").then((form) => form.BookDemo),
      )
    : null;

export const metadata: Metadata = pageMetadata("demo");

export default function DemoPage() {
  return (
    <>
      <JsonLd data={pageData("demo", "Book a demo")} />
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
        {BookDemo ? <BookDemo /> : <EmailToBook />}
      </main>
    </>
  );
}
