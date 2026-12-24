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
unit and component tests, the production build, the browser tests against the
built site at desktop (1280 px) and phone (390 px) size with an accessibility
scan, and `npm audit`. It stops at the first failure.

## What is where

- `src/app`: the pages.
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
