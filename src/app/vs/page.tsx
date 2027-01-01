import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCall } from "@/components/closing-call";
import { Header } from "@/components/header";
import { COMPARISONS, comparisonPath } from "@/content/comparisons";
import { pageMetadata } from "@/content/pages";
import { DEMO_HREF, SITE_NAME } from "@/content/site";

export const metadata: Metadata = pageMetadata("compare");

export default function ComparePage() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="wrap pt-[clamp(28px,5vw,64px)] pb-[clamp(44px,6.4vw,88px)]">
          <h1 className="d h1">Compare {SITE_NAME}</h1>
          <p className="lead mt-4 mb-8 max-w-[38em]">
            Prices from each company’s own pages, with the day we read them, and
            what each one does better than we do.
          </p>
          <ul className="grid list-none p-0">
            {Object.values(COMPARISONS).map((comparison) => (
              <li
                key={comparison.slug}
                className="border-t border-line py-[clamp(20px,2.4vw,30px)] last:border-b"
              >
                <h2 className="d text-[clamp(22px,2.2vw,28px)]">
                  <Link
                    href={comparisonPath(comparison)}
                    className="no-underline hover:underline"
                  >
                    {comparison.name}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[48em] text-ink2">
                  {comparison.short}
                </p>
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
