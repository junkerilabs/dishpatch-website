import type { Article } from "./articles";
import { articlePath } from "./articles";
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
