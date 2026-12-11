# DXTR Solutions website: Wix Headless integration plan (Phase 1, for review)

> **Historical record.** This is the Phase 1 research and plan, kept for reference. Where
> the built site differs (for example, blog post bodies are client-rendered with a
> plain-text server fallback, and headings get ids from the Ricos viewer in the browser),
> the [README](README.md) describes the current behaviour.

Researched 11 December 2026 against dev.wix.com (markdown versions of the pages) and https://www.wix.com/headless/skill.md.
"Verified" means read in the current docs. "Inferred" means a reasonable reading that I will confirm against a live Wix site before relying on it.

## 1. What the Wix agent guide (skill.md) says, and why we are not following its route

skill.md is a cold-start guide for agents building sites that Wix hosts: it provisions a new Wix site by API, installs Wix's
own Astro or static templates and uploads them to Wix hosting. It has no guidance for a self-hosted Next.js front end.
The brief's architecture (Next.js on Vercel, Wix as backend) is what Wix calls **self-managed headless**, so I followed the
self-managed headless and SDK docs instead. I will not provision a Wix site by API: the client creates the site in their own
Wix account (steps go in WIX_SETUP.md).

## 2. Packages (verified in docs)

| Package                    | Used for                                         | Import                                                                            |
| -------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------- |
| `@wix/sdk`                 | client, auth, media URL helpers                  | `createClient, OAuthStrategy, ApiKeyStrategy, media`                              |
| `@wix/blog`                | posts, categories, tags                          | `posts`, `categories`, `tags`                                                     |
| `@wix/data`                | CMS collections (jobs, offices, partner logos)   | `items` (v1.0.185+ uses the Velo-style `items.query("X").eq(...).find()` builder) |
| `@wix/forms`               | contact, consultation and newsletter submissions | `submissions`                                                                     |
| `@wix/email-subscriptions` | newsletter marketing consent                     | `emailSubscriptions`                                                              |
| `@wix/members`             | author name and photo for posts                  | `members`                                                                         |
| `@wix/ricos`               | rendering Blog rich content                      | `RicosViewer, quickStartViewerPlugins` + `@wix/ricos/css/all-plugins-viewer.css`  |

Exact versions are pinned at install time (I could not run `npm view`; see Blockers).

## 3. Authentication: two server-only clients

1. **Read client: `OAuthStrategy({ clientId })`** with a headless OAuth client ID (Dashboard > Settings > Development &
   integrations > Headless Settings). No secret is needed. Used for all public reads: blog, categories, tags, CMS.
   All reads run in Server Components during ISR, so the visitor token is minted on the server
   (`auth.generateVisitorTokens()`, valid 4 hours) and reused until expiry. **No Wix token or cookie is ever set in the
   visitor's browser.** That simplifies the Cookie Policy: there is no Wix visitor cookie to declare.
2. **Write client: `ApiKeyStrategy({ apiKey, siteId })`**, used only inside Server Actions. Docs say API keys are for
   server-side administrative calls and fail with CORS in a browser, so the key never reaches a client bundle.

**Conflict with the brief.** The brief asks for the OAuth visitor strategy throughout. For reads that works. For writes,
the docs do not say a visitor may call `createSubmission` or `upsertEmailSubscription`; Wix's own samples wrap both in
`auth.elevate(...)`, and `upsertEmailSubscription` needs the "Manage Email Subscriptions" scope. My proposal: the data
layer tries nothing clever, it uses an API key for the three write operations. The key gets only the Forms and
Email Subscriptions permissions. If, when we test against the live site, the visitor client turns out to be allowed to
submit forms, I will switch form submission to it and drop the key's Forms permission.

## 4. Where each piece of content lives

| Content                      | Wix source                      | How we read it                                                                                                                                                                                                                 |
| ---------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Blog posts                   | Wix Blog                        | `posts.queryPosts` with fieldsets `URL`, `SEO`, `RICH_CONTENT`, `CONTENT_TEXT`, `METRICS`; single post by `filter: { slug: { $eq } }` (no get-by-slug method exists)                                                           |
| Categories, tags             | Wix Blog                        | `categories.getCategoryBySlug`, `tags.getTagBySlug`, plus query methods for filters; posts filtered by `categoryIds` / `tagIds` with `$hasSome`                                                                                |
| Authors                      | Wix Members                     | `members.getMember(post.memberId)`. Members are private by default and then not returned to a visitor, so the author box falls back to "DXTR Editorial" until each writer's profile is public. Documented in the editor guide. |
| Search                       | Wix Blog                        | `title` `$contains` filter server-side; reading time from `minutesToRead`                                                                                                                                                      |
| Jobs, offices, partner logos | Wix CMS collections             | `items.query("JobOpenings")` etc. Collection read permission set to "Anyone". Schemas in WIX_SETUP.md                                                                                                                          |
| Images                       | Wix Media                       | `media.getImageUrl("wix:image://v1/...")` returns `{ url, width, height, altText }`; `next/image` remote pattern for `static.wixstatic.com`                                                                                    |
| Enquiries                    | Wix Forms                       | `submissions.createSubmission({ formId, submissions: { <field target>: value } })`                                                                                                                                             |
| Newsletter consent           | Wix Forms + Email Subscriptions | form submission records the consent text and timestamp; `upsertEmailSubscription` sets marketing status                                                                                                                        |

