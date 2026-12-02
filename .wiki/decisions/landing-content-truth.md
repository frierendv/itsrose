# The landing page only tells stories the repository can back

**Status:** active · **Recorded:** 2026-12-02 · **Commit:** `674da2f`

## Context

`apps/web` had grown a second, fictional product. The landing page advertised
`/v2` routes (FLUX, OCR, Whisper, SSE), a USD credit system, an `ItsRose` SDK
class and a Python client, invented latency/SLA/region telemetry, and links to
`dash.itsrose.net` / `api.itsrose.net` — none of which exist. The real product
is a metered gateway over seven upstream media and social services, with 26
public `/v1` endpoints and four Indonesian-Rupiah request-quota plans.

## Decision

- Every number, service, endpoint, plan and link on the landing page must
  trace to a source in this repository. The content lives in
  `apps/web/config/landing.ts` with the source cited next to each block.
- Blocks with no backing source were **removed**, not rewritten: the stats bar,
  latency/region matrix, fake live playground, SDK/Python tabs, fabricated
  social proof and the retention/SLA/encryption cards.
- Code samples call real endpoints (`POST /v1/audio/text_to_speech`) and print
  the real `@itsrose/api-response` envelope; key examples use the real `sk_`
  prefix.
- The reference shows the document the API actually serves:
  `apps/web/app/openapi.json` proxies `${API_URL}/openapi.json` (server-only
  env, five-minute in-memory cache, stale-on-error) and
  `apps/web/app/api-reference/route.ts` renders it with
  `@scalar/nextjs-api-reference`.
- Scalar's `ApiReference()` is a route handler that renders its own HTML
  document: it cannot share a path with a `page.tsx` and does not inherit the
  app layout. The reference therefore keeps Scalar's chrome, and the site
  navigates to it.
- The emitted OpenAPI document has neither `servers` nor `securitySchemes`, so
  both are supplied in the Scalar configuration instead of changing the public
  API contract.
- The dashboard sidebar points at the web reference through
  `config.WEB_BASE_URL`, because the dashboard has no `api-reference` route
  (the old one was deleted in `ff0467d`; the previous link was a 404).

## Consequences

- Editing a plan's price/limits or renaming a route does not update the landing
  page automatically; the content file must change in the same change set. That
  is the accepted cost of not importing the billing domain layer into the
  marketing bundle.
- Deployments must provide `API_URL`. Without it the proxy falls back to
  `http://localhost:3001` and a cold cache returns 502.
- This repository records no canonical production web origin.
  `apps/dashboard/config/site.ts` falls back to `https://itsrose.my.id` for the
  sidebar link and can be overridden with `NEXT_PUBLIC_WEB_BASE_URL` at build
  time.
