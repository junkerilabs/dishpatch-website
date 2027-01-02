import type { HelpArticle } from "./types";

export const WEBSITE: HelpArticle[] = [
  {
    slug: "edit-website",
    title: "How do I edit my website's home page?",
    topic: "website",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Website**. Under **Home page**, press **Edit** on a section, make your change and press **Publish**.",
    needs: ["You are an owner. A manager can only add announcements."],
    parts: [
      {
        heading: "Change words and photos",
        steps: [
          "In the admin, open **Website**.",
          "Under **Home page**, press **Edit** beside **Top of page** or another section.",
          "Change the **Heading**, the **Words** or the photos.",
          "Press **Publish**. Guests see the change within about a minute.",
        ],
      },
      {
        heading: "Look before guests do",
        steps: [
          "Press **Save draft** instead of **Publish**.",
          "Press **Preview draft**, then **Open preview**. The link works for 1 hour.",
          "When it looks right, press **Publish**.",
        ],
      },
      {
        heading: "Add, move or hide a section",
        points: [
          "To add one, choose it under **Add section** and press **Add**. Examples are **Our story**, **Photo gallery** and **Featured dishes**.",
          "To move one, drag the handle at the start of its row.",
          "To hide one, turn off its switch. Its words stay saved.",
          "To delete one, press **Edit**, then **Remove section**.",
        ],
      },
      {
        heading: "What you change somewhere else",
        points: [
          "Dishes and prices come from **Menu**.",
          "Hours, phone and address come from **Settings**.",
          "{name} sets the layout and the fonts. Ask for a change under **Design**, with **Send request**.",
        ],
      },
    ],
    words: [
      "update site",
      "web page",
      "homepage",
      "change text",
      "banner picture",
      "about us",
      "wesbite",
      "draft",
    ],
    related: [
      "website-colors-and-photos",
      "website-hours-and-contact",
      "announcement",
    ],
  },
  {
    slug: "take-orders-in-admin",
    title: "How do I find, move along or refund an order in the admin?",
    topic: "orders",
    readers: ["staff", "manager"],
    place: "Admin",
    answer:
      "Open **Orders**. Press the button on an order to move it along, or press its number to see it, cancel it or refund it.",
    needs: ["You can sign in to the admin."],
    parts: [
      {
        heading: "Move an order along",
        steps: [
          "In the admin, open **Orders**. New orders are at the top.",
          "Press **Mark as in progress** when the kitchen starts. This also accepts an order that wasn't accepted yet.",
          "Press **Mark as ready** when the food is done.",
          "Press **Picked up**, **Served**, or **Send out** and then **Delivered**. The order leaves the list.",
        ],
      },
      {
        heading: "Find an older order",
        steps: [
          "Press **Past**.",
          "Type a name, a phone number or the order number in the search box.",
          "Not there? Choose **All dates**. The list starts with the last 7 days.",
        ],
      },
      {
        heading: "Refund a card payment",
        text: "Managers and owners only.",
        steps: [
          "Press the order's number, then **Refund order**.",
          "Choose **Full order**, **Items** or **Custom amount**.",
          "Choose a **Reason**.",
          "Check the amount and press the **Refund** button.",
        ],
      },
      {
        heading: "Cancel an order",
        steps: [
          "Press the order's number, then **Cancel order**.",
          "Type a **Reason**. The guest sees it.",
          "Press **Cancel order** again. A payment made online goes back to the guest's card.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Money taken at the POS is refunded at the POS.",
          "A manager can refund up to $50 a day, unless your limit was changed. Above that, an owner does it. Canceling a paid order counts too.",
          "Turn on **New order sound** to hear new orders. Keep the page open.",
          "An order that says **Awaiting payment** isn't paid yet. Don't cook it.",
        ],
      },
    ],
    words: [
      "accept order",
      "online orders",
      "order history",
      "search order",
      "money back",
      "void",
      "incoming orders",
      "web order",
      "reciept",
    ],
    related: [
      "accept-online-order",
      "refund-an-order",
      "pause-online-orders",
      "auto-accept-orders",
    ],
  },
  {
    slug: "website-colors-and-photos",
    title: "How do I change my website's logo, color and photos?",
    topic: "website",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Website**. The logo and color are under **Brand**. The photos are in each section under **Home page**.",
    needs: ["You are an owner."],
    parts: [
      {
        heading: "Logo",
        steps: [
          "In the admin, open **Website** and go to **Brand**.",
          "Press **Upload logo**, or **Replace logo** if there is one.",
          "Choose a JPG, PNG or WebP, at least 400 pixels wide. **Logo updated.** shows when it's on the site.",
        ],
      },
      {
        heading: "Color of buttons and links",
        steps: [
          "Under **Brand color**, pick a color or type its code, such as #B3261E.",
          "Look at **Button preview**. If it says **Hard to read**, choose a darker or lighter color.",
          "Press **Save brand**.",
        ],
      },
      {
        heading: "Photos at the top of the home page",
        steps: [
          "Under **Home page**, press **Edit** beside **Top of page**.",
          "Press **Add photo**. You can have up to 10, shown in this order.",
          "Press **Publish**. Photos don't show until you do.",
        ],
      },
      {
        heading: "Layout and fonts",
        text: "{name} sets these. Under **Design**, write what should change and press **Send request**. The list shows when it's done.",
      },
    ],
    words: [
      "branding",
      "colour",
      "banner",
      "background",
      "font",
      "style",
      "logo not showing",
      "hero image",
    ],
    related: ["edit-website", "item-photo", "announcement"],
  },
  {
    slug: "announcement",
    title: "How do I put a pop-up or notice on my website?",
    topic: "website",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Website** and press **Add announcement**. Write the message, check **Show on site** and press **Save**.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        steps: [
          "In the admin, open **Website** and go to **Announcements**.",
          "Press **Add announcement**.",
          "Choose the **Type**: **Offer pop-up**, **Alert pop-up** or **Announcement bar**.",
          "Type the **Title** and the **Message**. **Preview** shows how it looks.",
          "Under **Schedule**, set when it starts and ends. Leave it blank to always show it.",
          "Check **Show on site**.",
          "Press **Save**.",
        ],
      },
      {
        heading: "Which type to choose",
        points: [
          "**Announcement bar**: one line at the top of the page. Good for news that stays for days.",
          "**Alert pop-up**: important news, such as closing early.",
          "**Offer pop-up**: a deal. It can show a promo code, but create the code first.",
        ],
      },
      {
        heading: "Turn it off",
        text: "In the list of announcements, turn off the switch under **On**. The text stays saved for next time.",
      },
      {
        heading: "Good to know",
        points: [
          "An announcement belongs to one location. Each location can have up to 20.",
          "A notice about closing doesn't close the restaurant. Set **Special hours** too, so guests can't order.",
        ],
      },
    ],
    words: [
      "banner",
      "popup",
      "holiday message",
      "closed sign",
      "news",
      "promotion on website",
      "alert",
      "anouncement",
    ],
    related: [
      "special-hours-and-closures",
      "create-a-promo-code",
      "edit-website",
    ],
  },
  {
    slug: "website-hours-and-contact",
    title: "How do I change the hours or phone number on my website?",
    topic: "website",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Locations**. Change **Business hours** or **Location details**. The website updates by itself.",
    needs: ["You are an owner or a manager."],
    parts: [
      {
        heading: "Phone, email or address",
        steps: [
          "In the admin, open **Settings**. It starts on **Locations**.",
          "More than one location? Choose the right one.",
          "Under **Location details**, change what you need.",
          "Press **Save details**.",
        ],
      },
      {
        heading: "Hours",
        points: [
          "Change your normal week under **Business hours**.",
          "Add a holiday or one different day under **Special hours**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "The same hours decide when guests can order, so keep them right.",
          "The website shows a change within about a minute.",
          "Google and Yelp don't change with it. Update those on their own sites.",
          "To show address and hours on the home page too, add the section **Locations and hours** under **Website**.",
        ],
      },
    ],
    words: [
      "opening times",
      "address",
      "map",
      "wrong hours",
      "contact us",
      "instagram",
      "facebook link",
      "telephone",
    ],
    related: [
      "change-business-hours",
      "special-hours-and-closures",
      "edit-website",
    ],
  },
  {
    slug: "order-on-the-website",
    title: "How does a guest order, track or cancel on the website?",
    topic: "orders",
    readers: ["staff"],
    place: "Website",
    answer:
      "Guests order from the menu page without an account, and track the order from the link in their email. To cancel, they call you.",
    parts: [
      {
        heading: "Place an order",
        steps: [
          "On your website, press **Menu** and choose a dish.",
          "Choose the options and press **Add to order**.",
          "Open the order and press **Go to checkout**.",
          "Choose **Pickup** or **Delivery**, and the time.",
          "Type **Full name**, **Mobile number** and **Email**.",
          "Choose how to pay, then press **Place pickup order** or **Place delivery order**.",
        ],
      },
      {
        heading: "Track an order",
        points: [
          "The confirmation email has a link to the order's page. The page updates by itself.",
          "Link not working? The guest adds /orders/lookup to your website's address, types the order number and email, and presses **Find my order**.",
          "Guests with an account see their orders when they sign in.",
        ],
      },
      {
        heading: "Change or cancel an order",
        points: [
          "Guests can't do this on the website. The order's page tells them to call you.",
          "You cancel it on the POS or in the admin. Only a manager or an owner can cancel an order paid by card.",
          "When you cancel, a card payment goes back to the guest's card. It can take a few days.",
        ],
      },
      {
        heading: "If a guest can't order",
        points: [
          "You may be closed, or online orders may be paused.",
          "A dish marked **Sold out** can't be added.",
          "Delivery shows only if your restaurant delivers, and only to addresses in your delivery area.",
          "A promo code is refused if it has ended, or if a deal that's already on the order saves as much.",
        ],
      },
    ],
    words: [
      "online order",
      "customer",
      "checkout",
      "where is my order",
      "status",
      "can't order",
      "no confirmation",
      "help a customer",
    ],
    related: [
      "cancel-an-order",
      "accept-online-order",
      "pause-online-orders",
      "take-orders-in-admin",
    ],
  },
];
