# Security policy

## Supported versions

This project is pre-1.0. **Only the `main` branch is supported.** Older commits and unreleased branches do not receive security fixes.

## Reporting a vulnerability

Please report suspected vulnerabilities to **Hello@Braddcorp.com**. Do not open a public issue for an unpatched vulnerability. Include steps to reproduce and the affected version, and never include real secrets in a report. We aim to acknowledge reports within 7 days (best effort).

## Threat model (summary)

This repository is a **static documentation site** (Astro Starlight built to `dist/`, hosted on Cloudflare Pages). It has no application database, no login, and no Pages Functions in the template.

- **Pages are public if the URL is public.** The default `noindex` robots meta, `robots.txt`, and `X-Robots-Tag` headers only ask search engines not to list the site. They are not access control. Anyone with the link can read the pages. Put Cloudflare Access (or another authenticating proxy) in front of confidential docs.
- **Markdown is the content.** Do not put secrets, API tokens, passwords, private keys, personal data, or internal hostnames that should stay private into `src/content/docs/` or `public/`.

## What this project does

- Builds static HTML from Markdown/MDX and deploys the `dist/` folder to Cloudflare Pages.
- Ships with search-engine exclusion headers as a default for unlisted or internal docs.

## What it does not do

- It does not authenticate readers.
- It does not encrypt content beyond what Cloudflare provides for a public Pages project.
- It does not include a server-side API or secrets store.

## Operator hygiene

- Never commit `CLOUDFLARE_API_TOKEN`, account ids, or other credentials. Put them in the environment or in GitHub Actions secrets. This repo’s Wrangler config has no account id on purpose.
- Keep `.env` files and `.wrangler/` out of git (they are gitignored).
- Change the default `docs-site` project name in `wrangler.toml` and `package.json` before you deploy, and do not point a deploy at a Pages project you do not intend to overwrite.
- If you turn the site into something that handles secrets or personal data, revisit this policy before you publish it.
- Run a secret scanner (for example gitleaks or trufflehog) over your fork before you make it public.
