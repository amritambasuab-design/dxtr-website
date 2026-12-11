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

| Placeholder                                                  | Where used                                        | Status               |
| ------------------------------------------------------------ | ------------------------------------------------- | -------------------- |
| `[CONTACT EMAIL]`                                            | Form error message, footer, Contact               | Needed               |
| `[RESPONSE TIME]`                                            | Form success message, Consultation, Accessibility | Needed               |
| `[CONTACT PHONE]`                                            | Footer, Contact                                   | Needed               |
| `[LINKEDIN URL]`                                             | Footer social link                                | Needed               |
| `[CAREERS EMAIL]`                                            | Careers empty states, role pages                  | Needed               |
| `[REGISTERED COMPANY NAME]`, `[CIN]`, `[REGISTERED ADDRESS]` | Footer legal line, Privacy, Terms                 | Needed               |
| `[EFFECTIVE DATE]`                                           | All legal pages                                   | Set at publication   |
| `[CITY]` (jurisdiction)                                      | Terms: governing law                              | Confirm with counsel |
| Domain                                                       | `NEXT_PUBLIC_SITE_URL`, canonical URLs            | Needed               |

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

These pages are built with placeholder or template text and must not go live until reviewed.

| Page                               | Reviewer                                     | Reason                                                                            |
| ---------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------- |
| Legal and Intellectual Property    | Client's legal adviser / affiliated law firm | Bar Council of India rules on advertising and solicitation                        |
| Accounting, Tax and Bookkeeping    | Client's Chartered Accountant adviser        | ICAI advertising restrictions; no implication that DXTR performs statutory audits |
| Compliance and Company Secretarial | Client's Company Secretary adviser           | ICSI advertising restrictions                                                     |
| Privacy Policy, Cookie Policy      | Client's legal adviser                       | Drafts structured on DPDP Act 2023 and DPDP Rules 2025, GDPR-aware                |
| Terms of Use, Disclaimer           | Client's legal adviser                       | Drafts                                                                            |

## Page content placeholders (pages phase)

| Placeholder                                                                          | Where used                                               | Notes                                                              |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------ |
| `[AFFILIATED LAW FIRM]`, `[LEGAL COPY: ...]`                                         | /services/legal-and-ip, Disclaimer                       | Copy to come from the law firm itself (Bar Council of India rules) |
| `[PARTNER CA FIRM]`                                                                  | /services/accounting-and-tax, Disclaimer                 | ICAI-qualified firm that delivers reserved work                    |
| `[PARTNER CS FIRM]`                                                                  | /services/compliance-and-company-secretarial, Disclaimer | ICSI-qualified firm that delivers reserved work                    |
| `[CLIENT EVIDENCE: ...]`                                                             | Home (Why DXTR), Who we serve                            | Only with written client permission; nothing invented              |
| `[COMPANY STORY: ...]`                                                               | About                                                    | To be written by DXTR                                              |
| `[LEADERSHIP: ...]`, `[NAME]`, `[ROLE]`, portrait slots                              | About                                                    | Names, roles, photos, short biographies                            |
| Stage durations                                                                      | India Entry Journey                                      | Shown only once DXTR confirms them                                 |
| Sectors served                                                                       | Who we serve                                             | Only sectors with real client experience                           |
| First consultation free or paid                                                      | Book a consultation                                      | Confirm                                                            |
| Equal opportunity statement                                                          | Careers                                                  | Confirm with HR                                                    |
| `[GRIEVANCE OFFICER NAME]`, `[GRIEVANCE OFFICER EMAIL]`, `[RESPONSE PERIOD]`         | Privacy                                                  | Required under the DPDP Act and Rules                              |
| `[HOSTING PROVIDER]`, `[EMAIL PROVIDER]`, countries of processing, retention periods | Privacy                                                  | List actual processors and periods                                 |
| Consent Manager                                                                      | Privacy                                                  | Confirm whether a registered Consent Manager will be used          |
| Embedded video                                                                       | Cookies                                                  | Confirm whether YouTube or Vimeo embeds are used                   |
| Accessibility audit findings                                                         | Accessibility                                            | Update after an independent audit                                  |

## Open question for the affiliated law firm

Whether the Legal and IP service page should sit behind a click-through acknowledgement ("I am seeking this information of my own accord"), as many Indian law-firm websites use. The disclaimer wording is drafted; the gate itself is not built yet.
