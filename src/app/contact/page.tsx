import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { pageMetadata } from "@/content/pages";
import { CONTACT_EMAIL } from "@/content/site";

export const metadata: Metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="wrap pt-[clamp(28px,5vw,64px)] pb-[clamp(44px,6.4vw,88px)]"
      >
        <h1 className="d h1">Contact us</h1>
        <p className="lead mt-4 max-w-[34em]">
          One address for everything, before you start and after.
        </p>
        <p className="mt-6">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="d text-[clamp(24px,3.4vw,40px)] underline decoration-acc decoration-[3px] underline-offset-[8px]"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <h2 className="d h2 mt-[clamp(40px,5vw,64px)]">What to write about</h2>
        <dl className="spec mt-5 max-w-[52em]">
          <dt>A demo</dt>
          <dd>
            A 20-minute video call with someone who knows the product.{" "}
            <Link href="/demo" className="font-bold underline">
              Book a demo
            </Link>{" "}
            opens an email with our questions in it.
          </dd>
          <dt>Prices</dt>
          <dd>
            Which plan fits the number of orders you take, or what several
            locations cost. The prices themselves are on the{" "}
            <Link href="/pricing" className="font-bold underline">
              pricing page
            </Link>
            .
          </dd>
          <dt>Starting</dt>
          <dd>
            What we need for your site: your menu, your photos and your domain
            name.
          </dd>
          <dt>Your site</dt>
          <dd>
            Something on your site or in your admin that is not right. Tell us
            the restaurant’s name, and add a picture of the screen if you can.
          </dd>
        </dl>
        <h2 className="mt-8 text-[20px] font-bold">
          Did you order from a restaurant?
        </h2>
        <p className="mt-2 max-w-[40em] text-ink2">
          Please call the restaurant itself. It has your order, and it took your
          payment.
        </p>
      </main>
    </>
  );
}
