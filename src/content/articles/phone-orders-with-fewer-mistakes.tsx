import Link from "next/link";

const ALLERGENS = [
  "milk",
  "eggs",
  "fish",
  "crustacean shellfish",
  "tree nuts",
  "peanuts",
  "wheat",
  "soybeans",
  "sesame",
];

export function PhoneOrdersWithFewerMistakes() {
  return (
    <>
      <p>
        A wrong phone order is paid for twice: once for the food that comes
        back, and once for the food that goes out. They tend to go wrong in the
        same few places, and a fixed order of questions closes those.
      </p>

      <h2>Ask in the same order every time</h2>
      <p>
        The order matters more than the words. When everyone asks the same way,
        nobody has to remember what was skipped.
      </p>
      <ol>
        <li>
          <strong>Pickup or delivery?</strong> It decides everything after it,
          and whether you can take the order at all.
        </li>
        <li>
          <strong>Name and phone number.</strong> Ask now, not at the end. If
          the line drops, you can call back. Repeat the number in pairs.
        </li>
        <li>
          <strong>The address, for delivery.</strong> With the apartment, the
          floor and the cross street. Check that you deliver there before you
          write down any food.
        </li>
        <li>
          <strong>One dish at a time.</strong> How many, which one, what size,
          then each choice that dish has. Finish it before you start the next.
        </li>
        <li>
          <strong>“Any allergies I should tell the kitchen about?”</strong> Ask
          everyone. Do not wait for the guest to bring it up.
        </li>
        <li>
          <strong>Read it all back.</strong> This is the step that is easy to
          skip in a rush, and the one that catches what went wrong before it.
        </li>
        <li>
          <strong>The total, the time and how they will pay.</strong> Say a time
          on the clock. “Ready at ten past seven” is clearer than “about half an
          hour”.
        </li>
      </ol>

      <h2>Read it back properly</h2>
      <p>
        “So that’s two pizzas and a salad?” gets a yes from anybody. Say what
        could be wrong:
      </p>
      <blockquote>
        <p>
          “Two large pizzas. One plain, one half mushroom and half pepperoni, no
          onions on either. One Greek salad, dressing on the side. Pickup at ten
          past seven for Dana. Is that right?”
        </p>
      </blockquote>
      <p>
        Listen for a pause. A guest who hesitates has heard something that is
        not what they wanted.
      </p>

      <h2>An order sheet to copy</h2>
      <p>
        If your till is not beside the phone, print this on a pad. An empty box
        shows at a glance what nobody asked.
      </p>
      <ul>
        <li>Pickup or delivery, and the time promised</li>
        <li>Name, and phone number</li>
        <li>Address, apartment, cross street</li>
        <li>How many, dish, size, changes: one dish on each line</li>
        <li>Allergies: yes or no, and which</li>
        <li>Total, and cash or card</li>
        <li>Read back: a box to tick</li>
        <li>Who took the order</li>
      </ul>
      <p>
        Write changes as what to do, not as a question. “No onion” is an
        instruction. “Onion?” is a guess for the cook. Keep to one short form
        for each change, and put the list on the wall.
      </p>

      <h2>Allergies</h2>
      <p>
        Write the allergy on the ticket in full, and tell the kitchen out loud
        as well. In the United States, nine foods count as major allergens:{" "}
        {ALLERGENS.slice(0, -1).join(", ")} and {ALLERGENS.at(-1)}. Whoever
        answers the phone should know which of your dishes have them, or know
        whom to ask. “Let me check” is a good answer. “I think it’s fine” is
        not.
      </p>

      <h2>Card numbers</h2>
      <p>
        The safest card number is one nobody wrote down. If you take cards by
        phone, type the number straight into the card machine or the till while
        the guest reads it. The card companies’ rules do not allow anyone to
        keep the security code once the payment has gone through, and that
        includes a slip of paper by the phone. Paying at pickup avoids the
        question.
      </p>

      <h2>The Friday rush</h2>
      <ul>
        <li>
          <strong>Give the phone to one person.</strong> Somebody who is also
          running food has no time to read it back.
        </li>
        <li>
          <strong>Move the phone.</strong> Away from the fans, the grinder and
          the speaker. You cannot get right what you cannot hear.
        </li>
        <li>
          <strong>Ask to hold before you ask anything else.</strong> A minute at
          the start is easier to take than one in the middle of an order.
        </li>
        <li>
          <strong>Keep the wrong ones.</strong> Write down every mistake for two
          weeks. You will see the same dish or the same question come back.
        </li>
      </ul>

      <h2>Let the simple orders go elsewhere</h2>
      <p>
        Guests who know what they want do not need to talk to anyone. When they
        order on a page, they pick the size and the sides themselves, and the
        ticket says what they chose. That leaves the phone for the calls that
        need a person. Here is{" "}
        <Link href="/blog/take-orders-on-your-own-website">
          how to take orders on your own website
        </Link>
        .
      </p>
    </>
  );
}
