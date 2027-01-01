# The product pictures

Every picture in `public/shots` is a screenshot of the real storefront or its
admin, taken by one command:

```
npm run shots
```

It takes about five minutes. Look at each picture before committing:
`git status` shows which changed. Commit `scripts/shots/taken.json` with them.

## What it needs

- A checkout of `junkerilabs/dishpatch-storefront` beside this one, with
  `npm ci` done, and a checkout of `junkerilabs/dishpatch` (the backend). If
  they are somewhere else, say where in `.env.shots`:
  `SHOTS_STOREFRONT_DIR=…` and `SHOTS_BACKEND_DIR=…`.
- Docker running, JDK 21, and `cwebp` (`brew install webp`).
- The internet, for the food photos.
- These ports free: 8195, 8196, 8197, 3295, 5495, 1095, 1995. Each can be
  changed in `.env.shots` (`scripts/shots/settings.ts` has the names).

## What it does

1. Starts its own database, mail catcher and MQTT broker in Docker (project
   `coneeko-shots`), its own backend and its own storefront. It uses no other
   project's servers and deletes its database when it ends. It never talks to
   staging, production or Stripe.
2. Builds four made-up restaurants through the backend's own API, the way an
   operator and an owner would: Namche Kitchen, and the three sample sites
   (Tony & Dee’s, Ash & Oak, Saigon Steam).
3. Gives Namche Kitchen two months of made-up orders, members, promo codes,
   refunds and payouts, so Reports, Payments and Rewards have something to show.
4. Takes each picture in `scripts/shots/list.ts` with Playwright, saves it in
   the four widths with `scripts/make-shots.sh`, and writes a fingerprint of
   each file to `scripts/shots/taken.json`.

When a screen changes, run it again. To work on one picture:

```
npm run shots -- up                      # servers and data, left running
npm run shots -- capture admin-reports   # in another terminal, as often as needed
```

To add a picture, add it to `scripts/shots/list.ts` and use it on a page.

## What the tests check

`src/content/shots.test.tsx`, part of `npm run check`, fails when:

- a page shows a picture that is not in the script's list, or the list has one
  no page shows;
- a picture, or one of its four widths, is missing from `public/shots`, or a
  file is there that the script does not make;
- a file is not byte for byte what the last run made (`taken.json`);
- a page gives a picture a different shape from the one it is taken in;
- a sample restaurant is shown without being called a sample.

`npm run check` does not run the script itself: it needs Docker, a JDK and the
two other projects. `taken.json` is the proof of the last run, with the
storefront and backend commits it drew from.

## What is made up, and how

Nothing in a picture is real. The restaurants, people and addresses are
invented, phone numbers are in the range kept for fiction (555-0100 to
555-0199), and email addresses end in `.example`.

- **Orders** are placed through the storefront's own API, then moved back in
  time in the run's own database, because the backend has no way to place an
  order in the past. The plan is the same on every run.
- **The time in the pictures** is the last 6:40 pm on the restaurant's clock,
  so the dashboard shows a dinner rush whenever the run happens. The dates
  still follow the day of the run.
- **Card payments and payouts** come from a stand-in for Stripe
  (`scripts/shots/stripe.ts`) that answers the backend's calls with made-up
  payments, fees and payouts to "STRIPE TEST BANK". If the backend starts
  making a Stripe call the stand-in does not know, the run stops and names it.
- **Hours** are round the clock, so the sites are open whenever the run
  happens. The pictures say "Open 24 hours".
- **Delivery** is off: it needs a Google Maps key, which the run does not have.
  The pictures show pickup only.

## The food photos

