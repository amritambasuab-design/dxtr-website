# Wix setup for the DXTR Solutions website

The website's front end runs on Vercel. Wix is the backend: blog, CMS collections, form
submissions, contacts and email subscriptions. This guide sets up the Wix side once. After
that, the DXTR team manages content from the Wix dashboard without touching code.

Until these steps are done, the site runs on clearly marked sample data.

> Menu names in the Wix dashboard change from time to time. Where a path below doesn't match
> exactly, search the dashboard for the named item. Steps marked **(verify)** could not be
> confirmed in the Wix documentation available when this guide was written.

## 1. Create the Wix site and install apps

1. Create a site in the client's Wix account (any template; its design is not used).
2. Install these apps from the Wix App Market:
   - **Wix Blog**
   - **Wix Forms**
   - **Wix CMS** (Content Manager), usually already present
3. Turn on **Dev Mode** in the Wix editor once (Dev Mode, then Turn on Dev Mode). The Wix
   Data Items API states it requires the site's code editor to be enabled.

## 2. Headless OAuth client (read access)

1. Dashboard, then **Settings**, then **Development & integrations**, then **Headless Settings**.
2. Create a headless client (OAuth app). Copy its **Client ID** into `WIX_CLIENT_ID`.
   No client secret is needed.
3. In the client's settings, under **URLs**, add the production domain (for example
   `www.example.com`) to **Allowed redirect domains**. The site does not use member login,
   so no authorisation redirect URI is required.

The site uses this client only on the server, to read published blog posts and CMS
collections as an anonymous visitor. No Wix cookie or token is ever set in a visitor's browser.

## 3. API key (form submissions and newsletter)

Form submissions and email-subscription updates are written with a server-side API key,
because Wix documents these as elevated operations.

1. Go to the **API Keys** manager in the Wix account settings **(verify location)**.
2. Create a key with access to this site only and these permissions:
   - **Wix Forms**: manage submissions (create submissions)
   - **Email Marketing / Email Subscriptions**: manage email subscriptions
3. Copy the key into `WIX_API_KEY`.
4. Copy the site ID into `WIX_SITE_ID`. It is the GUID in the dashboard URL:
   `manage.wix.com/dashboard/<SITE_ID>/...`

Store both only in Vercel environment variables. Never in code or in a client-side variable.

## 4. CMS collections

Create three collections in the CMS. Use these **collection IDs** exactly (or override them
with `WIX_COLLECTION_JOBS`, `WIX_COLLECTION_OFFICES`, `WIX_COLLECTION_PARTNERS`). Field
**keys** (not display names) must match the tables.

For each collection, set **Permissions**: _Who can view content_ = **Anyone**. Only site
admins should add, update or delete.

### 4.1 `JobOpenings`

| Field key        | Type         | Required | Notes                                                                              |
| ---------------- | ------------ | -------- | ---------------------------------------------------------------------------------- |
| `title`          | Text         | Yes      | Role title, e.g. "Senior Consultant, Market Entry"                                 |
| `slug`           | Text         | Yes      | URL part, lower case with hyphens, unique, e.g. `senior-consultant-market-entry`   |
| `jobFunction`    | Text         | Yes      | Used for the function filter, e.g. "Consulting", "Talent and hiring", "Compliance" |
| `location`       | Text         | Yes      | Used for the location filter, e.g. "Bengaluru" or "Remote (India)"                 |
| `employmentType` | Text         | Yes      | "Full-time", "Part-time", "Contract" or "Internship"                               |
| `workMode`       | Text         | No       | "On-site", "Hybrid" or "Remote"                                                    |
| `summary`        | Text         | Yes      | One or two sentences for the listing card                                          |
| `description`    | Rich Content | No       | Full role description shown on the role page                                       |
| `applyUrl`       | URL          | No       | External application link (ATS). Takes priority over email                         |
| `applyEmail`     | Text         | No       | Email address for applications if there is no `applyUrl`                           |
| `postedDate`     | Date         | No       | Used for ordering, newest first                                                    |
| `active`         | Boolean      | Yes      | Untick to hide a role without deleting it                                          |

Sample entry:

| title        | slug        | jobFunction | location | employmentType | workMode | summary            | active |
| ------------ | ----------- | ----------- | -------- | -------------- | -------- | ------------------ | ------ |
| [ROLE TITLE] | [role-slug] | Consulting  | [CITY]   | Full-time      | Hybrid   | [One-line summary] | true   |

### 4.2 `OfficeLocations`

| Field key        | Type              | Required | Notes                                   |
| ---------------- | ----------------- | -------- | --------------------------------------- |
| `name`           | Text              | Yes      | e.g. "DXTR Solutions, Bengaluru"        |
| `city`           | Text              | Yes      |                                         |
| `country`        | Text              | Yes      |                                         |
| `address`        | Text (multi-line) | Yes      | One address line per line               |
| `phone`          | Text              | No       | International format, e.g. +91 ...      |
| `email`          | Text              | No       |                                         |
| `mapUrl`         | URL               | No       | Link to a map                           |
| `isHeadquarters` | Boolean           | No       | Headquarters is listed first            |
| `order`          | Number            | No       | Sort order for the others (1, 2, 3 ...) |

