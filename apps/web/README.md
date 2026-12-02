# apps/web

Public marketing site for ItsRose. Next.js 16 (App Router), React 19, HeroUI v3
and Tailwind CSS v4.

## What it contains

| Route             | Kind                                                     |
| :---------------- | :------------------------------------------------------- |
| `/`               | Landing page: API surface, integration model, plans, FAQ |
| `/api-reference`  | Interactive API reference rendered with Scalar           |
| `/openapi.json`   | Same-origin proxy of the API's public OpenAPI document   |
| `/privacy-policy` | MDX legal page                                           |
| `/terms`          | MDX legal page                                           |

## Content truth policy

Landing copy, plan details, endpoint names and code samples all live in
[`config/landing.ts`](config/landing.ts) and cite the repository source they
were derived from. Do not add a metric, logo, testimonial or claim that cannot
be traced to a real source — this site previously advertised endpoints, SDKs
and pricing that did not exist. See
[`.wiki/decisions/landing-content-truth.md`](../../.wiki/decisions/landing-content-truth.md).

## Environment

Copy `.env.example` to `.env.local` for local development:

| Variable              | Scope  | Purpose                                                                         |
| :-------------------- | :----- | :------------------------------------------------------------------------------ |
| `API_URL`             | server | Origin the `/openapi.json` proxy fetches from (default `http://localhost:3001`) |
| `NEXT_PUBLIC_API_URL` | build  | Optional public API origin used in landing-page code samples                    |

`API_URL` is read at request time, so a standalone deployment can change it
without rebuilding.

## Scripts

```bash
pnpm --filter web dev        # next dev
pnpm --filter web build      # next build (standalone output)
pnpm --filter web typecheck  # tsc --noEmit
pnpm --filter web lint       # eslint
```
