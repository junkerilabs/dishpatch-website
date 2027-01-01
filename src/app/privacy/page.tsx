import type { Metadata } from "next";
import { LegalPage, MailLink } from "@/components/legal-page";
import { pageMetadata } from "@/content/pages";
import { CONTACT_EMAIL, SITE_NAME } from "@/content/site";
import { SOURCES } from "@/content/sources";

export const metadata: Metadata = pageMetadata("privacy");

// It says what this site does today. Before a pixel, an analytics tool, a
// booking calendar or a form goes in, change this page first: see
// docs/legal-pages.md.
export default function PrivacyPage() {
  return (
    <LegalPage
      id="privacy"
      title="Privacy Policy"
      lead={`What ${SITE_NAME} learns about you on this website, what we use it for, and what you can ask us to do.`}
    >
      <p>
        “We” and “us” here mean {SITE_NAME}. This policy is about heyord.com,
        our website for restaurant owners. You can write to us about it at{" "}
        <MailLink email={CONTACT_EMAIL} />.
      </p>

      <h2>When you read this website</h2>
      <p>
        Cloudflare runs the servers that this website comes from. To send you a
        page and keep attacks out, it handles your IP address, your browser’s
        type, the page you asked for and the time.
      </p>
      <p>
        We use Cloudflare Web Analytics to see how many visits the pages get and
        how fast they load. It uses no cookies, and it does not follow you from
        one website to another.
      </p>

      <h2>Cookies</h2>
      <p>
        We set no cookies of our own, and nothing on this website needs you to
        accept any. Cloudflare may set a security cookie when it checks that a
        visitor is a person and not a bot:
      </p>
      <ul>
        <li>
          <strong>__cf_bm</strong> helps it tell people from bots. It ends after
          30 minutes without activity.
        </li>
        <li>
          <strong>cf_clearance</strong> remembers that a browser passed the
          check, so that it is not asked again.
        </li>
      </ul>

      <h2 id="advertising">Advertising</h2>
      <p>
        We may use Google remarketing pixels or cookies on this website to reach
        people who have visited it. Google and other companies may then use
        cookies or device identifiers to show our ads on other websites, based
        on a visit here. None of these is set on this website today.
      </p>
      <p>
        You can turn off personalized ads from Google at any time in{" "}
        <a href={SOURCES.googleAds.href}>Google’s ad settings</a>.
      </p>

      <h2>When you book a demo or write to us</h2>
      <p>
        The button on the Book a demo page opens an email in your own mail app.
        Nothing reaches us until you send it. It asks for your name, your
        restaurant’s name, your email address, a mobile number if you want to
        give one, how you take online orders today, and the times that suit you.
        If you came from one of our plans, it names that plan too.
      </p>
      <p>
        We use what you send to answer you, to arrange the call and to set up
        your account if you go ahead. Our mail is kept by Apple’s iCloud Mail.
      </p>

      <h2>Who else sees it</h2>
      <p>
        Cloudflare and Apple, for the jobs described above. We do not sell what
        you send us. We share it with others only when you ask us to, or when
        the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your emails for as long as we need them to answer you and to
        work with you. You can ask us to delete them sooner.
      </p>

      <h2>What you can ask us</h2>
      <p>
        You can ask what we hold about you, and ask us to correct it or delete
        it. Write to <MailLink email={CONTACT_EMAIL} /> from the address you
        used with us. The law where you live may give you more rights than
        these, and this policy does not take any of them away.
      </p>

      <h2>If you ordered from a restaurant</h2>
      <p>
        When you order on the website of a restaurant that uses {SITE_NAME}, the
        restaurant gets your order and decides how your details are used. We
        handle them for the restaurant, to run its website and its orders. Ask
        the restaurant first about your order or your details.
      </p>

      <h2>Children</h2>
      <p>
        This website is for restaurant owners. It is not meant for children
        under 13, and we do not knowingly collect their details.
      </p>

      <h2>Changes</h2>
      <p>
        When we change this policy, the new version goes on this page with a new
        date at the top.
      </p>
    </LegalPage>
  );
}
