import { expect, test } from "@playwright/test";
import { ARTICLES, articlePath } from "../src/content/articles.ts";
import { SITE_NAME, SOCIAL_IMAGE_ALT } from "../src/content/site.ts";

const PAGES = [
  ["/", `Online ordering on your own website, no commission · ${SITE_NAME}`],
  ["/pricing", `Restaurant online ordering prices · ${SITE_NAME}`],
  ["/demo", `Book a demo of restaurant online ordering · ${SITE_NAME}`],
  ["/demo/booked", `Demo booked · ${SITE_NAME}`],
  [
    "/commission-calculator",
    `Delivery app commission calculator for restaurants · ${SITE_NAME}`,
  ],
  ["/blog", `Guides for restaurant owners · ${SITE_NAME}`],
  ["/help", `Help center for restaurant staff and owners · ${SITE_NAME}`],
  ["/about", `About ${SITE_NAME}, online ordering for restaurants`],
  ["/contact", `Contact ${SITE_NAME}`],
  ["/privacy", `Privacy Policy · ${SITE_NAME}`],
  ["/terms", `Terms and Conditions · ${SITE_NAME}`],
  ["/partner-terms", `Partner Terms and Conditions · ${SITE_NAME}`],
  // A long title goes without the name, so the start is what counts.
  ...Object.values(ARTICLES).map(
    (article) =>
      [articlePath(article), new RegExp(`^${article.title}`)] as const,
  ),
] as const;

test.beforeEach(({ isMobile }) => {
  test.skip(isMobile, "tags and files are the same at every width");
});

test("each page has its own title, description and social tags", async ({
  page,
}) => {
  const seen = new Set<string>();
  for (const [path, title] of PAGES) {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(description?.length).toBeGreaterThan(40);
    seen.add(`${await page.title()}|${description}`);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      title,
    );
    await expect(
      page.locator('meta[property="og:description"]'),
    ).toHaveAttribute("content", description as string);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${path === "/" ? "" : path}/?$`),
    );
    // Passed on in a message, every page shows one picture, and it exists.
    for (const tag of ['property="og:image"', 'name="twitter:image"']) {
      const picture = page.locator(`meta[${tag}]`);
      await expect(picture).toHaveCount(1);
      const address = (await picture.getAttribute("content")) as string;
      expect((await page.request.get(new URL(address).pathname)).status()).toBe(
        200,
      );
    }
  }
  expect(seen.size).toBe(PAGES.length);
});

test("the social image and the icons are real files of the right size", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect(image).toBeTruthy();
  const response = await request.get(
    new URL(image as string).pathname + new URL(image as string).search,
  );
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/png");
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
    "content",
    "1200",
  );
  await expect(
    page.locator('meta[property="og:image:height"]'),
  ).toHaveAttribute("content", "630");
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    "content",
    SOCIAL_IMAGE_ALT,
  );

  for (const selector of ['link[rel="icon"]', 'link[rel="apple-touch-icon"]']) {
    const href = await page.locator(selector).first().getAttribute("href");
    expect((await request.get(href as string)).status()).toBe(200);
  }
});

test("the sitemap lists every page but the booked page", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => new URL(match[1]).pathname,
  );
  // The help center's articles are checked with the articles themselves.
  const help = paths.filter((path) => path.startsWith("/help/"));
  expect(help.length).toBeGreaterThan(100);
  expect(paths.filter((path) => !help.includes(path))).toEqual(
    PAGES.map(([path]) => path).filter((path) => path !== "/demo/booked"),
  );
  // Every address in the sitemap opens.
  for (const path of paths)
    expect((await request.get(path)).status()).toBe(200);
});

test("until launch, search engines are told to stay out", async ({
  page,
  request,
}) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/User-Agent: \*\s+Disallow: \/\s*$/i);
  // The file for programs that answer questions comes with the same switch.
  expect((await request.get("/llms.txt")).status()).toBe(404);
  for (const [path] of PAGES) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
});

test("a page that is not there says so in its title and has no address of its own", async ({
  page,
}) => {
  await page.goto("/no-such-page");
  await expect(page).toHaveTitle(`Page not found · ${SITE_NAME}`);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});