### 4.3 `PartnerLogos`

| Field key | Type    | Required | Notes                                                       |
| --------- | ------- | -------- | ----------------------------------------------------------- |
| `name`    | Text    | Yes      | Used as the logo's alt text                                 |
| `kind`    | Text    | Yes      | "partner" or "accreditation"                                |
| `logo`    | Image   | Yes      | SVG or PNG on a transparent background, at least 240px wide |
| `url`     | URL     | No       | Optional link to the partner's site                         |
| `order`   | Number  | No       | Display order                                               |
| `active`  | Boolean | No       | Untick to hide                                              |

Only add partners and accreditations the client has permission to display.

## 5. Wix Forms

Create three forms in **Wix Forms**. The site submits to them by ID through the API, so
their visual design in Wix doesn't matter, but every field's **field key** (sometimes shown
as "target" or "key" in the field settings) must match exactly.

### 5.1 Contact form and 5.2 Consultation form

Create two forms with the same fields: one named "Website contact", one "Website consultation".

| Field key              | Field type                                                                  |
| ---------------------- | --------------------------------------------------------------------------- |
| `full_name`            | Short text                                                                  |
| `email`                | Email                                                                       |
| `company`              | Short text                                                                  |
| `country`              | Short text (or dropdown)                                                    |
| `services_of_interest` | Multi-select / checkboxes, or long text **(verify which accepts an array)** |
| `timeline`             | Short text                                                                  |
| `message`              | Long text                                                                   |
| `consent`              | Checkbox                                                                    |
| `consent_text`         | Long text (hidden)                                                          |
| `consent_version`      | Short text (hidden)                                                         |
| `source_page`          | Short text (hidden)                                                         |

### 5.3 Newsletter form

| Field key         | Field type          |
| ----------------- | ------------------- |
| `email`           | Email               |
| `consent`         | Checkbox            |
| `consent_text`    | Long text (hidden)  |
| `consent_version` | Short text (hidden) |
| `source_page`     | Short text (hidden) |

### Form IDs

Copy each form's ID into `WIX_FORM_ID_CONTACT`, `WIX_FORM_ID_CONSULTATION` and
`WIX_FORM_ID_NEWSLETTER` **(verify where the dashboard shows the form ID; the Wix Forms API
can also list forms and their IDs)**.

### Notifications

- In Wix Forms, turn on email notifications for each form so the team is alerted from Wix.
- Optionally, the website also sends its own alert (set `NOTIFY_PROVIDER` to `resend` or
  `webhook`; see README). A failed alert never loses an enquiry: it is already stored in Wix.

Each submission creates or updates a **contact** in Wix CRM. Newsletter sign-ups also set
the contact's marketing email status to **Subscribed**, and the exact consent wording and
version are stored on the submission.

## 6. Publishing without a redeploy

Blog and CMS content refreshes automatically: blog pages pick up changes within about five
minutes, CMS lists within about fifteen. For instant updates, choose one option.

### Option A: Wix webhooks (instant, recommended)

Wix delivers Blog events to external sites through a custom app.

1. Go to **Custom Apps** in the Wix account (`manage.wix.com/account/custom-apps`) and create
   an app, then install it on the DXTR site.
2. In the app's **Webhooks** page, subscribe to these events with callback URL
   `https://<domain>/api/revalidate`:
   - Blog: Post Created, Post Updated, Post Deleted
   - Blog: Category Created, Category Updated, Category Deleted (optional)
   - Blog: Tag Created, Tag Deleted (optional)
3. Copy the app's **public key** into `WIX_WEBHOOK_PUBLIC_KEY`.

The site verifies each webhook's signature (RS256) and clears the matching cached content.

### Option B: Zapier or n8n

Create a workflow triggered by new or updated Wix Blog posts that sends:

```
POST https://<domain>/api/revalidate
Authorization: Bearer <REVALIDATE_SECRET>
Content-Type: application/json

{ "scope": "posts" }
```

Use `{ "scope": "cms" }` after CMS changes and `{ "scope": "all" }` for everything.

### Option C: Manual

Run the same request with curl or any HTTP client when an immediate refresh is needed.

## 7. Checklist

- [ ] Wix Blog, Wix Forms and CMS installed; Dev Mode on
- [ ] Headless client created; `WIX_CLIENT_ID` set; production domain allowed
- [ ] API key created with Forms and Email Subscriptions permissions; `WIX_API_KEY`, `WIX_SITE_ID` set
- [ ] `JobOpenings`, `OfficeLocations`, `PartnerLogos` created with view permission "Anyone"
- [ ] Three forms created with matching field keys; form IDs set
- [ ] Wix Forms email notifications on
- [ ] Webhook custom app (or Zapier/n8n) set up; `REVALIDATE_SECRET` and/or `WIX_WEBHOOK_PUBLIC_KEY` set
- [ ] Test: publish a post in Wix, then confirm it appears on /insights
- [ ] Test: submit the contact form, then confirm it appears in Wix Forms submissions and Contacts
