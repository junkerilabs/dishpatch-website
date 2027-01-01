import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, MailLink } from "@/components/legal-page";
import { pageMetadata } from "@/content/pages";
import { CONTACT_EMAIL, SITE_NAME } from "@/content/site";
import {
  LATER_MONTHLY_CENTS,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PROCESSING_LABEL,
  price,
  SETUP_CENTS,
  usd,
} from "@/lib/pricing";

export const metadata: Metadata = pageMetadata("partnerTerms");

// The prices come from src/lib/pricing.ts, as on every other page. What is
// promised here must match the pricing page and its questions.
export default function PartnerTermsPage() {
  return (
    <LegalPage
      id="partnerTerms"
      title="Partner Terms and Conditions"
      lead={`The terms for restaurants that use ${SITE_NAME} for their website and online orders.`}
    >
      <p>
        “We” and “us” here mean {SITE_NAME}. “You” means the restaurant that
        signs up, and the person who signs up must be allowed to act for it.
      </p>

      <h2>How the agreement starts</h2>
      <p>
        You book a call, and we open your account and build your website. You
        see the website before it goes live. The agreement starts when you
        accept these terms and your plan. If you and we have agreed something
        different in writing, that counts instead.
      </p>

      <h2>What we provide</h2>
      <ul>
        <li>
          A website for your restaurant, designed and built by us, on your own
          domain name.
        </li>
        <li>
          Online ordering for pickup and for delivery by your own drivers.
        </li>
        <li>A rewards program and promo codes.</li>
        <li>
          An admin where you see your orders and change your menu, your hours,
          your delivery zones and your website.
        </li>
      </ul>
      <p>
        We are not a marketplace, a delivery company or the seller of your food.
        We do not send drivers, and we do not replace your point of sale.
      </p>

      <h2>Plans and fees</h2>
      <ul>
        <li>
          <strong>Pay per order:</strong> no monthly fee. Your guest pays a{" "}
          {usd(ORDER_FEE_CENTS)} service fee on each card order, and that fee
          goes to us. You pay a set-up fee of {price(SETUP_CENTS.payPerOrder)}{" "}
          once.
        </li>
        <li>
          <strong>Monthly:</strong> {price(PLAN_CENTS.monthly)} a month
          {LATER_MONTHLY_CENTS === null ? (
            "."
          ) : (
            <>
              {" "}
              for early adopters, who keep that price for as long as they stay.{" "}
              {price(LATER_MONTHLY_CENTS)} a month for restaurants that sign up
              after the early adopter offer ends.
            </>
          )}{" "}
          There is no order fee and no set-up fee.
        </li>
      </ul>
      <p>
        Each plan is for one location, and each location is on its own plan. No
        plan takes a commission on your food. You can switch between plans at
        any time.
      </p>

      <h2>Card payments</h2>
      <p>
        Card payments are taken through your own Stripe account, and Stripe pays
        them out to your bank. You need an agreement with Stripe for that, and
        Stripe’s own terms apply to it. Stripe charges its card processing fee,{" "}
        {PROCESSING_LABEL} on each card payment, to you. Additional card
        processing fees may apply.
      </p>
      <p>
        Refunds and disputed payments are between you and your guest, and they
        are settled from your Stripe account.
      </p>

      <h2>What you are responsible for</h2>
      <ul>
        <li>
          <strong>Your menu:</strong> that dishes, prices, photos, opening hours
          and delivery zones are right and up to date.
        </li>
        <li>
          <strong>Your food:</strong> making it, its safety, and correct
          information about ingredients and allergens.
        </li>
        <li>
          <strong>Your orders:</strong> preparing and handing over or delivering
          each order, and answering your guests about it.
        </li>
        <li>
          <strong>Your taxes:</strong> setting the right tax rates, and
          collecting, reporting and paying the taxes on your sales.
        </li>
        <li>
          <strong>Your licenses:</strong> the permits your restaurant needs, and
          following the laws that apply to it, such as those for alcohol.
        </li>
        <li>
          <strong>Your sign-ins:</strong> keeping passwords private, and
          deciding which of your staff can use the admin.
        </li>
        <li>
          <strong>Your content:</strong> having the right to use the photos,
          texts and logos you give us or upload.
        </li>
      </ul>

      <h2>What belongs to whom</h2>
      <p>
        Your restaurant’s name, logo, menu, photos and domain name stay yours.
        You let us use them to build and run your website. The software, the
        admin and the designs we build with stay ours, and you may use them
        while the agreement lasts.
      </p>

      <h2>Your guests’ details</h2>
      <p>
        When a guest orders, signs in or joins your rewards, we handle their
        details for you: their name, how to reach them, their address for a
        delivery, and their orders. We use them to run your website and your
        orders, and we do not sell them. Card numbers go to Stripe, not to us.
      </p>
      <p>
        You use your guests’ details only in ways the law allows, and you tell
        them how. If you find that someone saw details they should not have
        seen, tell us at once, and we do the same for you.
      </p>

      <h2>Keeping the service running</h2>
      <p>
        We work to keep the service online and safe, but we cannot promise that
        it never stops or has no mistakes. It also depends on others, such as
        Stripe, your internet connection and your printer. We may change parts
        of the service as we improve it.
      </p>

      <h2>Ending the agreement</h2>
      <p>
        You can stop whenever you like: write to{" "}
        <MailLink email={CONTACT_EMAIL} />. We can end the agreement, or pause
        your website, if you do not pay what you owe, if you break these terms
        or the law, or if your use puts guests, other restaurants or the service
        at risk. We tell you by email why.
      </p>
      <p>
        When the agreement ends, online ordering is switched off. Orders your
        guests have already paid for are still yours to fulfil or refund. Ask us
        for a copy of your menu and your order history before you leave if you
        need one.
      </p>

      <h2>Responsibility</h2>
      <p>
        You are responsible for claims about your food, your orders, your
        content and your taxes. As far as the law allows, neither you nor we are
        liable to the other for indirect losses, such as lost profit. Nothing
        here limits a responsibility that the law does not allow to be limited.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        When we change these terms, the new version goes on this page with a new
        date at the top, and we tell you by email before it applies to you. If
        you do not agree, you can stop.
      </p>

      <h2>The law that applies, and questions</h2>
      <p>
        The laws of Pennsylvania, United States, apply to these terms. Questions
        go to <MailLink email={CONTACT_EMAIL} />. How we handle details on our
        own website is in the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
