# Cloudflare Pages Docs Template

A ready-to-fork [Astro](https://astro.build) + [Starlight](https://starlight.astro.build) documentation site for [Cloudflare Pages](https://developers.cloudflare.com/pages/).

Fork it (or use it as a GitHub template), replace the placeholder pages, and publish with Wrangler or with Cloudflare’s Git integration. The default look is DM Sans with a blue accent, and the site ships **unlisted** (`noindex`) so internal docs are not offered to search engines. That is not access control; see [SECURITY.md](SECURITY.md).

## Quick start

```bash
git clone https://github.com/BadBraddA1/cf-pages-docs-template.git my-docs
cd my-docs
pnpm install
pnpm dev
```

Then open the local URL Starlight prints (usually `http://localhost:4321`).

## Brand it

These are the files you should edit first:

1. `package.json` — `name`, and the `--project-name` in the `deploy` script.
2. `wrangler.toml` — `name` (must match the Pages project you deploy to). **Do not add an account id.**
3. `astro.config.mjs` — `site`, `title`, `description`, and `sidebar`.
4. `src/styles/custom.css` — the three `--sl-color-accent*` tokens.
5. `src/content/docs/` — your pages. Sidebar slugs must match the file paths.
6. This README — your live URL.

Placeholder content lives under `src/content/docs/guides/`. Add a Markdown or MDX file per page.

### Make the site indexable

The template assumes unlisted or internal docs. To allow search engines to list the site:

- Remove the `robots` entry from the Starlight `head` array in `astro.config.mjs`.
- Remove or replace `public/robots.txt`.
- Remove the `X-Robots-Tag` line from `public/_headers`.
- Remove the `disableSitemap()` integration in `astro.config.mjs` if you want Starlight’s sitemap.

If the docs are confidential, put Cloudflare Access in front of the project. `noindex` alone will not keep a public URL private.

## Deploy to Cloudflare Pages

You need a Cloudflare account. Create an API token with permission to deploy Pages, and set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in your environment. Do not put those values in the repo.

Create the Pages project once (change `docs-site` to your project name):

```bash
pnpm exec wrangler pages project create docs-site --production-branch=main
```

### Option A — Wrangler (CLI)

```bash
# After you have renamed the project in wrangler.toml and package.json:
pnpm deploy
```

That runs `astro build` and `wrangler pages deploy dist`. The GitHub Action in `.github/workflows/deploy.yml` does the same on a push to `main` (and on `workflow_dispatch`) when the two secrets above are set on the repository.

### Option B — Git integration

In the Cloudflare dashboard, create a Pages project, connect this repository, and use:

| Setting | Value |
| --- | --- |
| Framework preset | Astro (or None) |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Production branch | `main` |
| Node.js version | `22` |

If you use Git integration, you can disable or delete the Wrangler workflow so two systems are not publishing the same project.

### Custom domain

Add a proxied CNAME from your hostname to `<project>.pages.dev`. Set `site` in `astro.config.mjs` to the same HTTPS origin.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Local Starlight dev server |
| `pnpm build` | Production build into `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm deploy` | Build and deploy `dist/` to Cloudflare Pages |

## License

MIT, copyright 2026 BraddCorp. See [LICENSE](LICENSE).

Report vulnerabilities to [Hello@Braddcorp.com](mailto:Hello@Braddcorp.com). See [SECURITY.md](SECURITY.md).
