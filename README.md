# adamite-web

The website for [Adamite](https://github.com/AdamiteLinux/adamite): a landing page and docs, built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and served by Cloudflare Workers.

Every page is prerendered, so the site has no Worker script or Astro adapter. Cloudflare serves `dist/` as [static assets](https://developers.cloudflare.com/workers/static-assets/).

## Develop

```bash
pnpm install
pnpm dev       # local server (docs search only works in preview)
pnpm check     # types
pnpm preview   # production build in the Workers runtime
```

| Path | Purpose |
|------|---------|
| `src/pages/index.astro` | Landing page |
| `src/content/docs/docs/` | Docs, served at `/docs/` |
| `astro.config.mjs` | Docs sidebar and site settings |
| `public/_headers` | Security and cache headers |
| `wrangler.jsonc` | Cloudflare Workers settings |
| `registry/` | Separate Worker for `i.adamite.org` (see [Registry](#registry)) |

The docs describe the configs in the Adamite repo. When those change, update the pages here.

## Deploy

```bash
pnpm wrangler login   # once
pnpm run deploy       # "pnpm deploy" is a different, built-in command
```

To deploy on every push instead, connect the repo under **Workers & Pages** in the Cloudflare dashboard, with `pnpm build` as the build command and `pnpm wrangler deploy` as the deploy command.

Once the site has an address, set `site` in `astro.config.mjs` to turn on canonical links and the sitemap.

## Registry

`registry/` is a separate, read-only Worker that serves `ghcr.io/adamitelinux/adamite` as `i.adamite.org/adamite`. Manifests pass through it, and layers redirect to GitHub's storage. It has no secrets and only reads public images.

It deploys on its own, so site deploys don't affect it:

```bash
pnpm wrangler deploy --config registry/wrangler.jsonc
```

Don't add a DNS record for `i`. Cloudflare creates it and the certificate.
