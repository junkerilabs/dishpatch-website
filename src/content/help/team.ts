import type { HelpArticle } from "./types";

export const TEAM: HelpArticle[] = [
  {
    slug: "add-team-member",
    title: "How do I add a team member?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Settings**, **Team**, and press **Add team member**. Type a name and a PIN. No email is needed.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Add someone who uses the POS",
        steps: [
          "In the admin, open **Settings**, then **Team**. If you don't see **Team**, scroll the row of tabs sideways.",
          "Press **Add team member**.",
          "Type the person's **Name**.",
          "Type a **PIN** of 4 to 6 digits. Write it down now, because the admin never shows it again.",
          "If you see **Location**, choose where the person works.",
          "Press **Add team member**. The person's page opens and says **Team member added**.",
          "Give the person their PIN. They can use it on the POS right away.",
        ],
      },
      {
        heading: "Add or invite: which one?",
        points: [
          "**Add team member** is for staff who only use the POS. They get a PIN and the Staff role, and can't sign in to the admin.",
          "**Invite** is for people who sign in to the admin, such as managers. They get an email to set a password, and no PIN yet.",
          "You can start with a PIN and add an email later. Open the person in **Team** and press **Add email**. Their PIN stays the same.",
        ],
      },
      {
        heading: "If the PIN is refused",
        points: [
          "**That PIN can’t be used. Choose a different one.** means it's too easy to guess or someone else has it.",
          "Repeated digits (4444) and digits in a row (1234 or 9876) are never accepted.",
          "Each person needs their own PIN, because sales and hours are kept under their name.",
        ],
      },
    ],
    words: [
      "employee",
      "new hire",
      "staff",
      "user",
      "server",
      "waiter",
      "cashier",
      "worker",
      "passcode",
      "login",
      "employe",
    ],
    related: [
      "set-or-change-a-pin",
      "invite-a-manager",
      "roles-and-permissions",
      "clock-in-and-out",
    ],
  },
  {
    slug: "invite-a-manager",
    title: "How do I invite a manager?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "An owner opens **Settings**, **Team**, presses **Invite**, picks the **Manager** role, then selects the person's locations.",
    needs: [
      "You're an owner. A manager can invite staff only.",
      "The person has an email address that isn't used here yet, not even for a guest account.",
    ],
    parts: [
      {
        heading: "Send the invitation",
        steps: [
          "In the admin, open **Settings**, then **Team**.",
          "Press **Invite**.",
          "Type the person's **Name** and **Email**.",
          "Under **Role**, choose **Manager**.",
          "Press **Send invitation**. The person's page opens and says **Invitation sent**.",
          "Under **Locations** on that page, select each place where they work. They can't see anything without one.",
        ],
      },
      {
        heading: "What the new manager does",
        steps: [
          "Open the email and follow the link. It works once, for 7 days.",
          "Type a new password of at least 8 characters, twice, and press **Save password**.",
          "Press **Sign in** and use the email address the invitation was sent to.",
          "To use the POS too, open **Settings**, **Security**, type a PIN twice under **POS PIN**, and press **Save PIN**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Until they set a password, they show as **Invited** in **Team**.",
          "If the link is too old, they can press **Forgot password?** on the sign-in page and use the same email address.",
          "To resend or cancel an invitation, contact {name} support.",
          "If a manager invites staff, an owner still has to open the person and select a location.",
        ],
      },
    ],
    words: [
      "supervisor",
      "shift lead",
      "co-owner",
      "partner",
      "admin access",
      "give access",
      "add manager",
      "invite email not received",
      "resend invite",
      "new user",
    ],
    related: [
      "add-team-member",
      "roles-and-permissions",
      "set-or-change-a-pin",
      "sign-in-to-admin",
    ],
  },
  {
    slug: "set-or-change-a-pin",
    title: "How do I set or change a POS PIN?",
    topic: "team",
    readers: ["manager", "staff"],
    place: "Admin",
    answer:
      "For yourself: **Settings**, **Security**, **POS PIN**. For someone else: open them in **Team** and press **Change PIN**.",
    needs: [
      "To change your own PIN, you sign in to the admin with an email and a password.",
      "To change someone else's, you're a manager or an owner.",
    ],
    parts: [
      {
        heading: "Your own PIN",
        text: "If you sign in to the admin with an email, this is where you set your first PIN too.",
        steps: [
          "In the admin, open **Settings**, then **Security**. If your role is Staff, open **Security** in the menu instead.",
          "Under **POS PIN**, type a **New PIN** of 4 to 6 digits.",
          "Type it again under **Confirm new PIN**.",
          "Press **Save PIN**. You see **PIN saved.**",
        ],
      },
      {
        heading: "Someone else's PIN",
        steps: [
          "In the admin, open **Settings**, then **Team**.",
          "Press the person's name.",
          "Under **POS PIN**, press **Change PIN**.",
          "Type a **New PIN** of 4 to 6 digits and press **Save PIN**. The old PIN stops working.",
          "Give the person the new PIN.",
        ],
      },
      {
        heading: "Who can change whose PIN",
        points: [
          "A manager can change the PIN of staff who work only at the manager's locations.",
          "An owner can change the PIN of managers and staff.",
          "An owner's PIN can only be set by that owner.",
          "Staff who only have a PIN can't change it themselves. They ask a manager.",
        ],
      },
      {
        heading: "If someone forgot a PIN",
        points: [
          "The admin never shows a PIN. Set a new one and give it to the person.",
          "**That PIN can’t be used. Choose a different one.** means it's too easy to guess, like 1234 or 4444, or someone else has it.",
          "A PIN works only on the POS of a location where the person works.",
        ],
      },
    ],
    words: [
      "passcode",
      "pin code",
      "forgot pin",
      "lost pin",
      "reset pin",
      "pin number",
      "till code",
      "register code",
      "new pin",
      "my pin",
    ],
    related: [
      "add-team-member",
      "pos-wrong-pin",
      "unlock-the-pos",
      "roles-and-permissions",
    ],
  },
  {
    slug: "roles-and-permissions",
    title: "What can staff, managers and owners do?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Staff take orders and payments. Managers also refund, approve and run their locations. Owners can do everything.",
    parts: [
      {
        heading: "Staff",
        points: [
          "On the POS: take orders and payments, seat tables, mark items sold out, clock in and out, and see their own sales.",
          "In the admin, if they have an email: **Orders**, and their own password and PIN under **Security**.",
          "They see only the locations where they work.",
        ],
      },
      {
        heading: "What staff need a manager's PIN for",
        text: "The POS asks for the PIN when it's needed. A manager or an owner types it, and staff stay signed in.",
        points: [
          "Giving a discount.",
          "Canceling an order that was taken on the POS, was paid by card, or was already handed over.",
          "Removing an item that the kitchen already has. An owner can turn this off in **Settings**, **Devices**.",
          "Taking cash out of the drawer, opening it without a sale, closing it, or reopening it.",
          "Taking tax off an order.",
          "Removing a service charge that was added for a large party.",
        ],
      },
      {
        heading: "Managers",
        points: [
          "On the POS: everything staff do, plus refunds, pausing online orders, changing a recorded payment type, and everyone's sales.",
          "A manager can refund up to $50 in a day. An owner does anything above that.",
          "In the admin: orders, menu, customers, promos, reviews, reports, time sheets and settings, at their own locations.",
          "They can add and invite staff, but not managers or owners.",
        ],
      },
      {
        heading: "Only owners",
        points: [
          "Invite managers and owners, change roles to Manager or Owner, and choose who works at which location.",
          "See payouts, connect Stripe, set the tax rate, and create or deactivate a location.",
          "Change the website's home page, logo and colors.",
          "Set hourly pay, unless they let a manager do it, and change **Time sheet settings**.",
          "See the **Activity log**.",
        ],
      },
      {
        heading: "Change a role",
        steps: [
          "In the admin, open **Settings**, then **Team**, and press the person's name.",
          "Under **Role**, choose the new role.",
          "Press **Change role**. They're signed out on every device and sign in again.",
        ],
        points: [
          "A person who only has a PIN is always Staff. Press **Add email** first, then change their role.",
          "You can't change your own role, and the last active owner can't be changed.",
        ],
      },
    ],
    words: [
      "access",
      "rights",
      "permission",
      "manager approval",
      "override",
      "promote",
      "demote",
      "who can refund",
      "void",
      "comp",
      "admin rights",
      "security level",
    ],
    related: [
      "add-team-member",
      "invite-a-manager",
      "set-or-change-a-pin",
      "deactivate-team-member",
    ],
  },
  {
    slug: "time-sheets",
    title: "How do I see and fix my team's hours?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Time sheets** in the admin. Press **Fix** or **Open** on a shift to correct it, or **Add shift** for a missing one.",
    needs: [
      "You're a manager or an owner.",
      "Your team clocks in and out on the POS.",
    ],
    parts: [
      {
        heading: "See the hours",
        steps: [
          "In the admin, open **Time sheets**.",
          "If you have more than one location, choose it at the top of the menu.",
          "Choose the dates, such as **This week**, **Last 2 weeks** or **Custom dates**.",
          "Look at **Hours by person** for totals, or **Shifts** for every clock-in and clock-out.",
        ],
        points: [
          "**On the clock now** lists who is working right now.",
          "**Needs review** lists shifts with a problem, such as **No clock-out**.",
        ],
      },
      {
        heading: "Fix a shift",
        steps: [
          "Press **Fix** under **Needs review**, or **Open** next to the shift under **Shifts**.",
          "Correct the **Day**, **Clocked in** or **Clocked out** time.",
          "Type a **Reason**. It's kept with the change.",
          "Press **Save**.",
        ],
      },
      {
        heading: "Add a shift that was never clocked",
        steps: [
          "Press **Add shift**.",
          "Choose the **Employee** and the **Day**, and type both times.",
          "Type a **Reason** and press **Add shift**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "A shift without a clock-in or clock-out isn't counted until you add the time.",
          "A shift over 16 hours is marked **Over 16 hours**. Edit the times, or save it to confirm.",
          "Managers can't edit their own hours. Another manager or an owner does it.",
          "**Remove shift** takes a shift out of the totals. It stays in the list, marked **Removed**.",
          "An owner sets the first day of the week, overtime and cash tips under **Time sheet settings**, **Edit**. Changes also apply to past weeks.",
        ],
      },
    ],
    words: [
      "timesheet",
      "punch",
      "timecard",
      "forgot to clock out",
      "missed punch",
      "edit hours",
      "overtime",
      "attendance",
      "payroll",
      "who is working",
      "labor hours",
    ],
    related: [
      "download-hours",
      "hourly-pay-and-labor-cost",
      "clock-in-and-out",
      "forgot-to-clock-out",
    ],
  },
  {
    slug: "deactivate-team-member",
    title: "How do I remove someone who left?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open the person in **Settings**, **Team**, and deactivate them. Their PIN and sign-in stop, and their hours stay.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        steps: [
          "In the admin, open **Settings**, then **Team**.",
          "Press the person's name.",
          "Under **Access**, press **Deactivate team member**. If they have an email, the button says **Deactivate account**.",
          "Press the same button again to confirm. In **Team** they now show as **Inactive**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "You can't delete a person, because their sales and hours are kept.",
          "If they come back, open them again, press **Reactivate team member** or **Reactivate account**, and confirm. The same PIN and locations work again.",
          "Managers can't deactivate an owner, and only an owner can reactivate a manager.",
          "If the person also works at a location you don't manage, an owner has to do it.",
          "You can't deactivate yourself or the last active owner.",
        ],
      },
    ],
    words: [
      "fire",
      "quit",
      "delete employee",
      "terminate",
      "former employee",
      "disable",
      "block access",
      "offboard",
      "archive",
      "last day",
      "rehire",
    ],
    related: [
      "add-team-member",
      "set-or-change-a-pin",
      "roles-and-permissions",
      "time-sheets",
    ],
  },
  {
    slug: "hourly-pay-and-labor-cost",
    title: "How do I set hourly pay and see labor cost?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open a person in **Settings**, **Team**, and press **Set pay**. **Time sheets** then shows **Labor cost** beside your sales.",
    needs: [
      "You're an owner, or a manager whom an owner lets see pay.",
      "Your team clocks in and out on the POS.",
    ],
    parts: [
      {
        heading: "Set someone's pay",
        steps: [
          "In the admin, open **Settings**, then **Team**, and press the person's name.",
          "Under **Pay**, press **Set pay**. If they have a rate already, press **Change pay**.",
          "Type the **Hourly rate** and choose the **Start date**.",
          "Press **Save pay**.",
        ],
        points: [
          "A raise starts on its start date. Hours before that day keep the old rate.",
          "Hours before the first start date have no cost, so choose the day your team started using the time clock.",
        ],
      },
      {
        heading: "See labor cost",
        steps: [
          "In the admin, open **Time sheets** and choose the dates.",
          "Look at **Labor cost**. It shows the cost, your net sales and the cost as a share of sales.",
          "Press **By person** or **By day** to see more.",
        ],
        points: [
          "It's an estimate before taxes and tips, not a payroll run.",
          "Overtime counts at 1.5 times the rate, if overtime is on in **Time sheet settings**.",
          "**Missing pay** lists people who worked and have no rate yet.",
        ],
      },
      {
        heading: "Let a manager see pay",
        steps: [
          "As an owner, open the manager in **Settings**, **Team**.",
          "Turn on **Can see pay**. They can now see and set staff pay at their locations.",
        ],
      },
    ],
    words: [
      "wage",
      "salary",
      "raise",
      "pay rate",
      "labor percentage",
      "labour",
      "staff cost",
      "payroll",
      "per hour",
      "overtime cost",
    ],
    related: [
      "time-sheets",
      "download-hours",
      "daily-sales",
      "roles-and-permissions",
    ],
  },
  {
    slug: "download-hours",
    title: "How do I download hours for payroll?",
    topic: "team",
    readers: ["manager"],
    place: "Admin",
    answer:
      "Open **Time sheets**, choose the dates, and press **Export hours (CSV)**. Press **Customize…** for Excel or other columns.",
    needs: ["You're a manager or an owner."],
    parts: [
      {
        heading: "Quick file",
        steps: [
          "In the admin, open **Time sheets**.",
          "Choose the pay period, such as **Last 2 weeks** or **Custom dates**.",
          "Check **Needs review** first. Shifts with a missing time aren't counted.",
          "Press **Export hours (CSV)** for totals, or **Export shifts (CSV)** for every shift.",
        ],
      },
      {
        heading: "Choose what's in the file",
        steps: [
          "Press **Customize…**.",
          "Under **Rows**, choose **By person**, **By person and week** or **By shift**.",
          "Choose the people and the columns you need.",
          "Under **File**, choose **CSV** or **Excel**, and press **Export**.",
        ],
        points: [
          "Your choices are kept for next time on the same computer.",
          "If you have more than one location, choose **This one** or all of them under **Locations**.",
        ],
      },
      {
        heading: "Match people to your payroll system",
        steps: [
          "Open the person in **Settings**, **Team**.",
          "Under **Employee number**, type the number your payroll uses and press **Save number**.",
          "Select the **Employee number** column when you export.",
        ],
      },
    ],
    words: [
      "timesheet",
      "spreadsheet",
      "accountant",
      "bookkeeper",
      "gusto",
      "adp",
      "quickbooks",
      "pay period",
      "hours report",
      "xlsx",
    ],
    related: [
      "time-sheets",
      "hourly-pay-and-labor-cost",
      "download-reports",
      "forgot-to-clock-out",
    ],
  },
];
