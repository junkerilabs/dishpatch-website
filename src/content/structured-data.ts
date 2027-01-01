import {
  LATER_MONTHLY_CENTS,
  ORDER_FEE_CENTS,
  PLAN_CENTS,
  PLAN_NAMES,
  SETUP_CENTS,
} from "@/lib/pricing";
import type { Article } from "./articles";
import { articlePath } from "./articles";
import { PAGES, type PageId } from "./pages";
import { CONTACT_EMAIL, SITE_NAME, TAGLINE } from "./site";
import { LOCAL_SITE_URL, siteUrl } from "./site-settings";

const address = (path = "") => `${siteUrl() ?? LOCAL_SITE_URL}${path}`;

const organization = () => ({
  "@type": "Organization",
  "@id": address("/#organization"),
  name: SITE_NAME,
  url: address("/"),
  logo: address("/apple-icon.png"),
  email: CONTACT_EMAIL,
  description: TAGLINE,
});

/** Who the site belongs to, on the home page. */
export const siteData = () => ({
  "@graph": [
    organization(),
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: address("/"),
      publisher: { "@id": address("/#organization") },
    },
  ],
});

/** The way from the home page to this one. */
export const trailData = (steps: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: address(path),
  })),
});

/** An article and the way to it. Its author is the company: no person is named. */
export const articleData = (article: Article) => ({
  "@graph": [
    {
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.updated,
      image: address(`${articlePath(article)}/opengraph-image.png`),
      mainEntityOfPage: address(articlePath(article)),
      author: organization(),
      publisher: organization(),
    },
    trailData([
      { name: "Blog", path: "/blog" },
      { name: article.title, path: articlePath(article) },
    ]),
  ],
});

/** The way from the home page to one of the pages. */
export const pageData = (id: PageId, name: string) =>
  trailData([
    { name: SITE_NAME, path: "/" },
    { name, path: PAGES[id].path },
  ]);

const dollars = (cents: number) => (cents / 100).toFixed(2);

/** What it costs, on the pricing page: the plans as the page lists them. */
export const pricingData = () => {
  const offer = (name: string, prices: Record<string, unknown>[]) => ({
    "@type": "Offer",
    name,
    url: address(PAGES.pricing.path),
    priceCurrency: "USD",
    priceSpecification: prices.map((spec) => ({
      "@type": "UnitPriceSpecification",
      priceCurrency: "USD",
      ...spec,
    })),
  });
  return {
    "@graph": [
      {
        "@type": "Product",
        "@id": address("/pricing#product"),
        name: SITE_NAME,
        description: PAGES.home.description,
        image: address("/opengraph-image.png"),
        brand: { "@type": "Brand", name: SITE_NAME },
        offers: [
          offer(PLAN_NAMES.payPerOrder, [
            { name: "Set-up, once", price: dollars(SETUP_CENTS.payPerOrder) },
            {
              name: "Service fee on a card order, paid by the guest",
              price: dollars(ORDER_FEE_CENTS),
              unitText: "card order",
            },
          ]),
          offer(PLAN_NAMES.monthly, [
            {
              name:
                LATER_MONTHLY_CENTS === null
                  ? "A month, for one location"
                  : "A month, for one location, as an early adopter",
              price: dollars(PLAN_CENTS.monthly),
              unitText: "month",
              referenceQuantity: {
                "@type": "QuantitativeValue",
                value: 1,
                unitCode: "MON",
              },
            },
          ]),
        ],
      },
      pageData("pricing", "Pricing"),
    ],
  };
};