The photos come from the public repository
[feedmejefferson/images](https://github.com/feedmejefferson/images), pinned to
commit `cedc596c3c67957da9fee70d96e3c004b71e8240`, which records each as Public
Domain with its page on Pexels. On 2026-12-27 each Pexels page below was opened
and showed the photo as free to use under the
[Pexels licence](https://www.pexels.com/license/), which allows use on a
commercial website without asking or naming the photographer. "On Pexels since"
is the date Pexels shows for the photo.

| Name in `photos.ts` | File in the repository | Source                              | On Pexels since |
| ------------------- | ---------------------- | ----------------------------------- | --------------- |
| momoPlatter         | 0000781.jpg            | https://www.pexels.com/photo/218769 | 2016-11-04      |
| dalBhat             | 0001758.jpg            | https://www.pexels.com/photo/674574 | 2017-11-06      |
| sekuwa              | 0000079.jpg            | https://www.pexels.com/photo/72160  | 2016-04-12      |
| mixedGrill          | 0001886.jpg            | https://www.pexels.com/photo/604660 | 2017-10-05      |
| chowMein            | 0000406.jpg            | https://www.pexels.com/photo/37352  | 2016-01-22      |
| noodleBowls         | 0000276.jpg            | https://www.pexels.com/photo/286283 | 2017-01-03      |
| lemonSoda           | 0000441.jpg            | https://www.pexels.com/photo/96620  | 2016-05-11      |
| teaKettle           | 0000472.jpg            | https://www.pexels.com/photo/230477 | 2016-11-14      |
| teaTable            | 0000806.jpg            | https://www.pexels.com/photo/229493 | 2016-11-12      |
| rocketPizza         | 0000476.jpg            | https://www.pexels.com/photo/263041 | 2016-12-21      |
| cornPizza           | 0000127.jpg            | https://www.pexels.com/photo/7658   | 2015-08-11      |
| baconBurger         | 0000008.jpg            | https://www.pexels.com/photo/70497  | 2016-04-10      |
| cheeseburger        | 0000565.jpg            | https://www.pexels.com/photo/552056 | 2017-08-08      |
| chickenSandwich     | 0000968.jpg            | https://www.pexels.com/photo/214162 | 2016-10-28      |
| clubSandwich        | 0000662.jpg            | https://www.pexels.com/photo/166676 | 2016-09-04      |
| fries               | 0000294.jpg            | https://www.pexels.com/photo/115740 | 2016-06-30      |
| friedChicken        | 0000249.jpg            | https://www.pexels.com/photo/60616  | 2016-03-15      |
| ribs                | 0000047.jpg            | https://www.pexels.com/photo/410648 | 2017-05-15      |
| grilledChicken      | 0000022.jpg            | https://www.pexels.com/photo/106343 | 2016-06-03      |
| sausages            | 0000823.jpg            | https://www.pexels.com/photo/96619  | 2016-05-11      |
| skewers             | 0000271.jpg            | https://www.pexels.com/photo/53148  | 2016-02-28      |
| spitRoast           | 0000234.jpg            | https://www.pexels.com/photo/236887 | 2016-11-20      |
| charcoalGrill       | 0000290.jpg            | https://www.pexels.com/photo/533325 | 2017-07-20      |
| riceRolls           | 0000529.jpg            | https://www.pexels.com/photo/47546  | 2016-02-16      |
| pho                 | 0000629.jpg            | https://www.pexels.com/photo/98874  | 2016-05-16      |
| grilledPork         | 0000434.jpg            | https://www.pexels.com/photo/262945 | 2016-12-21      |
| chickenRice         | 0000457.jpg            | https://www.pexels.com/photo/105588 | 2016-06-01      |
| vegetableRice       | 0000593.jpg            | https://www.pexels.com/photo/76571  | 2016-04-14      |
| hotPot              | 0001940.jpg            | https://www.pexels.com/photo/75117  | 2016-04-14      |

### Left out

The repository has these too, but their Pexels pages no longer exist, so the
licence could not be confirmed and no picture uses them. Pexels photo numbers:
357809 (dumplings), 46247, 53121, 261568, 674689, 2232, 161675, 460599, 161533,
55808, 280018.

To add a photo, confirm its licence at its source first, then add it to
`scripts/shots/photos.ts` and to the table above. A test fails when a sample
restaurant uses a photo that is not in both.

## The name in the admin pictures

The six admin pictures were taken on December 28, 2026, before the platform was
renamed. The name beside the mark at the top left was changed in the saved files
to what the renamed admin shows; nothing else in them was touched. The next
`npm run shots` replaces them.
