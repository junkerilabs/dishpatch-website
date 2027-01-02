import type { HelpArticle } from "./types";

export const ACCOUNT: HelpArticle[] = [
  {
    slug: "sign-in-to-admin",
    title: "How do I sign in to the admin?",
    topic: "account",
    readers: ["manager", "staff"],
    place: "Admin",
    answer:
      "Open your restaurant's web address with /admin at the end, and sign in with your email and password.",
    needs: [
      "An email invitation from your restaurant. A POS PIN doesn't open the admin.",
    ],
    parts: [
      {
        steps: [
          "In a browser, open your restaurant's web address and add /admin, such as yourrestaurant.com/admin.",
          "Type your **Email** and **Password**.",
          "Press **Sign in**.",
          "If you see **Enter your code**, type the 6 digits from your authentication app.",
        ],
      },
      {
        heading: "If you can't get in",
        points: [
          "**Incorrect email or password.**: check both, or press **Forgot password?**.",
          "**Too many attempts.**: wait for the time shown, then try again.",
          "**Staff only**: you signed in with a guest account. Press **Sign in as staff** and use the email your invitation was sent to.",
          "**You don’t have access to this page**: your role doesn't include it. Ask the owner.",
          "You never got an invitation: ask a manager or an owner to open **Settings**, **Team**, and press **Invite**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "It works on a phone too. Press the menu button at the top left to see every page.",
          "Bookmark the page so you find it again.",
          "On a shared computer, press **Sign out** when you're done. It's at the bottom of the menu.",
        ],
      },
    ],
    words: [
      "login",
      "log in",
      "back office",
      "dashboard",
      "portal",
      "can't sign in",
      "locked out",
      "url",
      "website admin",
      "sign on",
      "logout",
    ],
    related: [
      "forgot-password",
      "two-step-verification",
      "invite-a-manager",
      "change-password",
    ],
  },
  {
    slug: "forgot-password",
    title: "I forgot my admin password. What do I do?",
    topic: "account",
    readers: ["manager", "staff"],
    place: "Admin",
    answer:
      "On the sign-in page, press **Forgot password?**, type your email, and open the link you get within 30 minutes.",
    parts: [
      {
        steps: [
          "Open your restaurant's web address with /admin at the end.",
          "Press **Forgot password?**.",
          "Type the **Email** you sign in with and press **Send link**.",
          "Open the email and follow the link. It works once, for 30 minutes.",
          "Type a **New password** of at least 8 characters, type it again, and press **Save password**.",
          "Press **Sign in** and use the new password.",
        ],
      },
      {
        heading: "If no email comes",
        points: [
          "Look in your spam folder.",
          "Check that it's the email your invitation was sent to. For safety, the page doesn't say whether an email has an account.",
          "You can get up to three links an hour. Use the newest one.",
          "If your account was deactivated, ask a manager or an owner.",
          "Forgot a POS PIN? That's a different thing. A manager sets a new one in **Team**.",
        ],
      },
    ],
    words: [
      "reset password",
      "lost password",
      "locked out",
      "can't log in",
      "reset link",
      "password email",
      "new password",
      "recover account",
      "passwort",
    ],
    related: [
      "sign-in-to-admin",
      "change-password",
      "set-or-change-a-pin",
      "two-step-verification",
    ],
  },
  {
    slug: "change-password",
    title: "How do I change my password?",
    topic: "account",
    readers: ["manager", "staff"],
    place: "Admin",
    answer:
      "Open **Settings**, **Security**. Under **Password**, type your current and new password, and press **Change password**.",
    parts: [
      {
        steps: [
          "In the admin, open **Settings**, then **Security**. If your role is Staff, open **Security** in the menu instead.",
          "Under **Password**, type your **Current password**.",
          "Type a **New password** of at least 8 characters, and type it again under **Confirm new password**.",
          "Press **Change password**. Your other devices are signed out.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "**This password was found in a data leak. Choose a different one.** means it isn't safe to use anywhere.",
          "Lost a phone or computer you were signed in on? On the same page, press **Sign out everywhere**.",
          "This doesn't change your POS PIN. That has its own box, **POS PIN**, on the same page.",
        ],
      },
    ],
    words: [
      "update password",
      "password settings",
      "sign out everywhere",
      "log out all devices",
      "stolen phone",
      "hacked",
      "credentials",
      "reset",
    ],
    related: [
      "forgot-password",
      "two-step-verification",
      "set-or-change-a-pin",
    ],
  },
  {
    slug: "two-step-verification",
    title: "How do I turn on two-step verification?",
    topic: "account",
    readers: ["manager", "staff"],
    place: "Admin",
    answer:
      "Open **Settings**, **Security**. Under **Two-step verification**, press **Set up** and scan the code with an authentication app.",
    needs: [
      "An authentication app on your phone, such as Google Authenticator or 1Password.",
    ],
    parts: [
      {
        heading: "Turn it on",
        steps: [
          "In the admin, open **Settings**, then **Security**. If your role is Staff, open **Security** in the menu instead.",
          "Under **Two-step verification**, press **Set up**.",
          "Type your **Password** and press **Continue**.",
          "Open the authentication app on your phone and scan the QR code.",
          "Type the 6 digits the app shows and press **Turn on**.",
          "Save the recovery codes: press **Download** or **Copy**. They won't be shown again.",
          "Press **Done**.",
        ],
      },
      {
        heading: "New or lost phone",
        points: [
          "On the sign-in page, press **Use a recovery code** and type one of your saved codes. Each works once.",
          "No codes left? Ask a manager or an owner to open you in **Settings**, **Team**, and press **Reset two-step verification**.",
          "Only another owner can reset it for an owner. If you're the only owner, keep your recovery codes in a safe place.",
          "To move to a new phone, press **Turn off**, type a code, then set it up again.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "From now on, you need your phone each time you sign in to the admin.",
          "It doesn't change how you use your PIN on the POS.",
          "**Generate recovery codes** makes new codes. The old ones stop working.",
        ],
      },
    ],
    words: [
      "2fa",
      "mfa",
      "two factor",
      "authenticator",
      "security code",
      "lost phone",
      "new phone",
      "backup codes",
      "otp",
      "qr code",
    ],
    related: [
      "sign-in-to-admin",
      "change-password",
      "forgot-password",
      "roles-and-permissions",
    ],
  },
  {
    slug: "activity-log",
    title: "How do I see who changed something?",
    topic: "account",
    readers: ["manager"],
    place: "Admin",
    answer:
      "An owner opens **Activity log** in the admin. It lists changes, sign-ins and refunds, with who did it and when.",
    needs: ["You're an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Activity log**. It's at the end of the menu.",
          "Look at **Activity**, **Who** and **When**. The newest is at the top.",
          "Use the buttons below the list to see older ones.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "It shows things such as a changed price, a refund, a new team member, a PIN change or a paused location.",
          "**{name}** under **Who** means {name} support did it.",
          "**Former team member** means the person is no longer on your team.",
          "For one shift, open it in **Time sheets** and look at **Edit history**.",
        ],
      },
    ],
    words: [
      "audit",
      "history",
      "changelog",
      "track changes",
      "price changed",
      "suspicious",
      "theft",
      "who refunded",
      "record",
    ],
    related: [
      "roles-and-permissions",
      "deactivate-team-member",
      "change-password",
    ],
  },
  {
    slug: "subscription-and-add-ons",
    title: "Where do I see the plan and add-ons?",
    topic: "account",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Subscriptions**. To change your plan or add-ons, contact {name} support.",
    needs: ["You're a manager or an owner. Only owners see **Add-ons**."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**, then **Subscriptions**.",
          "Look at the **Plan** and **Status** of each location.",
          "As an owner, look at **Add-ons** for the POS, the KDS and the guest app, with the monthly price and the one-time setup.",
        ],
      },
      {
        heading: "What the status means",
        points: [
          "**Trial** and **Trial ending** show how many days are left.",
          "**Renewal due** and **Payment overdue** mean a payment is needed. Contact {name} support.",
          "**Canceled** with an end date means it still works until that day.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "You can't change or cancel a plan in the admin. Contact {name} support.",
          "A POS or KDS needs its add-on before you can connect it.",
          "To see how many devices you can use, open **Settings**, **Devices**.",
        ],
      },
    ],
    words: [
      "billing",
      "invoice",
      "price",
      "cancel subscription",
      "upgrade",
      "trial",
      "monthly fee",
      "how much",
      "pay heyord",
      "extras",
    ],
    related: ["pair-pos-or-kds", "taxes-and-fees", "add-a-location"],
  },
  {
    slug: "taxes-and-fees",
    title: "How do I set the sales tax rate?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "An owner opens **Settings**, **Taxes and fees**, types the **Tax rate (%)**, and presses **Save**.",
    needs: [
      "You're an owner. Managers can see the rate but not change it.",
      "The sales tax rate for your address. Ask your accountant or your state's tax office.",
    ],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**, then **Taxes and fees**.",
          "If you have more than one location, choose it at the top of the menu. Each has its own rate.",
          "Under **Sales taxes**, type the **Tax rate (%)**, such as 8.875.",
          "Check the example below the box. It shows the tax on a $20.00 order.",
          "Press **Save**. You see **Saved.**",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Tips, fees and delivery aren't taxed.",
          "One rate applies to everything you sell at the location.",
          "**No sales tax is charged** means the rate is 0.",
          "For a guest who doesn't pay tax, remove it from that one order on the POS.",
        ],
      },
      {
        heading: "Fees on card orders",
        points: [
          "On the same page, an owner sees who pays the card fees and the {name} fee per order.",
          "To change who pays, contact {name} support.",
          "You can't add a credit card surcharge by yourself. Read and accept the notice on this page, then contact {name} support. Some states don't allow it.",
        ],
      },
    ],
    words: [
      "vat",
      "tax percent",
      "state tax",
      "county tax",
      "service fee",
      "surcharge",
      "processing fee",
      "credit card fee",
      "wrong tax",
      "no tax",
    ],
    related: [
      "tax-exempt-order",
      "connect-card-payments",
      "payouts",
      "subscription-and-add-ons",
    ],
  },
  {
    slug: "connect-card-payments",
    title: "How do I let guests pay by card online?",
    topic: "money",
    readers: ["manager"],
    place: "Admin",
    answer:
      "An owner opens **Payments** and presses **Set up Stripe**. Then select **Card** in **Settings**, **Locations**, under **Ordering**.",
    needs: [
      "You're an owner.",
      "Your business details and the bank account for your payouts. Stripe may ask for a photo ID.",
    ],
    parts: [
      {
        heading: "1. Connect Stripe",
        steps: [
          "In the admin, open **Payments**. If you have more than one location, choose it first.",
          "Press **Set up Stripe**. Stripe's own page opens.",
          "Fill in your business and bank details. It takes about 10 minutes.",
          "When you come back, you see **Card payments are ready**. If you see **Finish Stripe setup**, press **Continue setup**.",
        ],
      },
      {
        heading: "2. Offer card at checkout",
        steps: [
          "Open **Settings**. On the **Locations** tab, go to **Ordering**.",
          "Under **Payment methods**, select **Card**.",
          "Press **Save ordering**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Card payments go to your own Stripe account, and Stripe pays your bank.",
          "Your bank and ID details go only to Stripe.",
          "Already have a Stripe account? Press **Connect existing account**.",
          "**Needs attention** or **Payouts paused** means Stripe wants more details. Press **Update details in Stripe**.",
          "Each location needs its own setup.",
          "You don't need Stripe to record a card on the POS that you charged on your own card terminal.",
        ],
      },
    ],
    words: [
      "credit card",
      "debit card",
      "online payment",
      "accept cards",
      "bank account",
      "merchant account",
      "card not working",
      "checkout",
    ],
    related: ["payouts", "payment-methods", "taxes-and-fees", "take-card"],
  },
  {
    slug: "emails-to-guests",
    title: "Which emails do guests get, and can I change it?",
    topic: "guests",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Guests get an email when they order. Choose the others, and where replies go, in **Settings**, **Emails**.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Choose the emails",
        steps: [
          "In the admin, open **Settings**, then **Emails**.",
          "Under **Email notifications**, turn **Order accepted**, **Ready for pickup** and **Out for delivery** on or off.",
          "Under **Replies**, type a **Reply-to email** that your team reads.",
          "Press **Save**.",
        ],
        points: [
          "**Order confirmation and cancellation** is always on while **Send emails to guests** is on.",
          "If you turn off **Send emails to guests**, guests get no order emails at all, not even a confirmation.",
        ],
      },
      {
        heading: "Send from your own address",
        text: "Only an owner sees **Email account**. Without it, emails come from {name}'s address.",
        steps: [
          "Get the SMTP details from your email provider. Gmail needs an app password.",
          "Under **Email account**, type the **Sender name**, **Sender address**, server, username and password.",
          "Press **Connect**.",
          "Press **Send test email**. It goes to the email you sign in with.",
        ],
      },
    ],
    words: [
      "notifications",
      "order confirmation",
      "confirmation email",
      "sender",
      "smtp",
      "reply address",
      "no email received",
      "gmail",
      "ready email",
      "receipt email",
      "spam",
    ],
    related: [
      "reprint-or-email-receipt",
      "campaigns-and-offer-emails",
      "auto-accept-orders",
    ],
  },
];
