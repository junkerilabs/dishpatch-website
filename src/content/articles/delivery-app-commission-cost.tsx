import Link from "next/link";
import {
  DOORDASH,
  GRUBHUB,
  GRUBHUB_DELIVERY_FROM_PERCENT,
  UBER_EATS,
} from "@/lib/market";
import {
  COMMISSION_PERCENTS,
  count,
  DEFAULT_MONTH,
  PROCESSING_LABEL,
  percent,
  price,
  processingFeeCents,
  shareCents,
  usd,
} from "@/lib/pricing";

const ORDER = DEFAULT_MONTH.orderCents;
const ORDERS = DEFAULT_MONTH.orders;
const TOP = COMMISSION_PERCENTS[COMMISSION_PERCENTS.length - 1];
const range = (rates: readonly number[]) =>
  `${percent(Math.min(...rates))} to ${percent(Math.max(...rates))}`;

// The owner's own month, as an example to copy.
const SALES = 800000;
const KEPT = 560000;

export function DeliveryAppCommissionCost() {
  return (
    <>
      <p>
        On a delivery order, the large apps publish rates of{" "}
        {range([
          ...DOORDASH.plans.map((plan) => plan.deliveryPercent),
          ...UBER_EATS.plans.map((plan) => plan.deliveryPercent),
        ])}{" "}
        of the food. That sounds like a slice of the sale. It is really a slice
        of what is left after food, packaging and wages, and that is why the
        same rate can be fine for one restaurant and too much for another.
      </p>

      <h2>What the three large apps publish</h2>
      <p>
        These are the rates on each app’s own price page for restaurants in the
        United States. Your agreement may say something else, so check it.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Plan</th>
            <th scope="col">Delivery order</th>
            <th scope="col">Pickup order</th>
          </tr>
        </thead>
        <tbody>
          {[DOORDASH, UBER_EATS].map((app) =>
            app.plans.map((plan) => (
              <tr key={`${app.name} ${plan.name}`}>
                <th scope="row">
                  {app.name} {plan.name}
                </th>
                <td>{percent(plan.deliveryPercent)}</td>
                <td>{percent(app.pickupPercent)}</td>
              </tr>
            )),
          )}
          {GRUBHUB.plans.map((plan) => (
            <tr key={plan.name}>
              <th scope="row">
                {GRUBHUB.name} {plan.name}
              </th>
              <td>from {percent(plan.deliveryPercent)}</td>
              <td>not listed</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Three things in the small print change the sum:</p>
      <ul>
        <li>
          <strong>Pickup.</strong> Both low pickup rates depend on your prices.
          DoorDash asks that they match the ones in your restaurant. Uber Eats
          charges {percent(UBER_EATS.pickupUnmatchedPercent)} when it has not
          confirmed that they do.
        </li>
        <li>
          <strong>Grubhub counts in parts.</strong> It charges{" "}
          {range(GRUBHUB.plans.map((plan) => plan.marketingPercent))} for
          marketing, and its drivers start at{" "}
          {percent(GRUBHUB_DELIVERY_FROM_PERCENT)} more. The table adds the two.
          Card processing comes on top.
        </li>
        <li>
          <strong>Opening offers end.</strong> DoorDash and Uber Eats both start
          some plans at no commission for the first days or weeks. Judge the
          plan on the rate that follows.
        </li>
      </ul>

      <h2>What that is on one order, and in a month</h2>
      <p>
        Take a {price(ORDER)} order, and a month of {count(ORDERS)} of them:{" "}
        {price(ORDER * ORDERS)} of food.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Commission</th>
            <th scope="col">One order</th>
            <th scope="col">The month</th>
          </tr>
        </thead>
        <tbody>
          {COMMISSION_PERCENTS.map((rate) => (
            <tr key={rate}>
              <th scope="row">{percent(rate)}</th>
              <td>{usd(shareCents(ORDER, rate))}</td>
              <td>{price(shareCents(ORDER, rate) * ORDERS)}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">None, on your own website</th>
            <td>{usd(processingFeeCents(ORDER))}</td>
            <td>{price(processingFeeCents(ORDER) * ORDERS)}</td>
          </tr>
        </tbody>
      </table>
      <p>
        The last row is not zero because a card still costs money to take. It
        uses {PROCESSING_LABEL}, Stripe’s published rate for an online card
        payment. An ordering website usually has a monthly price too, so add
        that before you compare. Our{" "}
        <Link href="/commission-calculator">commission calculator</Link> does it
        with your own numbers.
      </p>

      <h2>Find your own real rate</h2>
      <p>
        The rate in the plan is rarely the rate you pay. Ads, promotions,
        refunds and adjustments come off as well. One statement is enough to see
        it:
      </p>
      <ol>
        <li>Open last month’s statement from the app.</li>
        <li>Write down the food sales, before tax and tips.</li>
        <li>
          Write down what reached your bank for those orders, with tax and tips
          left out again.
        </li>
        <li>Take the second from the first, and divide by the food sales.</li>
      </ol>
      <p>
        An example: {price(SALES)} of food, and {price(KEPT)} paid out. The app
        kept {price(SALES - KEPT)}, which is{" "}
        {percent(Math.round(((SALES - KEPT) / SALES) * 100))}, even if the plan
        says less.
      </p>
      <p>
        Then set that beside your margin. Take one dish you sell a lot. Subtract
        the food, the box and the minutes of work in it from the price. If what
        is left is smaller than the app’s share, every one you sell there costs
        you money.
      </p>

      <h2>What you get for it</h2>
      <p>
        Commission is not money for nothing. The app brings guests who have
        never heard of you, and on a delivery order it sends the driver. If you
        have no drivers, or you opened last month, that can be worth{" "}
        {percent(TOP)}.
      </p>
      <p>
        It is worth much less on the guest who has eaten with you twenty times
        and would have ordered anyway. You pay the same rate for both.
      </p>

      <h2>What to do about it</h2>
      <ul>
        <li>
          <strong>Look at your plan once a year.</strong> A cheaper plan reaches
          fewer people on the app. If most of your orders are from regulars, you
          may not miss them.
        </li>
        <li>
          <strong>Compare your app menu with your own.</strong> Some restaurants
          charge more on the app to cover the commission. Check what your
          agreement and the pickup rate say first.
        </li>
        <li>
          <strong>Give regulars another way to order.</strong> Put it on the
          counter, the receipt, the voicemail and your Google listing. Here is{" "}
          <Link href="/blog/take-orders-on-your-own-website">
            how to take orders on your own website
          </Link>
          .
        </li>
        <li>
          <strong>Keep the app for what it is good at.</strong> Finding new
          guests, and delivering where you cannot.
        </li>
      </ul>
    </>
  );
}
