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

## Work in progress at handoff

The workspace has uncommitted changes. Inspect `git status` and the full diff
before editing; do not discard or overwrite user changes. The changes include:

- Required ZIP collection and server validation on all shared inquiry forms,
  plus staff display and focused tests.
- Move-In / Move-Out page and inquiry updates.
- Related docs and database types.
- Two new Move-In / Move-Out Supabase migrations.
- A scheduled, best-effort Supabase Free activity-check GitHub workflow. It
  needs repository Actions secrets and must be merged to the default branch
  before scheduled runs; it does not guarantee uptime.

Do not assume these changes are committed, pushed, or deployed. Always inspect
the current Git state first. If requested work remains uncommitted, review the
diff and tests before committing; never force-push. A pushed feature branch is
not the same as a production deployment or a merge to `main`.

## Next steps

1. Review the complete diff and ensure no secrets, local environment values,
   or backup files are included.
2. If code has changed since its last successful validation, run lint,
   type-check, tests, and a production build before committing.
3. If the user has asked to publish pending work, commit and push the current
   branch without force-pushing. Confirm the worktree is clean and synchronized.
4. After the user creates the Vercel development project, help deploy a preview
   from the latest pushed code. The Vercel CLI was not installed at handoff.
   Never display environment variable values; configure only the development
   Supabase URL and publishable key in Vercel's private project settings.
5. Test the preview: public routes, inquiry success and failure, ZIP
   validation, staff sign-in/access, CMS changes, FAQ interactions, and mobile
   layouts. Use synthetic inquiries and clean them up if created.
6. Continue launch readiness separately: client-approved content and legal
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
