# Privacy, Terms and Partner Terms

`/privacy`, `/terms` and `/partner-terms`, linked at the foot of every page with
the notice about Facebook and Google (`FOOTER_NOTICE` in `src/content/site.ts`).
Written on January 1, 2027 and not yet read by a lawyer. Change `LEGAL_UPDATED`
in `src/content/site.ts` whenever one of them changes.

## Before a restaurant accepts the Partner Terms

They name Heyord only. An agreement needs the legal name of the business that
runs it, and its address. A lawyer should also settle the limit of liability,
where a dispute goes, what part of a month is paid back when someone stops, and
how long a guest's details are kept after that.

## Before any pixel, analytics tool, calendar or form goes in

The privacy page says what the site does today: no cookies of its own,
Cloudflare Web Analytics without cookies, a demo booked by email.

1. Let visitors refuse a pixel or an advertising cookie before it is set, and
   remember their answer.
2. Change “None of these is set on this website today”, and name the tool.
3. Change “We set no cookies of our own” if that stops being true.

`src/content/legal-pages.test.tsx` and `e2e/legal-pages.spec.ts` fail when the
site starts to set a cookie or call another company and the page has not changed.
