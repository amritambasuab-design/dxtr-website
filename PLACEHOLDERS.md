# Placeholders and items needing client input

Every placeholder on the site is written as `[TYPE: description]` and rendered with the
`<Placeholder>` or `<ImageSlot>` component, so it is visible on screen. This file is updated in
every phase. Nothing below may ship as-is.

## Decisions needed

| Item                             | Where                              | Status                                  |
| -------------------------------- | ---------------------------------- | --------------------------------------- |
| Accent colour: amber or teal     | /styleguide, `NEXT_PUBLIC_ACCENT`  | Awaiting client choice                  |
| Logo files (SVG, light and dark) | Header, footer, favicon, OG images | Not supplied: placeholder wordmark used |

## Brand and contact details

| Placeholder       | Where used                             | Status |
| ----------------- | -------------------------------------- | ------ |
| `[CONTACT EMAIL]` | Form error message, footer, Contact    | Needed |
| `[RESPONSE TIME]` | Form success message                   | Needed |
| Domain            | `NEXT_PUBLIC_SITE_URL`, canonical URLs | Needed |

## Content placeholders (design system phase)

| Placeholder                          | Where used            | Notes                               |
| ------------------------------------ | --------------------- | ----------------------------------- |
| `[STAT: entities incorporated]`      | /styleguide (demo)    | No statistics will be invented      |
| `[STAT: countries served]`           | /styleguide (demo)    |                                     |
| `[TIMELINE: typical incorporation]`  | /styleguide FAQ demo  |                                     |
| `[LEADER NAME, TITLE]`               | /styleguide (demo)    |                                     |
| `[DEMO POST TITLE]`, `[AUTHOR NAME]` | /styleguide card demo | Replaced by Wix Blog data           |
| `[PHOTO: ...]` image slots           | /styleguide           | Real photography to be commissioned |

## Sample data (data layer phase)

Shown only while `WIX_CLIENT_ID` is empty. Replaced automatically once Wix is connected.
Demo blog posts are titled `[DEMO]`, carry a "not advice" notice and are set to `noindex`.

| Placeholder                                                | Where used       | Replaced by                  |
| ---------------------------------------------------------- | ---------------- | ---------------------------- |
| `[DEMO]` posts (6), categories, tags                       | Insights pages   | Wix Blog                     |
| `[AUTHOR TITLE]`                                           | Demo author      | Wix member profile           |
| `[DEMO ROLE] ...`, `[CAREERS EMAIL]`                       | Careers          | `JobOpenings` collection     |
| `[OFFICE NAME]`, `[CITY]`, `[ADDRESS LINE ...]`, `[PHONE]` | Contact, footer  | `OfficeLocations` collection |
| `[PARTNER LOGO n]`, `[ACCREDITATION n]`                    | Home trust strip | `PartnerLogos` collection    |

## Wix setup items to confirm

| Item                                  | Notes                                                  |
| ------------------------------------- | ------------------------------------------------------ |
| API key location and permission names | See WIX_SETUP.md section 3                             |
| Form ID location in the Wix dashboard | See WIX_SETUP.md section 5                             |
| `services_of_interest` field type     | Must accept a list of values                           |
| Webhook custom app                    | Confirm the headless site can subscribe to Blog events |

## Pages needing professional review before launch

Listed now so it is not missed; the pages are built in Phase 4.

| Page                               | Reviewer                                     | Reason                                                                            |
| ---------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------- |
| Legal and Intellectual Property    | Client's legal adviser / affiliated law firm | Bar Council of India rules on advertising and solicitation                        |
| Accounting, Tax and Bookkeeping    | Client's Chartered Accountant adviser        | ICAI advertising restrictions; no implication that DXTR performs statutory audits |
| Compliance and Company Secretarial | Client's Company Secretary adviser           | ICSI advertising restrictions                                                     |
| Privacy Policy, Cookie Policy      | Client's legal adviser                       | Drafts structured on DPDP Act 2023 and DPDP Rules 2025, GDPR-aware                |
| Terms of Use, Disclaimer           | Client's legal adviser                       | Drafts                                                                            |