**Drafts are never exposed.** Verified: the Posts API returns only published posts; drafts sit in a separate Draft Posts
API that the site never calls.

## 5. Enquiries (contact, consultation, newsletter)

- The client installs **Wix Forms** and builds three forms in the dashboard whose field "targets" match our schema
  (field list in WIX_SETUP.md). Form IDs go in env vars.
- Per the Contacts docs, a form submission creates or links a **CRM contact** automatically, so we do not call the
  Contacts API separately.
- Flow: Zod validation, honeypot, rate limit (in-memory adapter, swappable for Upstash/Vercel KV) in a Server Action,
  then `createSubmission`, then the notification adapter.
- **Email notification adapter** (`lib/notify/`): interface with a `console` implementation for development and a
  `resend` or SMTP implementation selected by env. Wix Forms' own dashboard notification emails can also be switched on
  without code.
- Forms support a `captchaToken` option. Not needed now; noted for later if spam appears.

## 6. New posts without a redeploy

- Baseline: ISR with `revalidate = 300` (5 minutes) on blog pages and cache tags (`posts`, `post:<slug>`, `categories`,
  `cms:<collection>`) on every Wix fetch. This alone satisfies "appears without a redeploy".
- On-demand route `POST /api/revalidate` accepts either:
  - a shared secret (`?secret=` or header) for manual or Zapier/n8n calls, or
  - a **signed Wix webhook** (JWT verified with the public key Wix provides).

**Conflict with the brief.** The brief assumes a Wix automation can call our URL on publish. The docs only list
built-in automation actions such as emails and notifications, and for self-managed headless they say to consume events
as webhooks. Blog webhooks exist ("Post Created", "Post Updated", "Post Deleted"), but the only subscription path
documented is through a **custom app** in the Wix app dashboard (manage.wix.com > custom apps > Webhooks). Options:

1. **Recommended:** rely on 5-minute ISR, and add a free custom app with blog webhooks for instant updates. Setup in WIX_SETUP.md.
2. Use Zapier or n8n (Wix has integrations for both) to call the secret-protected route.
3. ISR only.

Inferred, to be tested: publishing a post fires "Post Created" (the Posts API only holds published posts), and editing
a published post fires "Post Updated".

## 7. Hosting

- **Vercel (default).** Domain connected in Vercel; DNS stays wherever the client manages it (Wix domains can point
  A/CNAME records to Vercel). Add the production domain under the OAuth client's "Allowed redirect domains".
- **Wix-managed headless hosting: not a fit.** Verified quote: "Frameworks whose server output can't run on Cloudflare
  Workers aren't supported." Only Astro has full support; other frameworks must be a static build or a Cloudflare Workers
  build. A static export would lose ISR, Server Actions and on-demand revalidation. The README will record this and
  mention that an OpenNext Cloudflare build is the only theoretical route, untested and not recommended.

## 8. Other points to know

- The Data Items docs state: "Wix Data APIs require the site's code editor to be enabled." The client must enable Dev Mode
  in the Wix editor once. Listed in WIX_SETUP.md.
- Wix's Next.js templates do not include a blog, so the blog layer is built from the API reference, not a template.
- `@wix/ricos` is a client component, so only the article body hydrates; everything around it stays a Server Component.
  Headings get ids for the table of contents from the Ricos document's heading nodes on the server.
- Security headers / CSP allow `static.wixstatic.com`, `video.wixstatic.com` and `www.wixapis.com`.

## 9. Environment variables (.env.example)

```
WIX_CLIENT_ID=
WIX_SITE_ID=
WIX_API_KEY=                # server only: Forms + Email Subscriptions permissions
WIX_FORM_ID_CONTACT=
WIX_FORM_ID_CONSULTATION=
WIX_FORM_ID_NEWSLETTER=
WIX_WEBHOOK_PUBLIC_KEY=     # optional, for signed blog webhooks
REVALIDATE_SECRET=
NOTIFY_PROVIDER=console     # console | resend | smtp
NOTIFY_TO=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_ID=          # loads only after consent
```

With `WIX_CLIENT_ID` empty, every data function returns typed mock data, so the site runs locally before Wix is set up.

## 10. Data layer shape

```
lib/wix/client.ts      read client (OAuth) and write client (API key), server-only
lib/wix/blog.ts        listPosts, getPostBySlug, getFeaturedPost, listCategories, getCategoryBySlug, getTagBySlug, searchPosts, getRelatedPosts
lib/wix/cms.ts         listJobs, getJobBySlug, listOffices, listPartners
lib/wix/forms.ts       submitContact, submitConsultation, subscribeNewsletter
lib/wix/media.ts       toImage(wixUri) -> { src, width, height, alt }
lib/wix/mocks/         typed fixtures (demo posts flagged as drafts in content)
lib/wix/types.ts       our own domain types; SDK types never leak into components
```

## 11. Blockers on this machine

- **Node.js is not installed** (needed: Node 22 LTS). Nothing can be installed, built, run or tested until it is.
- **Git is not installed**, so the "commit after each phase" step cannot happen yet.
