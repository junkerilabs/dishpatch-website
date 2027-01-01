import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, MailLink } from "@/components/legal-page";
import { pageMetadata } from "@/content/pages";
import { CONTACT_EMAIL, SITE_NAME } from "@/content/site";

export const metadata: Metadata = pageMetadata("terms");

export default function TermsPage() {
  return (
    <LegalPage
      id="terms"
      title="Terms and Conditions"
      lead="The terms for using this website. Restaurants that sign up have terms of their own."
    >
      <p>
        “We” and “us” here mean {SITE_NAME}. These terms cover heyord.com. By
        using this website you accept them. If you do not, please do not use it.
      </p>
      <p>
        If your restaurant signs up with us, the{" "}
        <Link href="/partner-terms">Partner Terms and Conditions</Link> cover
        the service.
      </p>

      <h2>What this website is for</h2>
      <p>
        It describes {SITE_NAME} and its prices for restaurant owners. You
        cannot order food here. To order, or to ask about an order, go to the
        restaurant itself.
      </p>

      <h2>Prices and examples</h2>
      <p>
        Prices are in US dollars, for one location, and can change. The price
        that counts for you is the one you and we agree when you sign up.
      </p>
      <p>
        The calculators and comparisons are examples. They use the numbers you
        type in and prices that other companies published on the date shown.
        Your own costs can be different. We do not promise that you will save or
        earn a certain amount.
      </p>

      <h2>Booking a demo</h2>
      <p>
        A demo is free, and booking one does not commit you to buy anything.
      </p>

      <h2>Articles</h2>
      <p>
        The articles are general information for restaurant owners. They are not
        legal, tax or financial advice.
      </p>

      <h2>What belongs to whom</h2>
      <p>
        The {SITE_NAME} name, logo, text and product pictures are ours. Please
        ask before you copy them. Other companies’ names and trademarks belong
        to those companies, and naming them here does not mean that they work
        with us or recommend us.
      </p>
      <p>
        The kitchen photo on the home page is a stock photo, and the restaurants
        in our pictures are samples, not customers.
      </p>

      <h2>Using the website fairly</h2>
      <p>
        Do not try to break into this website, overload it, or use it for
        anything unlawful.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Some pages link to other companies’ websites. We do not run them and are
        not responsible for what they say.
      </p>

      <h2>Our responsibility</h2>
      <p>
        We work to keep this website right and online, but we offer it as it is,
        without a guarantee that it has no mistakes or is always available. As
        far as the law allows, we are not liable for a loss that comes from
        using this website or relying on it.
      </p>

      <h2>The law that applies</h2>
      <p>The laws of Pennsylvania, United States, apply to these terms.</p>

      <h2>Changes and questions</h2>
      <p>
        When we change these terms, the new version goes on this page with a new
        date at the top. Questions go to <MailLink email={CONTACT_EMAIL} />. How
        we handle your details is in the{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
