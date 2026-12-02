# Continue the Crown Cleaning Solutions Project

Updated: 2026-12-02

Use this handoff if continuing the work in another coding agent or session. Read
`AGENTS.md`, `SYSTEM-DESIGN.md`, and `DEVELOPMENT-STATUS.md` first; the system
design and project instructions define the implementation constraints.

## Project

- Repository: `EYONET/DEMO`
- Stack: Next.js App Router, TypeScript, Supabase Auth/Postgres/Storage
- Current branch: `fix/next-1646-security`
- Product: Crown Cleaning Solutions business website, with a client-approved
  navy-and-gold design, CMS, staff inquiry management, and button-guided FAQ
  only. Do not add an LLM chatbot.
- Keep secrets out of Git and use synthetic data for development.

## Current decisions

- Supabase Free is the budget constraint for now. The linked project is a
  development project; the client owns the Supabase account.
- The manual Free-tier backup/restore assessment was discussed but the actual
  backup phase is paused at the user's request. No backup was created. Do not
  install backup tools or export data unless the user restarts that work and
  confirms the destination.
- The user plans to create a Vercel Hobby app under their own account for
  development/testing only and confirmed Vercel approved this use. Do not use
  that preview for the client's live business site or paid advertising.
- Use only the development Supabase project and synthetic/test data in the
  Vercel preview. Production hosting and accounts must be decided separately
  with the client.
- The user is concerned about remaining agent usage and wants to be able to
  continue with another free agent if needed.

## Current repository state

The ZIP inquiry changes, Move-In / Move-Out updates, migrations, activity-check
workflow, and this handoff were committed as `4625708` on
`fix/next-1646-security` and pushed to `origin`. The user subsequently merged
the work to `main` and deployed the development preview. The current checkout
is `main`; the Commercial, Carpet, and Car Detailing page work, plus the
Standard/Deep terminology updates, are uncommitted in
`src/components/commercial-cleaning-page.tsx`,
`src/components/carpet-cleaning-page.tsx`,
`src/components/car-detailing-page.tsx`,
`src/app/services/[slug]/page.tsx`, `src/app/globals.css`,
`src/app/page.tsx`, `src/app/light-and-deep-cleaning/page.tsx`,
`src/components/residential-deep-cleaning-page.tsx`,
`src/components/cleaning-options-details.tsx`,
`src/components/mobile-navigation.tsx`, `src/components/site-footer.tsx`,
`src/components/site-footer - Copy.tsx`,
`src/app/terms-of-service/page.tsx`,
`DEVELOPMENT-STATUS.md`, and this file. Do not discard these changes.

Compatible development dependency versions in `package-lock.json` address the
`cross-spawn` and `minimatch` advisories. The full `npm audit` reported zero
vulnerabilities. The current Commercial Cleaning page changes pass lint,
type-check, all seven tests, and production build. Both page mobile layouts
have been checked in the shared browser at 360px with no horizontal overflow.
The Standard/Deep wording and Car Detailing page pass lint, type-check, all
seven tests, and production build. Shared-browser mobile testing at 360px
confirmed the car form defaults to Car Detailing and the page has no horizontal
overflow. The Standard/Deep information page is clearly scoped to residential
tasks and links to the separate car page. Verify the commit/push state before
using another checkout.

The user deployed the development preview at
`https://crownvs-one.vercel.app/`. The public homepage and Move-In / Move-Out
page were checked after the merge: Commercial Cleaning is first and required
ZIP fields are visible. This is a development/testing preview, not production.
The dedicated Commercial Cleaning detail page is implemented locally but has
been checked in a local browser: the page rendered with Commercial Cleaning
preselected and no horizontal overflow at 360px. It has not been committed or
deployed.
The Carpet Cleaning detail page has been implemented from the supplied
reference using the existing inquiry form and optional message details. It has
been checked in the shared browser at a mobile viewport with no horizontal
overflow. It has not been committed or deployed.
The homepage and residential checklist distinguish Standard/Deep options for
homes and vehicles, while keeping the checklist, supplies, and add-ons
residential-only. A dedicated Car Detailing page asks customers to state their
preferred level in the shared form's message field. Dedicated Upholstery and
Post-Construction Cleaning pages are now added with service-preselected forms
and no invented service checklist. Production build and shared-browser mobile
checks passed for both routes with no horizontal page overflow. All remain
uncommitted and undeployed.

Using the user's authenticated shared browser session (no password was shared
in chat), staff sign-in, inquiry dashboard access, and CMS access were verified.
The logged-out `/admin` route redirects to staff sign-in; public registration
is disabled. Invalid ZIP submission was rejected without persistence. A
synthetic successful inquiry was verified in the dashboard. It remains in the
development database as a clearly synthetic record because the admin UI has no
delete control; remember this during later test-data cleanup.

## Next steps

1. Keep branch commits distinct from merges and deployments; do not force-push.
2. Continue testing the preview: all public routes, inquiry success and failure,
   ZIP validation, staff sign-in/access, CMS changes, FAQ interactions, and
   mobile layouts. Use synthetic inquiries and clean them up if created.
3. If touching Vercel settings, never display environment variable values;
   use only the development Supabase URL and publishable key, never a
   service-role key.
4. Continue launch readiness separately: client-approved content and legal
   wording, production account/hosting decisions, production migrations and
   authorization checks, client-owned backup/recovery, monitoring, production
   smoke tests, and handover. The owner deferred stronger inquiry spam controls
   for this development preview; revisit them before public production or paid
   advertising.

## Product and safety constraints

- Use the approved services in order: Commercial Cleaning, Carpet Cleaning,
  Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning,
  Post-Construction Cleaning, Car Detailing. Standard/Deep Cleaning are
  informational levels only for residential cleaning and car detailing, not
  inquiry service choices; the checklist, supplies note, and add-ons apply to
  residential cleaning only.
- Confirm service coverage by ZIP; approved general wording is Denver and the
  surrounding metro area.
- Inquiries request staff follow-up; they are not confirmed bookings.
- Do not invent prices, testimonials, credentials, hours, or service claims.
- Stock photos must remain clearly illustrative, never presented as Crown
  project or before/after evidence.
- The project is not production-ready. Follow the Next.js-specific agent rules
  in `AGENTS.md` and consult the installed Next.js docs before changing code.
