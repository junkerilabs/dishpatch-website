// Takes each picture in list.ts from the running storefront with Playwright
// and saves it as a PNG in .shots/raw, for scripts/make-shots.sh to convert.
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { type BrowserContext, chromium, type Page } from "playwright";
import { SHOTS, type Shot } from "./list.ts";
import { RESTAURANTS } from "./restaurants.ts";
import { settings, siteOrigin } from "./settings.ts";
import type { State } from "./state.ts";

const zoneOf = (slug: string) =>
  RESTAURANTS.find((restaurant) => restaurant.slug === slug)?.location.timeZone;

/** Where the raw screenshots go. */
export const rawDir = () => resolve(settings.workDir, "raw");

/** Waits until the page has stopped loading and what is on screen is drawn. */
async function settle(page: Page, name: string) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  // Every picture on screen has arrived, and none is broken.
  const broken = await page.evaluate(async () => {
    const onScreen = [...document.images].filter((image) => {
      const box = image.getBoundingClientRect();
      return (
        box.width > 0 &&
        box.bottom > 0 &&
        box.top < window.innerHeight &&
        box.right > 0 &&
        box.left < window.innerWidth
      );
    });
    await Promise.all(
      onScreen.map((image) =>
        image.complete
          ? undefined
          : new Promise((done) => {
              image.addEventListener("load", done, { once: true });
              image.addEventListener("error", done, { once: true });
              // One that never arrives is reported below, not waited for.
              setTimeout(done, 15_000);
            }),
      ),
    );
    return onScreen
      .filter((image) => image.naturalWidth === 0)
      .map((image) => image.currentSrc || image.src);
  });
  if (broken.length)
    throw new Error(
      `${name}: ${broken.length} picture(s) on the page did not load: ${broken.join(", ")}`,
    );
  // A moment for charts and fades to finish drawing.
  await page.waitForTimeout(600);
}

/**
 * Signs the owner in through the site's own API, as the sign-in page does, so
 * a change to how that page looks does not stop the pictures.
 */
async function signInOwner(
  context: BrowserContext,
  origin: string,
  owner: { ownerEmail: string; ownerPassword: string },
) {
  await context.request.get(`${origin}/api/v1/auth/csrf`);
  const cookies = await context.cookies(origin);
  const csrf = cookies.find(({ name }) => name.endsWith("XSRF-TOKEN"))?.value;
  const login = await context.request.post(`${origin}/api/v1/auth/login`, {
    headers: { "X-XSRF-TOKEN": csrf ?? "", Origin: origin },
    data: { email: owner.ownerEmail, password: owner.ownerPassword },
  });
  if (!login.ok())
    throw new Error(
      `The owner's sign-in answered ${login.status()}: ${await login.text()}`,
    );
}

/** Puts two dishes in the order, through each dish's own options dialog. */
async function fillOrder(page: Page, origin: string, state: State) {
  const dishes = state.sites["namche-kitchen"].order;
  if (!dishes?.length) throw new Error("The run recorded no dishes to order");
  for (const { itemId, choice } of dishes) {
    await page.goto(`${origin}/menu?item=${itemId}`);
    const dialog = page.getByRole("dialog");
    await dialog.getByText(choice, { exact: true }).click();
    await dialog.getByRole("button", { name: /add/i }).click();
    await dialog.waitFor({ state: "hidden" });
  }
}

async function take(page: Page, shot: Shot, origin: string) {
  const errors: string[] = [];
  const onError = (error: Error) => errors.push(error.message);
  page.on("pageerror", onError);
  await page.goto(origin + shot.path);
  if (shot.admin)
    // Signed in, and not looking at the sign-in form.
    await page
      .getByRole("link", { name: "Dashboard" })
      .first()
      .waitFor({ timeout: 20_000 })
      .catch(() => {
        throw new Error(
          `${shot.name}: the admin did not open at ${shot.path}. It may be showing the sign-in page.`,
        );
      });
  await settle(page, shot.name);
  await page.evaluate(() => window.scrollTo(0, 0));
  page.off("pageerror", onError);
  if (errors.length)
    throw new Error(
      `${shot.name}: the page had script errors: ${errors.join("; ")}`,
    );
  await page.screenshot({
    path: resolve(rawDir(), `shot-${shot.name}.png`),
    animations: "disabled",
  });
  console.log(`  ${shot.name}  ${origin}${shot.path}`);
}

/** Takes every picture, or only those named. */
export async function capture(state: State, only: string[] = []) {
  const wanted = SHOTS.filter(
    (shot) => !only.length || only.includes(shot.name),
  );
  const unknown = only.filter((name) => !SHOTS.some((s) => s.name === name));
  if (unknown.length)
    throw new Error(`No picture is called ${unknown.join(", ")}`);
  mkdirSync(rawDir(), { recursive: true });
  const browser = await chromium.launch();
  try {
    // One browser session for each kind of visitor on each site.
    const sessions = new Map<string, Page>();
    for (const shot of wanted) {
      const origin = siteOrigin(shot.site);
      const kind = `${shot.site} ${shot.admin ? "owner" : "guest"} ${shot.phone ? "phone" : "desktop"}`;
      let page = sessions.get(kind);
      if (!page) {
        const context = await browser.newContext({
          viewport: { width: shot.width, height: shot.height },
          deviceScaleFactor: shot.phone ? 2 : 1,
          isMobile: shot.phone,
          hasTouch: shot.phone,
          reducedMotion: "reduce",
          locale: "en-US",
          // As someone at the restaurant sees it: its time zone, and the
          // moment the sample orders were made around (activity.ts).
          timezoneId: zoneOf(shot.site),
        });
        if (state.shownAt)
          await context.clock.setFixedTime(
            new Date(new Date(state.shownAt).getTime() + 60_000),
          );
        if (shot.admin)
          await signInOwner(context, origin, state.sites[shot.site]);
        page = await context.newPage();
        sessions.set(kind, page);
      }
      await page.setViewportSize({ width: shot.width, height: shot.height });
      if (shot.withOrder) await fillOrder(page, origin, state);
      await take(page, shot, origin);
    }
  } finally {
    await browser.close();
  }
  return wanted;
}
