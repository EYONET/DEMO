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
`fix/next-1646-security` and pushed to `origin`. The Next.js security patch and
those changes are on the feature branch, not necessarily merged to `main` or
deployed. Inspect `git status` and the branch before continuing; never discard
user changes or force-push.

The latest follow-up updates only `package-lock.json`: compatible development
dependency versions address the `cross-spawn` and `minimatch` advisories. The
full `npm audit` now reports zero vulnerabilities, and lint, type-check, tests,
and production build pass. Verify the commit/push state before using another
checkout.

## Next steps

1. Keep branch commits distinct from merges and deployments; do not force-push.
2. The user has not created the Vercel development project yet. Once created,
   help deploy a preview from the latest pushed code. The Vercel CLI was not
   installed at handoff. Never display environment variable values; configure
   only the development Supabase URL and publishable key in Vercel's private
   project settings.
3. Test the preview: public routes, inquiry success and failure, ZIP
   validation, staff sign-in/access, CMS changes, FAQ interactions, and mobile
   layouts. Use synthetic inquiries and clean them up if created.
4. Continue launch readiness separately: client-approved content and legal
   wording, production account/hosting decisions, production migrations and
   authorization checks, abuse controls, backup ownership and restore test,
   monitoring, production smoke tests, and handover.

## Product and safety constraints

- Use the approved services in order: Commercial Cleaning, Carpet Cleaning,
  Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning,
  Post-Construction Cleaning, Car Detailing. Light/Deep Cleaning are
  informational options, not inquiry service choices.
- Confirm service coverage by ZIP; approved general wording is Aurora and
  Denver, Colorado.
- Inquiries request staff follow-up; they are not confirmed bookings.
- Do not invent prices, testimonials, credentials, hours, or service claims.
- Stock photos must remain clearly illustrative, never presented as Crown
  project or before/after evidence.
- The project is not production-ready. Follow the Next.js-specific agent rules
  in `AGENTS.md` and consult the installed Next.js docs before changing code.
