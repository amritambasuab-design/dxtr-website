# DXTR Solutions website

Corporate website for DXTR Solutions: one partner for companies entering, setting up and
operating in India.

The front end is a Next.js application deployed on Vercel. Wix Headless is the backend for
the blog, CMS collections, form submissions, contacts and newsletter subscriptions.

| Document                                   | What it covers                                                 |
| ------------------------------------------ | -------------------------------------------------------------- |
| [README.md](README.md)                     | This file: architecture, local setup, deployment, operations   |
| [WIX_SETUP.md](WIX_SETUP.md)               | Step-by-step Wix configuration for the client                  |
| [PLACEHOLDERS.md](PLACEHOLDERS.md)         | Every placeholder, open decision and page needing review       |
| [INTEGRATION_PLAN.md](INTEGRATION_PLAN.md) | Phase 1 research and integration decisions (historical record) |

> **Not ready for launch yet.** The site contains clearly marked placeholders (`[LIKE THIS]`),
> demo blog posts and template legal pages. See [Before launch](#before-launch).

## Contents

- [Architecture](#architecture)
- [Hosting: why Vercel, not Wix-managed hosting](#hosting-why-vercel-not-wix-managed-hosting)
- [Run it locally](#run-it-locally)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Where content lives](#where-content-lives)
- [Publishing and caching](#publishing-and-caching)
- [Forms, consent and notifications](#forms-consent-and-notifications)
- [Security](#security)
- [Accessibility and performance](#accessibility-and-performance)
- [Testing](#testing)
- [Deploy to Vercel](#deploy-to-vercel)
- [Compliance notes](#compliance-notes)
- [Before launch](#before-launch)

## Architecture

```
Browser
  │
  ▼
Vercel ── Next.js 16 (App Router, Cache Components, TypeScript strict)
  │        ├─ Pages: Server Components, prerendered; dynamic parts stream in
  │        ├─ Server Actions: contact, consultation and newsletter forms
  │        └─ /api/revalidate: clears cached Wix data on publish
  │
  │  lib/wix/* (server only, typed, cached with "use cache" + tags)
  ▼
Wix Headless
  ├─ Wix Blog ............ posts, categories, tags, authors
  ├─ Wix CMS ............. JobOpenings, OfficeLocations, PartnerLogos
  ├─ Wix Forms ........... contact, consultation, newsletter submissions
  └─ Contacts / Email Subscriptions
```

Main choices:

- **Typed data layer.** Components never call the Wix SDK. Everything goes through
  `lib/wix/*`, which maps Wix responses to the site's own types (`lib/wix/types.ts`) and
  returns `{ status: "ok", data }` or `{ status: "error" }`. Every Wix-backed section has
  loading, empty and error states.
- **Sample data fallback.** With `WIX_CLIENT_ID` empty, the data layer serves typed sample
  data from `lib/wix/mocks/`, so the site runs before Wix is connected. Sample content is
  labelled `[DEMO]`, set to `noindex` and left out of the sitemap.
- **Two Wix clients, both server-only.** Reads use the OAuth visitor client
  (`WIX_CLIENT_ID`). Writes (form submissions, newsletter) use an API key
  (`WIX_API_KEY` + `WIX_SITE_ID`). Neither reaches the browser bundle.
- **Copy in content files.** All page copy lives in `content/*.ts`, separate from
  components, so wording changes do not touch layout code.

Stack: Next.js 16.5, React 19, TypeScript, Tailwind CSS 4 with a token layer
(`lib/design/tokens.ts`), Framer Motion (only where interaction needs it), Lucide icons,
`next/font`, `next/image`, Zod, `@wix/sdk` and app packages, `@wix/ricos` for blog post
bodies, ESLint, Prettier, Playwright and axe-core.

## Hosting: why Vercel, not Wix-managed hosting

Wix offers two headless models. In **Wix-managed headless**, Wix hosts the front end. In
**self-managed headless**, you host it yourself and call Wix APIs. This site uses the
self-managed model on Vercel.

Wix-managed hosting does not suit this site. Wix's documentation (checked 11 December 2026)
states: _"Frameworks whose server output can't run on Cloudflare Workers aren't supported."_
Only Astro has full support. Other frameworks must ship as a static build or a Cloudflare
Workers build. For this site:

- A **static export** would remove Server Actions (the forms), incremental and on-demand
  revalidation (new blog posts without a redeploy), streaming of filtered and searched
  pages, and the security headers set by the server.
- A **Cloudflare Workers build** of Next.js (via OpenNext) is the only theoretical route.
  It is untested with this site's Cache Components setup and not recommended.

The domain can stay registered wherever the client manages it, including Wix. Point its
DNS records to Vercel.

## Run it locally

Requirements: Node.js 20.9 or later (developed on Node 26), npm and Git.

```bash
npm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. With the default `.env.local` the site runs on sample data.
Form submissions are logged to the terminal instead of being sent to Wix.

To connect Wix, follow [WIX_SETUP.md](WIX_SETUP.md) and fill in the Wix values in
`.env.local`. Never commit `.env.local` or any real secret; `.gitignore` excludes it.

The living style guide is at http://localhost:3000/styleguide. It shows the colour tokens
(both accent options), typography, components, motion and a data layer diagnostic. It is
excluded from search engines.

## Scripts

| Command                | What it does                                             |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Development server on port 3000                          |
| `npm run build`        | Production build (type-checks and prerenders every page) |
| `npm run start`        | Serve the production build                               |
| `npm run lint`         | ESLint                                                   |
| `npm run typecheck`    | TypeScript, no output                                    |
| `npm run format`       | Prettier, write                                          |
| `npm run format:check` | Prettier, check only                                     |
| `npm run test:e2e`     | Playwright smoke and accessibility tests                 |

## Project structure

```
app/                     Routes (App Router). One folder per page.
  api/revalidate/        On-demand cache clearing for Wix content
  insights/              Blog: listing, [slug], category/, tag/, rss.xml
  services/              Hub and [slug] template for the 8 service pages
  sitemap.ts, robots.ts, manifest.ts, icon.svg, apple-icon.tsx, opengraph-image.tsx
components/
  ui/                    Design system primitives (Button, Card, Section, form controls…)
  layout/                Header, mega-menu, footer, page hero, breadcrumbs
  consent/               Cookie banner, settings dialog, consent-gated analytics
  forms/                 Enquiry and newsletter forms, anti-spam fields
  insights/ home/ journey/ careers/ about/ legal/ compliance/ seo/
content/                 All copy: one file per page or area (British English)
lib/
  wix/                   Data layer: client, blog, cms, forms, webhook, mocks, types
  forms/                 Zod schemas and Server Actions
  consent/               Consent cookie store and pre-paint script
  design/                Colour tokens, fonts, contrast checks
  notify/                Enquiry notifications (console, Resend, webhook)
  security/              Rate limiter
tests/                   Playwright: smoke.spec.ts, a11y.spec.ts, routes.ts
```

## Where content lives

| Content                                 | Source                                   | Edited by                     |
| --------------------------------------- | ---------------------------------------- | ----------------------------- |
| Service pages (8 pillars), FAQs         | `content/services.ts`                    | Developer (copy file)         |
| Home, About, Journey, Who we serve copy | `content/home.ts`, `content/pages.ts`    | Developer (copy file)         |
| Navigation and footer                   | `content/navigation.ts`                  | Developer                     |
| Legal pages                             | `content/legal.ts`                       | Developer, after legal review |
| Cookie banner wording                   | `content/consent.ts`                     | Developer, after legal review |
| Blog posts, categories, tags, authors   | Wix Blog                                 | DXTR team in Wix              |
| Job openings                            | Wix CMS `JobOpenings`                    | DXTR team in Wix              |
| Offices                                 | Wix CMS `OfficeLocations`                | DXTR team in Wix              |
| Partner and accreditation logos         | Wix CMS `PartnerLogos`                   | DXTR team in Wix              |
| Form submissions, subscribers           | Wix Forms, Contacts, Email Subscriptions | Read in Wix                   |

Blog SEO (title, description, image, `noindex`, canonical) comes from each post's SEO
settings in Wix. Only published posts are shown.

## Publishing and caching

Wix data is cached on the server with tags (`lib/wix/cache-tags.ts`):

| Data      | Refreshes in the background | Profile      |
| --------- | --------------------------- | ------------ |
| Blog      | every 5 minutes             | `wixContent` |
| CMS lists | every 15 minutes            | `wixCms`     |

So a post published in Wix appears within about five minutes with no action. For an
instant update, Wix calls `POST /api/revalidate`:

- **Signed Wix webhook** (custom app, recommended). The route verifies the RS256 signature
  with `WIX_WEBHOOK_PUBLIC_KEY` and clears the tags for that event.
- **Shared secret** (Zapier, n8n or manual):

  ```bash
  curl -X POST https://<domain>/api/revalidate \
    -H "Authorization: Bearer $REVALIDATE_SECRET" \
    -H "Content-Type: application/json" \
    -d '{"scope":"posts"}'      # or "cms" or "all"
  ```

Requests without a valid signature or secret get `401`. Setup steps are in
[WIX_SETUP.md section 6](WIX_SETUP.md#6-publishing-without-a-redeploy).

Rendering notes:

- Most pages are fully prerendered. Pages that read the URL (search, filters, pagination,
  consultation pre-selection) prerender everything else and stream that part.
- Blog post bodies use Wix's own Ricos viewer, so every block an editor adds in Wix
  displays correctly. Ricos uses random values while rendering, which cannot be prerendered,
  so the server sends the post's plain text and the browser swaps in the full layout. Search
  engines and readers without JavaScript still get the full text.

## Forms, consent and notifications

**Forms** (contact, consultation, newsletter) run as Server Actions
(`lib/forms/actions.ts`). Checks run in this order:

1. Honeypot field: if filled, return a silent success.
2. Rate limit: 5 submissions a minute per IP.
3. Zod validation: field errors are shown inline and focus moves to the first error.
4. Minimum fill time of 2.5 seconds: a faster valid submission gets a silent success.
5. Submit to Wix Forms, then send a notification.

Each submission stores the consent wording, its version and the page it came from. Bump
`consent.version` in `content/forms.ts` whenever the form consent wording or the Privacy
notice changes.

**Notifications** (`lib/notify`): set `NOTIFY_PROVIDER` to `console` (default), `resend`,
`webhook` or `none`. A failed notification is logged and never loses the submission,
which is already stored in Wix. Wix Forms can also email the team directly (see
WIX_SETUP.md).

**Cookie consent** (`components/consent`):

- The banner offers **Accept analytics**, **Reject analytics** and **Choose cookies** as
  buttons of equal size and style.
- Google Analytics (`NEXT_PUBLIC_GA_ID`) loads only after the visitor accepts analytics.
  Withdrawing consent disables it and deletes its cookies.
- The choice is stored in the `dxtr_consent` cookie for 180 days, with the cookie consent
  version (`consentCopy.version` in `content/consent.ts`). Bumping that version asks every
  visitor to choose again; do so when the cookie policy or the cookies used change.
- A small inline script decides before first paint whether to show the server-rendered
  banner, so it appears instantly for new visitors and never flashes for returning ones.
- **Cookie settings** in the footer and on /cookies reopens the dialog at any time.

## Security

- **Secrets** live only in server environment variables. Only variables prefixed
  `NEXT_PUBLIC_` reach the browser: the site URL, accent and GA measurement ID.
- **Headers** (`next.config.ts`): Content-Security-Policy, HSTS,
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, Referrer-Policy,
  Permissions-Policy and Cross-Origin-Opener-Policy.
- **CSP trade-off.** The policy is static and allows `'unsafe-inline'` scripts. A
  nonce-based policy would force every page to render on each request, losing the
  prerendering and caching above. If the client's security policy requires nonces, switch
  to a nonce CSP in a proxy and accept dynamic rendering.
- **Rate limiter.** It is in memory, so each Vercel serverless instance keeps its own
  count. For a strict shared limit, implement the `RateLimiter` interface in
  `lib/security/rate-limit.ts` with Upstash Redis or Vercel KV.
- **Revalidation endpoint.** Accepts a timing-safe shared secret or a verified Wix JWT,
  and clears only known cache tags.

## Accessibility and performance

Target: WCAG 2.2 AA and Lighthouse 95+.

- **Accessibility work:** keyboard support throughout, a skip link, landmarks, labelled
  forms with linked errors, visible focus, AA contrast for both accent options, and reduced
  motion respected everywhere. Scroll-in reveals use CSS scroll-driven animation, so they
  need no JavaScript.
- **Automated checks:** axe-core runs on every page at desktop and 360px widths
  (`tests/a11y.spec.ts`). These checks do not replace a manual audit with a screen reader.
- **Lighthouse** (production build, simulated mobile, local machine, December 2026):
  - Accessibility, Best Practices and SEO: 100 on all tested pages. The demo post's SEO
    score is lower only because demo posts are `noindex` on purpose.
  - Performance: 93 to 98 across pages, with medians mostly 94 to 97.
  - Largest Contentful Paint: about 0.9 to 1.2 s.
  - Local results vary by several points between runs. Re-measure on the Vercel
    production URL before sign-off.

## Testing

```bash
npx playwright install chromium   # once
npm run test:e2e
```

- **Desktop and mobile.** Tests run at 1280px and 360px. Locally they reuse
  `npm run dev` on port 3000 if it is running. With `CI=true` they build and start the
  production server on port 3100.
- **Smoke tests** (`tests/smoke.spec.ts`) cover:
  - every page: a 200 response, one h1, no horizontal overflow and no console errors;
  - the 404 page;
  - the cookie banner and the no-JavaScript case;
  - the mega-menu and mobile menu;
  - contact form validation and success;
  - consultation pre-selection and careers filters;
  - structured data, table-of-contents anchors and `noindex` on demo posts;
  - the RSS feed, sitemap and security headers.
- **Accessibility tests** (`tests/a11y.spec.ts`) run axe with the WCAG 2.2 AA rule sets.
- **Rate limit.** The contact form allows 5 submissions a minute per client, so
  back-to-back full runs on the same server can trip it. Wait a minute between runs.

## Deploy to Vercel

1. **Import the project.** Import the Git repository in Vercel. The framework preset is
   Next.js and no build settings need changing.
2. **Add environment variables** from `.env.example` for Production (and Preview if
   wanted):
   - Set `NEXT_PUBLIC_SITE_URL` to the production URL, with no trailing slash.
   - Fill in all the Wix values, `REVALIDATE_SECRET` and the notification settings.
   - Leave `ALLOW_INDEXING` unset. On Vercel only the production deployment is
     indexable, and preview deployments are blocked from search engines automatically.
3. **Connect the domain** in Vercel and update its DNS records.
4. **Allow the domain in Wix.** Add the production domain to the Wix OAuth client's
   **Allowed redirect domains** (WIX_SETUP.md section 2).
5. **Set up instant publishing** with the webhook or Zapier
   (WIX_SETUP.md section 6).
6. **Test the live site.** Publish a test post and submit the contact form, then check
   both in Wix.

On other hosts that run Node.js, use `npm run build` and `npm run start`, set
`ALLOW_INDEXING=true` on the live site only, and check that the platform supports
Next.js streaming and Server Actions.

## Compliance notes

- **No invented proof.** There are no fabricated clients, statistics or testimonials.
  Spaces for real evidence are marked `[CLIENT EVIDENCE: ...]`, to be filled only with
  written client permission.
- **Legal services** (`/services/legal-and-ip`) are described as delivered by
  `[AFFILIATED LAW FIRM]`. The copy is a placeholder until the law firm supplies factual
  wording under Bar Council of India rules, and the page carries a non-solicitation
  disclaimer.
- **Accounting, tax and company secretarial pages** name the partner CA and CS firms
  that deliver reserved work, and are flagged for review under ICAI and ICSI guidelines.
- **Privacy and cookies** are templates structured on the DPDP Act 2023 and DPDP Rules
  2025, and need legal review.
- **Writing style:** British English, no exclamation marks, no buzzwords.

## Before launch

1. **Fill every placeholder** in [PLACEHOLDERS.md](PLACEHOLDERS.md). A quick search for
   `[` followed by capital letters in `content/` finds most of them.
2. **Professional review:**
   - legal and IP copy from the affiliated law firm;
   - accounting and company secretarial pages reviewed by the partner CA and CS firms;
   - Privacy, Cookies, Terms and Disclaimer approved by counsel.
3. **Decide whether the Legal and IP page needs a click-through acknowledgement** (an open
   question for the law firm).
4. **Choose the accent colour** (`NEXT_PUBLIC_ACCENT`: `amber` or `teal`) and supply the
   final logo files.
5. **Connect Wix** (WIX_SETUP.md checklist). The demo posts, roles and offices are built
   into the code as sample data and disappear automatically once Wix is connected.
6. **Run checks on the production URL:** a manual accessibility audit with a screen
   reader, and Lighthouse.
7. **Analytics:** set `NEXT_PUBLIC_GA_ID` only after the cookie policy is approved.
