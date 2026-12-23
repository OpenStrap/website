# openstrap.org

The website for [OpenStrap](https://github.com/OpenStrap/edge), a health app for your wearables.

React, Vite and a small Cloudflare Worker (`worker/index.js`) that sets link previews per page, builds the sitemap and counts outbound clicks. Blog posts come from Ghost's Content API.

## Run it

```sh
npm install
npm run dev
```

The blog needs a Ghost site: copy `.env.example` to `.env.local` and fill it in.

## Deploy

```sh
npm run deploy
```

`wrangler.jsonc` points at our domains, our D1 database and our Ghost blog. Change those before deploying your own copy. The click counter expects a D1 table:

```sql
CREATE TABLE events (ts INTEGER, kind TEXT, label TEXT, ref TEXT, utm_source TEXT, utm_medium TEXT, utm_campaign TEXT, country TEXT, bot INTEGER);
```

## Editing content

- Science page: every method must match what the app computes in [OpenStrap/analytics](https://github.com/OpenStrap/analytics), and every paper in `src/refs.ts` must be cited there.
- Community numbers are refreshed daily by a GitHub Action (`npm run community`).

## Licence

The code is [AGPL-3.0](LICENSE). The OpenStrap name, logo and the photos and artwork under `src/assets` and `public` are not covered by it. Contributor avatars belong to their owners.
