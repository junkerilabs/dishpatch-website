# dishpatch-website

The marketing site for Heyord: home, pricing and book a demo. The repository,
the package and names in the code keep the platform's older name, Dishpatch. It
is a static Next.js site: `npm run build` writes every page to `out/`, and nothing needs a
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
npx playwright install chromium firefox webkit   # once
npm run check
```

`check` runs, in order, and stops at the first failure:

1. Biome (lint and format) and the TypeScript type check.
2. The unit and component tests.
3. The production build.
4. The link check: no page links to a page, file or `#anchor` that is not there, or to another site.
5. The browser tests against the built site, each with an accessibility scan (WCAG 2.2 AA):
   - Chrome's engine at desktop (1280 px) and phone (390 px) size.
   - Firefox's engine, and Safari's engine at desktop and iPhone size.
   - Every page at 360, 390, 768, 1280 and 1920 px: nothing runs off the side.
   - Every page with the keyboard alone, and with script switched off.
6. `npm run check:speed`: Lighthouse on each page as a phone on a slow connection. A page fails under 95 for speed, under 100 for accessibility or good practice, when a check for search fails, or when its main content takes 2 seconds or more to show.
7. `npm audit`.

In Safari the tests move between controls with Option+Tab, which is Safari's own key for that. Plain Tab stops only at text boxes there unless the user changes a setting.

Product pictures are real screenshots of the storefront and its admin with made-up restaurants. `npm run shots` takes all of them again; [docs/shots.md](docs/shots.md) says what it needs, what is made up and where each food photo comes from. They are WebP files in four widths, made by `scripts/make-shots.sh` (needs `brew install webp`).

The photo at the top of the home page is a stock photo; [docs/photos.md](docs/photos.md) has its source and license.

## What is where

- `src/app`: the pages.
- `src/lib/pricing.ts`: every price and every sum worked out from one, in whole
  cents. Pages never type a price; a test fails if one does.
- `src/content/site.ts`: the platform's name, written there and nowhere else,
  and the header and footer links. After changing the name, run
  `node scripts/make-social-image.ts` and `npm run claims`. A link goes in only when
  its page exists.
- `scripts/serve.ts`: a plain static file server for `out/`, used by the browser
  tests and `npm run preview`.
- `e2e`: the browser tests.
- `Dockerfile` and `deploy`: the staging container, see "Staging".

## Settings worth knowing

- `.npmrc`: exact versions only, and a peer or Node version conflict stops the
  install.
- `package.json` `allowScripts`: esbuild's install script is not allowed to run.
  Nothing here needs it.
- Ports: 4321 for development and 4322 for the built site (`DEV_PORT=4329 npm run check` when another copy holds 4321), so this project can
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

## Online: heyord.com

The public site is a Cloudflare Worker that only serves the files in `out/`
(`wrangler.jsonc`, and `public/_headers` for the headers). It runs no code of
ours, so nothing there can break but the files. Cloudflare builds it from
`main` after every merge.

In Cloudflare, Workers & Pages, Create, Import a repository:

| Setting                   | Value                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------- |
| Repository                | `junkerilabs/dishpatch-website`                                                       |
| Project name              | `heyord-website`                                                                      |
| Production branch         | `main`                                                                                |
| Build command             | `NEXT_PUBLIC_SITE_URL=https://heyord.com NEXT_PUBLIC_ALLOW_SEARCH=true npm run build` |
| Deploy command            | `npx wrangler deploy`                                                                 |
| Builds for other branches | off                                                                                   |

The first deploy puts the site on `heyord.com` and `www.heyord.com` and makes
both DNS records and certificates: the two names must not have a record yet.
Then add Cloudflare's "Redirect from WWW to root" rule. To go back to an earlier
version: the Worker, Deployments, Rollback.

Book a demo cannot send a booking yet, so its page says so and shows no form.
To let owners write instead, set `CONTACT_EMAIL` in `src/content/site.ts`.

Search engines are let in since January 1, 2027. To keep them out again, take
`NEXT_PUBLIC_ALLOW_SEARCH=true` out of the build command and build again.

To see it as Cloudflare serves it: `npm run build`, then
`npx wrangler dev`. Wrangler is in the lockfile, so both commands run the same version.

## Staging

Staging is one container on the same server as the backend: nginx with the
built pages, and nothing else. It calls no backend and holds no secret. It is
built on the server from a checkout of this repository, and nothing here
deploys by itself: every step below is a command you run on the server.

An image built this way always keeps search engines out, so the claims that are
still waiting do not stop it. Book a demo shows its page but takes no booking,
as on any built site.

The server needs Docker with the compose plugin and git. Its Cloudflare tunnel
(or a web server) holds the certificate.

**First time**

1. Clone this repository on the server and go into it.
2. `cp deploy/.env.example deploy/.env`, then set `WEBSITE_URL` to the site's
   `https://` address and `WEBSITE_PORT` to a free port.
3. `sh deploy/deploy.sh`. It builds the image from the checked-out commit,
   starts it, and waits until a page answers.
4. Send the address to `http://127.0.0.1:<WEBSITE_PORT>`. In a Cloudflare
   tunnel's `config.yml` that is one entry above the last, catch-all one:

   ```yaml
   - hostname: website.staging.example.test
     service: http://127.0.0.1:3300
   ```

   For Caddy it is
   `website.staging.example.test { reverse_proxy 127.0.0.1:3300 }`.
   The container listens on loopback only, so nothing reaches it any other way.
5. Point the address's DNS at the tunnel or the server.

**Update**

```sh
git pull
```

```sh
sh deploy/deploy.sh
```

If the new container does not come up healthy, the script starts the previous
image again and exits with an error. `deploy/deploys.log` keeps one line for
each deploy.

**Go back**

```sh
sh deploy/deploy.sh rollback
```

## Launch settings

Two settings, read at build time.

- `NEXT_PUBLIC_SITE_URL`: the site's address, such as `https://www.example.com`.
  It goes into the sitemap, the canonical links and the social tags.
  Nothing in the code has one typed in. Cloudflare's build fails without it.
- `NEXT_PUBLIC_ALLOW_SEARCH=true`: lets search engines in. Without it,
  `robots.txt` turns every crawler away and every page says `noindex`. The
  build refuses this setting when the site's address is missing.

The same setting adds `/llms.txt` (`src/content/llms.ts`), which tells programs
that answer questions what the site is, and names in `robots.txt` the crawlers
that find pages for ChatGPT and Claude (`ANSWER_CRAWLERS` in
`src/content/pages.ts`). When a page's content changes, change its `updated` day
there too: the sitemap gives it.

`node scripts/make-social-image.ts` draws the social preview image and the
touch icon again, for when the headline changes.

## What the site claims

`src/content/claims.ts` lists every sentence on the site. A sentence that says what the platform does, costs or promises is a claim, and each claim has a status and where it was checked:

- **true**: checked, and it holds.
- **changed**: it did not hold as first written, and the site now says what does.
- **waiting**: not true yet, or not checked.

`docs/claims.md` is the same list, written out to read. Run `npm run claims` after changing the list.

A test reads every page and fails when a sentence is on the site and not in the list, or in the list and no longer on the site. So a new claim cannot be added without a source.

A waiting claim stops a launch build: with `NEXT_PUBLIC_ALLOW_SEARCH=true` the build fails until each waiting claim is true, reworded, or has `allowedAtLaunch: true` set by Manish.
