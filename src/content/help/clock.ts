import type { HelpArticle } from "./types";

export const CLOCK: HelpArticle[] = [
  {
    slug: "clock-in-and-out",
    title: "How do I clock in and out?",
    topic: "clock",
    readers: ["staff"],
    place: "POS",
    answer:
      "On the locked POS, press **Clock in or out**, enter your own PIN and press **OK**. Then press **Clock in** or **Clock out**.",
    needs: ["You have a PIN. A manager can set one."],
    parts: [
      {
        heading: "Clock in",
        steps: [
          "If the POS is unlocked, press **Lock** at the top right.",
          "Press **Clock in or out**.",
          "Enter your own PIN and press **OK**.",
          "Press **Clock in**. The screen shows **On the clock** and the time.",
          "Press **Done**.",
        ],
      },
      {
        heading: "Clock out",
        steps: [
          "On the locked POS, press **Clock in or out**, enter your PIN and press **OK**.",
          "Press **Clock out**.",
          "If it asks for **Cash tips this shift**, enter the cash you keep. Card tips are already counted.",
          "Press **Clock out with** and the amount, or **Clock out, no tips**.",
          "Check that it says **Clocked out**, then press **Done**.",
        ],
      },
      {
        heading: "Good to know",
        points: [
          "Clocking in doesn't unlock the POS, and unlocking it doesn't clock you in.",
          "Kitchen staff clock in on the POS too. The KDS has no time clock.",
          "You can clock in and out without internet. The time is saved and sent later.",
          "Wrong time? Ask a manager to fix it on the time sheet.",
        ],
      },
    ],
    words: [
      "punch in",
      "punch out",
      "time clock",
      "timeclock",
      "start shift",
      "end shift",
      "clockin",
      "check in for work",
      "attendance",
      "tips",
    ],
    related: [
      "forgot-to-clock-out",
      "unlock-the-pos",
      "set-or-change-a-pin",
      "time-sheets",
    ],
  },
  {
    slug: "forgot-to-clock-out",
    title: "I forgot to clock out. What do I do?",
    topic: "clock",
    readers: ["staff", "manager"],
    place: "POS",
    answer:
      "Clock in as usual for your next shift, and tell a manager when you left. Only a manager can add the missing time.",
    parts: [
      {
        heading: "If you forgot",
        steps: [
          "On the locked POS, press **Clock in or out**, enter your PIN and press **OK**.",
          "If it says **No clock-out**, press **Clock in** to start your new shift.",
          "Tell a manager the day and the time you left.",
        ],
      },
      {
        heading: "If you remember the same day",
        points: [
          "If you're still at work, press **Clock out** now.",
          "If you already left, don't clock out later. The time would be wrong. Tell a manager when you left.",
        ],
      },
      {
        heading: "For the manager",
        steps: [
          "In the admin, open **Time sheets**. Shifts without a clock-out are under **Needs review**.",
          "Press **Fix** beside the shift, enter the time under **Clocked out** and a reason, then press **Save**.",
        ],
      },
    ],
    words: [
      "missed punch",
      "missing clock out",
      "wrong hours",
      "fix time",
      "correct",
      "edit shift",
      "timesheet",
      "forgot to punch out",
      "still clocked in",
    ],
    related: ["clock-in-and-out", "time-sheets", "set-or-change-a-pin"],
  },
];
