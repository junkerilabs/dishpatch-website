import type { HelpArticle } from "./types";

export const LOYALTY: HelpArticle[] = [
  {
    slug: "loyalty-program",
    title: "How do I set up a loyalty program?",
    topic: "loyalty",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Loyalty and promos**, press **Edit program**, check **Loyalty program on**, set the points and press **Save program**.",
    needs: ["You are an owner. Managers can see the program and its members."],
    parts: [
      {
        heading: "Turn it on",
        steps: [
          "In the admin, open **Loyalty and promos**.",
          "Beside **Loyalty program**, press **Edit program**.",
          "Check **Loyalty program on**.",
          "Under **Earning points**, type how many points guests get for each dollar.",
          "To let guests pay with points, check **Accept points at checkout** and set what points are worth.",
          "Read **Example** on the right. It shows what your rules mean in dollars.",
          "Press **Save program**.",
        ],
      },
      {
        heading: "Add a reward",
        steps: [
          "In **Loyalty and promos**, press **Create reward**.",
          "Type a **Name** and the **Points cost**.",
          "Choose **Free item**, **Amount off** or **Percent off**, and fill in the rest.",
          "Press **Save reward**.",
        ],
      },
      {
        heading: "Add or remove a guest's points",
        text: "Managers can do this too.",
        steps: [
          "Press **Members** and then the guest's name.",
          "Under **Adjust points**, choose **Add points** or **Remove points**.",
          "Type the **Points** and a **Reason**. The guest sees the reason.",
          "Press the button. More than 500 points from a manager waits for an owner to approve.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "A guest needs an account on your website to earn points.",
          "If you turn the program off, members keep their points but can't earn or use them.",
          "**Tiers** give your best guests more points. **Points campaigns** give extra points on certain days or items.",
        ],
      },
    ],
    words: [
      "rewards",
      "punch card",
      "stamps",
      "membership",
      "vip",
      "frequent customer",
      "loyality",
      "double points",
    ],
    related: [
      "use-points-or-promo-code-on-pos",
      "campaigns-and-offer-emails",
      "customers-list",
    ],
  },
  {
    slug: "create-a-promo-code",
    title: "How do I create a promo code?",
    topic: "loyalty",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Loyalty and promos**, press **Create promo code**, choose the discount and its limits, and press **Save code**.",
    needs: ["You are an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Loyalty and promos** and press **Create promo code**.",
          "Type the **Code**, such as LUNCH10.",
          "Choose **Percent off**, **Amount off**, **Spend and save** or **Free item**, and type the amount.",
          "Under **Limits**, set an **End date** and how often it can be used.",
          "Read **Summary**. It says in one sentence what the code does.",
          "Press **Save code**. It works from its start date.",
        ],
      },
      {
        heading: "Limits worth setting",
        points: [
          "**Minimum order**: the code works only above this subtotal.",
          "**Total uses**: the code stops after this many orders.",
          "**Uses per guest** and **First order only**: guests must sign in to use the code.",
          "**Applies to**: one location, or only some categories and items.",
        ],
      },
      {
        heading: "Stop a code",
        text: "Under **Promo codes**, turn off its switch. To see who used it, press **Uses**.",
      },
      {
        heading: "Good to know",
        points: [
          "Guests type the code at checkout on the website. Staff can add it on the POS.",
          "A code and an automatic discount don't add up. The guest gets the one that saves more.",
        ],
      },
    ],
    words: [
      "coupon",
      "discount code",
      "voucher",
      "deal",
      "offer",
      "promotion",
      "cupon",
      "percent off code",
    ],
    related: [
      "automatic-discounts",
      "use-points-or-promo-code-on-pos",
      "announcement",
    ],
  },
  {
    slug: "automatic-discounts",
    title: "How do I set up happy hour or buy one, get one?",
    topic: "loyalty",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Loyalty and promos**. Under **Automatic discounts**, press **Create discount**. It comes off by itself, without a code.",
    needs: ["You are an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Loyalty and promos**.",
          "Beside **Automatic discounts**, press **Create discount**.",
          "Type a **Name**, such as Happy hour.",
          "Choose the **Type**: **Percent off**, **Amount off**, **Free item** or **Buy one, get one**.",
          "Choose **Whole order** or **Chosen items**, and pick the items.",
          "Under **When**, choose the days. For certain hours, press **Set hours**.",
          "Under **Where**, check **Website and app**, **POS** or both.",
          "Check **Summary** and press **Save**. The discount is on.",
        ],
      },
      {
        heading: "How discounts work together",
        points: [
          "One dish gets one discount at most.",
          "If more than one fits, the guest gets the one that saves the most.",
          "It doesn't add up with a promo code. The bigger one counts.",
          "For a free item, the guest or staff must add the item to the order. Then it becomes free.",
          "Extras on a free item still cost money.",
        ],
      },
      {
        heading: "Turn it off",
        text: "Under **Automatic discounts**, turn off its switch. It moves to the **Off** list, where you can turn it on again.",
      },
    ],
    words: [
      "bogo",
      "2 for 1",
      "happyhour",
      "lunch special",
      "deal",
      "promotion",
      "sale",
      "tuesday special",
      "free item",
    ],
    related: ["create-a-promo-code", "give-a-discount", "change-a-price"],
  },
  {
    slug: "campaigns-and-offer-emails",
    title: "How do I send guests offers by email?",
    topic: "loyalty",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Loyalty and promos**. Under **Automated campaigns**, set up an email and turn it on. {name} sends it by itself.",
    needs: [
      "You are an owner.",
      "**Send emails to guests** is on under **Settings**, **Emails**.",
      "Guests agreed to get offers, at checkout or in their account.",
    ],
    parts: [
      {
        heading: "The four emails",
        points: [
          "**We miss you**: to guests who haven't ordered for 30, 45, 60 or 90 days.",
          "**Birthday**: some days before a guest's birthday.",
          "**Welcome**: the day after a guest's first order.",
          "**Frequent guest**: after every few orders, such as every 10th.",
        ],
      },
      {
        heading: "Set one up",
        steps: [
          "In the admin, open **Loyalty and promos** and go to **Automated campaigns**.",
          "Press **Edit** beside the email.",
          "Under **Offer**, choose what guests get and how long it's valid.",
          "Change the **Subject** and the **Message** if you like. **Preview** shows the email.",
          "Press **Send me a test** to get it yourself.",
          "Turn on the switch under **Timing** and press **Save**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Emails go out in the morning, your restaurant's time.",
          "A guest gets at most one of these emails in 4 weeks. The birthday email is an exception.",
          "Each guest gets a code of their own.",
          "The list shows how many were sent, how many were used and the sales they brought.",
          "You can't write one email and send it to everyone at once.",
        ],
      },
    ],
    words: [
      "marketing",
      "newsletter",
      "email blast",
      "win back",
      "birthday",
      "mailing list",
      "text customers",
      "promotion email",
    ],
    related: ["emails-to-guests", "create-a-promo-code", "loyalty-program"],
  },
  {
    slug: "gift-cards-in-admin",
    title: "How do I start selling gift cards, or replace a lost one?",
    topic: "loyalty",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Gift cards**. Turn on selling at the POS or on your website. To replace a card, open it and press **Replace card**.",
    needs: [
      "An owner turns on selling. Managers can find, block and replace cards.",
      "To sell on the website, your location takes cards online.",
    ],
    parts: [
      {
        heading: "Start selling",
        steps: [
          "In the admin, open **Gift cards**.",
          "Turn on **Sell gift cards at the POS**, **Sell gift cards on your website** or both.",
        ],
      },
      {
        heading: "Replace a lost card",
        steps: [
          "Under **All gift cards**, search for the last 4 characters of the code, or the name.",
          "Press the card and check that it belongs to this guest, such as by the receipt.",
          "Press **Replace card**, then **Replace card** again.",
          "Give the guest the new code now. It isn't shown again.",
        ],
      },
      {
        heading: "Block a card, or send a code again",
        points: [
          "**Block card** stops a stolen card. The money stays on it, and you can unblock it.",
          "**Resend code** emails the code again. It's there for cards bought on your website.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Gift cards never expire and have no fees.",
          "Guests spend them at the POS, at any of your locations. The website checkout doesn't take them.",
          "A gift card counts as a sale when it's spent, not when it's sold.",
          "**Unused balance** shows how much guests still have on their cards.",
        ],
      },
    ],
    words: [
      "giftcard",
      "voucher",
      "stolen card",
      "card balance",
      "gift certificate",
      "egift",
      "e-gift",
      "lost code",
    ],
    related: [
      "sell-or-check-a-gift-card",
      "connect-card-payments",
      "daily-sales",
    ],
  },
];
