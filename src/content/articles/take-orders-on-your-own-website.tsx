import Link from "next/link";
import { PROCESSING_LABEL } from "@/lib/pricing";

export function TakeOrdersOnYourOwnWebsite() {
  return (
    <>
      <p>
        Switching on online ordering is the easy part. Making it work on a busy
        Friday takes a few decisions first. Here they are in the order that
        saves the most trouble.
      </p>

      <h2>Decide these before you switch it on</h2>
      <ol>
        <li>
          <strong>Which dishes.</strong> Leave out what does not travel. A
          shorter menu that arrives hot beats a full one that does not.
        </li>
        <li>
          <strong>Every choice a guest can make.</strong> Size, spice, sides,
          what can be left out, and what costs extra. Whatever you ask on the
          phone has to be a choice on the page, or your staff will be calling
          guests back.
        </li>
        <li>
          <strong>How long an order takes.</strong> Use your real time on a busy
          night. A guest who was told forty minutes and waits thirty is happy.
          The other way around is a bad review.
        </li>
        <li>
          <strong>When ordering stops.</strong> Your last online order should
          come in well before the kitchen closes. Decide who may pause orders
          when the kitchen is behind, and show them how.
        </li>
        <li>
          <strong>Where you deliver.</strong> Draw the area your driver can
          cover and come back from while the next order cooks. Set a fee and a
          smallest order for it. If you have no driver, start with pickup only.
        </li>
        <li>
          <strong>Who sees the order.</strong> One screen or one printer, in a
          place where someone always stands, with a sound you can hear over the
          fans. An order nobody has seen is the worst kind of late.
        </li>
        <li>
          <strong>How you get paid.</strong> Taking a card online has a cost on
          every order. Stripe, for example, publishes {PROCESSING_LABEL}. Ask
          whose account the money goes to first, and how long it stays there.
        </li>
      </ol>

      <h2>Place these five orders yourself</h2>
      <p>
        Do it on your own phone, with your own card, on a quiet afternoon. Then
        refund yourself, because that needs testing too.
      </p>
      <ul>
        <li>A pickup order for as soon as possible.</li>
        <li>A delivery to an address just inside your area.</li>
        <li>A delivery to an address just outside it, which should fail.</li>
        <li>The dish with the most options, with a note for the kitchen.</li>
        <li>An order placed a minute before online ordering closes.</li>
      </ul>
      <p>
        For each one, read the ticket as your cook would. If you have to explain
        it, fix the menu and not the cook.
      </p>

      <h2>Bring your guests to it</h2>
      <p>
        Nobody finds a new ordering page alone. The people to tell are the ones
        who already order from you.
      </p>
      <ul>
        <li>
          <strong>Your Google listing.</strong> In your Business Profile, open
          “Food ordering”, add a link to your own page, and set it as preferred
          for pickup, delivery or both. Delivery services that show up there on
          their own cannot be deleted, but you can hide them.
        </li>
        <li>
          <strong>The phone.</strong> Say it in the voicemail and while people
          hold: “You can also order on our website.”
        </li>
        <li>
          <strong>The counter and the receipt.</strong> A short address people
          can remember, and a code to scan.
        </li>
        <li>
          <strong>A reason to come back.</strong> Points, or a code for the next
          order, on every receipt.
        </li>
      </ul>

      <h2>What to ask anyone who sells you online ordering</h2>
      <ul>
        <li>What do I pay each month, on each order, and once at the start?</li>
        <li>What does my guest pay on top of the food?</li>
        <li>Is the web address in my name, and do I keep it if I leave?</li>
        <li>Whose account do card payments go to?</li>
        <li>Can I take my menu and my guest list with me?</li>
        <li>How long am I signed up for, and how do I stop?</li>
        <li>Do I have to change my point of sale?</li>
        <li>Who do I call on a Friday night?</li>
      </ul>
      <p>
        Put the same questions to us. The prices are on our{" "}
        <Link href="/pricing">pricing page</Link>, and the rest you can{" "}
        <Link href="/demo">ask on a call</Link>.
      </p>

      <h2>The first month</h2>
      <p>
        Look at three numbers each week: how many orders came in, how many were
        late, and how many went wrong. Fix one thing at a time. If online orders
        grow and the phone gets quieter, it is working. For the calls that still
        come, here is how to take{" "}
        <Link href="/blog/phone-orders-with-fewer-mistakes">
          phone orders with fewer mistakes
        </Link>
        .
      </p>
    </>
  );
}
