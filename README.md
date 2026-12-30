# annieehler.com

Annie Ehler's portfolio and blog, styled like a classic Mac desktop. Built with [Astro](https://astro.build) and [EmDash](https://github.com/emdash-cms/emdash), running on Cloudflare Workers with D1 and R2.

## Pages

| Page | Route |
|---|---|
| Home: about, skills, experience, projects | `/` |
| Blog | `/blog` |
| Post | `/blog/:slug` |
| Contact | `/contact` |
| RSS | `/rss.xml` |
| Sitemap | `/sitemap.xml` |

## Local development

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm typecheck
pnpm test
```

The admin is at http://localhost:4321/_emdash/admin. A new database gets its structure from `seed/seed.json` during setup.

## Editing content

| To change | Edit |
|---|---|
| About text, skills, résumé | Pages → Home |
| Jobs | Experience (newest start date first) |
| Projects | Projects (lowest Position first) |
| Name and tagline | Settings |
| LinkedIn, GitHub and email links | Menus → Connect |

## Deploying

```bash
pnpm exec cf auth login
pnpm run deploy
```

Before the first deployment, set the worker, database and bucket names in `cloudflare.config.ts`. See [Deploy to Cloudflare](https://docs.emdashcms.com/deployment/cloudflare/).
