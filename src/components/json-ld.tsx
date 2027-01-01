/**
 * Facts about a page in the form search engines read (schema.org, as JSON-LD).
 * Only what the page itself says: no ratings, no reviews, no numbers of customers.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: our own data, with "<" escaped so nothing in it can end the script.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
