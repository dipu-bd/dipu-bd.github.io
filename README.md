# dipu-bd.github.io

Portfolio of **Sudipto Chandra**, Senior Software Engineer. Live at https://dipu-bd.github.io/

Built with [Astro](https://astro.build) (static output, no client framework) and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Name, headline, contact links, booking link, résumé path, photo | `src/data/site.ts` → `profile` |
| Headline numbers, skills, contests, education, open-source org blurbs | `src/data/site.ts` |
| Case studies (one page each at `/work/<file-name>/`) | `src/content/work/*.md` |
| Jobs for the experience timeline | `src/content/experience/*.md` |
| Open-source projects, grouped by `org` | `src/content/oss/*.md` |
| Photo, résumé PDF, favicon, social preview image | `public/` |
| Colours, fonts, shared styles | `src/styles/global.css` |
| Live GitHub and pub.dev numbers | `src/scripts/interactions.ts` |
| Career branches (filter chips, graph colours) | `src/data/site.ts` → `branches` |

Field rules for every content file are in `src/content.config.ts`, so a typo fails the build instead of shipping.

### Add a case study

Create `src/content/work/my-project.md`:

```md
---
title: My project
summary: One sentence with the outcome.
company: Acme
role: Senior Software Engineer
period: 2025 – now
sector: SaaS
sectorKind: private   # private | public | finance | media
stack: [React, TypeScript]
logline: "One plain sentence for the career log on the home page."
branch: group.one     # an id from src/data/site.ts → branches
order: 7
---

## Context
...
```

`featured: false` keeps it off the home page but still builds its page. Entries in the career log are sorted newest first by `period`.

Headline numbers must be publicly verifiable: put them in a `proof` box that links to the source (see `src/pages/index.astro`). Keep employer-only metrics in the case-study text.

## Deploy setup (once)

Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
