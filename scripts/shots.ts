// Takes the product pictures on the site again, from the real storefront and
// its admin with made-up restaurants. One command: `npm run shots`.
// docs/shots.md says what it needs and what it does.
//
//   npm run shots                      everything, start to finish
//   npm run shots -- up                servers and sample data, left running
//   npm run shots -- capture [name…]   pictures only, from what `up` left running
import { execFileSync } from "node:child_process";
import { seedActivity } from "./shots/activity.ts";
import { capture } from "./shots/capture.ts";
import { SHOTS } from "./shots/list.ts";
import { signInOperator } from "./shots/operator.ts";
import { writeRecord } from "./shots/record.ts";
import { NAMCHE, RESTAURANTS } from "./shots/restaurants.ts";
import { buildRestaurant, publishHome } from "./shots/seed.ts";
import {
  commitOf,
  startBackend,
  startStorefront,
  stopAll,
  stripeSecrets,
} from "./shots/servers.ts";
import { missing, settings, siteOrigin } from "./shots/settings.ts";
import { readState, type State, writeState } from "./shots/state.ts";
import { StripeStandIn } from "./shots/stripe.ts";

const [mode = "all", ...names] = process.argv.slice(2);
const clock = () => new Date().toLocaleTimeString("en-GB");

/** Starts everything and fills it with the sample restaurants. */
async function up(): Promise<State> {
  const problems = missing();
  if (problems.length) throw new Error(problems.join("\n"));
  const stripe = new StripeStandIn(stripeSecrets.connectWebhook);
  await stripe.start();
  await startBackend(RESTAURANTS.map(({ slug }) => slug));
  const operator = await signInOperator();
  const state: State = { sites: {} };
  for (const restaurant of RESTAURANTS) {
    console.log(`${clock()} Building ${restaurant.name}`);
    const built = await buildRestaurant(operator, restaurant);
    await publishHome(built);
    state.sites[restaurant.slug] = {
      locationId: built.locationId,
      ownerEmail: restaurant.owner.email,
      ownerPassword: built.ownerPassword,
    };
    if (restaurant === NAMCHE) {
      state.shownAt = (await seedActivity(built, stripe)).toISOString();
      const dish = (name: string) => built.dishes.get(name) ?? "";
      state.sites[restaurant.slug].order = [
        { itemId: dish("Dal bhat"), choice: "Medium" },
        { itemId: dish("Chicken sekuwa"), choice: "Mild" },
      ];
    }
  }
  if (stripe.unknown.length)
    throw new Error(
      `The Stripe stand-in could not answer the backend:\n  ${[...new Set(stripe.unknown)].join("\n  ")}\nThe backend's Stripe calls changed; scripts/shots/stripe.ts needs the new ones.`,
    );
  writeState(state);
  await startStorefront(RESTAURANTS[0].slug);
  return state;
}

/** Takes the pictures, converts them and notes what they were made from. */
async function takePictures(state: State) {
  console.log(`${clock()} Taking the pictures`);
  const taken = (await capture(state, names)).map(({ name }) => name);
  execFileSync("sh", ["scripts/make-shots.sh", ...taken], { stdio: "inherit" });
  writeRecord(taken, {
    storefront: commitOf(settings.storefrontDir),
    backend: commitOf(settings.backendDir),
  });
  console.log(
    `${taken.length} of ${SHOTS.length} pictures saved in public/shots. Look at each one before committing: git status shows what changed.`,
  );
}

let stopping = false;
function stop(code: number) {
  if (stopping) return;
  stopping = true;
  if (mode !== "capture") stopAll();
  process.exit(code);
}
process.on("SIGINT", () => stop(130));
process.on("SIGTERM", () => stop(143));

try {
  if (mode === "up") {
    await up();
    console.log(`${clock()} Ready. The sites, and their admins under /admin:`);
    for (const { slug } of RESTAURANTS) console.log(`  ${siteOrigin(slug)}`);
    console.log(
      "Take pictures from another terminal with: npm run shots -- capture\nCtrl-C here stops the servers and deletes the run's database.",
    );
    await new Promise(() => {});
  } else if (mode === "capture") {
    await takePictures(readState());
  } else if (mode === "all") {
    await takePictures(await up());
  } else {
    throw new Error(`Unknown: ${mode}. Use up, capture, or nothing for both.`);
  }
  stop(0);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  // Left running on request, to look at what went wrong.
  if (process.env.SHOTS_KEEP_ON_ERROR && mode === "up")
    await new Promise(() => {});
  stop(1);
}
