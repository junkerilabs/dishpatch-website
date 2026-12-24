# dishpatch-website

Dishpatch's own marketing site: home, pricing and book a demo. It is a static
Next.js site: `npm run build` writes every page to `out/`, and nothing needs a
server.

## Run it

Node 26.15.1 and the npm that comes with it (11.21.3) are required. npm refuses
any other version.

```sh
nvm install        # reads .nvmrc
npm ci
npm run dev        # http://localhost:4321
```

To see the built site as a static host would serve it:

```sh
npm run build
npm run preview    # http://localhost:4322
```

## Check it

```sh
npx playwright install chromium   # once
npm run check
```

`check` runs, in order: Biome (lint and format), the TypeScript type check, the
unit and component tests, the production build, the link check, the browser tests against the
built site at desktop (1280 px) and phone (390 px) size with an accessibility
scan, and `npm audit`. It stops at the first failure.

## What is where

- `src/app`: the pages.
- `src/lib/pricing.ts`: every price and every sum worked out from one, in whole
  cents. Pages never type a price; a test fails if one does.
- `src/content/site.ts`: the header and footer links. A link goes in only when
  its page exists.
- `scripts/serve.ts`: a plain static file server for `out/`, used by the browser
  tests and `npm run preview`.
- `e2e`: the browser tests.

## Settings worth knowing

- `.npmrc`: exact versions only, and a peer or Node version conflict stops the
  install.
- `package.json` `allowScripts`: esbuild's install script is not allowed to run.
  Nothing here needs it.
- Ports: 4321 for development and 4322 for the built site, so this project can
  run beside the storefront and the console.
- The versions are the ones approved in the `stack-proof` project, and the
  lockfile started from its lockfile. This site leaves out the API client, the
  data packages, Stripe and charts.

## CI

Every pull request runs the same steps as `npm run check` in GitHub Actions
(`.github/workflows/ci.yml`), and `main` only takes a pull request whose run is
green. `npm run check:links` fails the run when a page links to a page, file or
`#anchor` that is not in the built site, or to another site that is not on the
allowed list in `scripts/check-links.ts`.

## Launch settings

Two settings, read at build time. Neither is set yet.

- `NEXT_PUBLIC_SITE_URL`: the site's address, such as `https://www.example.com`.
  It goes into the sitemap, the canonical links and the social tags. The
  address is not chosen yet, so nothing in the code has one typed in.
- `NEXT_PUBLIC_ALLOW_SEARCH=true`: lets search engines in. Without it,
  `robots.txt` turns every crawler away and every page says `noindex`. The
  build refuses this setting when the site's address is missing.

`node scripts/make-social-image.ts` draws the social preview image and the
touch icon again, for when the headline changes.

## What the site claims

`src/content/claims.ts` lists every sentence on the site. A sentence that says what Dishpatch does, costs or promises is a claim, and each claim has a status and where it was checked:

- **true**: checked, and it holds.
- **changed**: it did not hold as first written, and the site now says what does.
- **waiting**: not true yet, or not checked.

`docs/claims.md` is the same list, written out to read. Run `npm run claims` after changing the list.

A test reads every page and fails when a sentence is on the site and not in the list, or in the list and no longer on the site. So a new claim cannot be added without a source.

A waiting claim stops a launch build: with `NEXT_PUBLIC_ALLOW_SEARCH=true` the build fails until each waiting claim is true, reworded, or has `allowedAtLaunch: true` set by Manish.
