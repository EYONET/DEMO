# Development status

**Last updated:** 2026-12-02
**Project root:** `C:\Users\hp\Desktop\CCM`
**Status:** Slices 1–6 are implemented. Slice 4 anonymous submission, public inquiry-read denial, staff follow-up/history, malformed-input and honeypot rejection, same-email 10-minute duplicate protection, concurrency handling, cooldown expiry, and failed-backend behavior are verified. Slice 5 role-specific access and no-staff sign-in denial are verified. Slice 6 CMS service, homepage, contact, service-area, image, and synthetic FAQ workflows have been verified. Homepage project-photo CMS controls are implemented and migration `202611050003_add_homepage_project_photos.sql` is applied to the linked development database. The owner verified hiding/showing, replacing, and deleting photos in both homepage photo sections. The media bucket is public, so hiding a section does not restrict direct access to uploaded image URLs. Light/Deep Cleaning remain separate informational options, outside the seven selectable services. Their catalog records are archived in the linked development database; their checklist is on a dedicated informational page. Public prices are not displayed. This is not a production deployment.

## Resume here

- **Repository:** `https://github.com/EYONET/DEMO` (`main`). The app history and repository starter history are merged; the latest local commit is present on the remote.
- **Working stack:** Next.js App Router, TypeScript, Supabase Auth/Postgres/Storage; guided button-based FAQ only (no AI/LLM).
- **Run locally:** use Node.js and npm, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the new development Supabase project in a private `.env.local`, then run `npm install` and `npm run dev`. Do not copy credentials into GitHub, documentation, or chat. Current owner preview uses `http://localhost:3000`.
- **Verified in the current development project:** Fourteen local migrations are applied and the owner's Auth account was granted `admin`. A read-only query confirms only the seven requested service records remain published. Light/Deep Cleaning records are archived rather than deleted, preserving existing inquiry references. Prior browser checks covered their client-provided task details and catalog service pages.
- **Synthetic CMS data intentionally remaining:** one inactive service-area row named `CMS Verification Test Updated, ZZ`. It is not published and should not be activated except for an explicitly approved test. The temporary image-test service was deleted; the outcome of deleting its Storage object was not independently inspected.
- **Backup/restore checkpoint:** The linked development project is on Supabase Free. Supabase documents no downloadable scheduled backups for Free projects and recommends regular CLI exports stored off-site ([backup guide](https://supabase.com/docs/guides/platform/backups)). The owner confirmed the seven current inquiry rows are synthetic, but the client owns the Supabase account and database copies should not be stored on the developer's personal PC. No dump or restore was created: this machine has no Docker, `pg_dump`, or `psql`. The linked project also has one Auth user; the `site-media` bucket currently has zero objects. Migrations preserve schema changes, not live inquiry/CMS/Auth data. When the client-owned environment is available, make backups in client-controlled storage and test restoration against a disposable client-owned project; never place backup files or database credentials in Git.
- **Next:** decide whether project photos should remain publicly accessible by direct URL while their homepage sections are hidden, or whether unpublished media should use private storage and authenticated previews. Continue owner testing with synthetic inquiries and complete the client content questionnaire. ZIP collection is now part of the shared inquiry form used by all inquiry flows. Configure the GitHub Actions secrets for the best-effort free-plan activity check below. Then select hosting and a durable distributed rate-limit provider, create a separate production Supabase project, and complete production configuration and operational checks.
- **Pre-launch blockers:** approved business identity/content/pricing/coverage and privacy/retention wording; client-owned production Supabase account/project plus selected hosting/domain; production secrets, Auth redirect/email configuration, production migration/RLS/Storage verification, client-managed backup/restore process, provider-backed inquiry abuse controls, production smoke tests, and handover. This remains a development preview, not production-ready.

## Current checkpoint

- Product choices: Next.js + TypeScript + Supabase; U.S.-oriented English; seven selectable company services with separate Light/Deep Cleaning information; Option A FAQ only; current public design is the owner-approved Crown Cleaning Solutions navy/gold redesign. The BrightNest demo design is historical.
- The selectable service order is Commercial Cleaning, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, Post-Construction Cleaning, and Car Detailing. Light and Deep Cleaning are not inquiry service choices; their recommendations, checklists, optional add-ons, and Crown-provided supplies are client-confirmed. Other service scope and prices remain unconfirmed; no public prices are displayed.
- The shared inquiry form requires name, email, and a valid ZIP code (five-digit or ZIP+4) on every flow; phone, city, service, and message remain optional. The Move-In / Move-Out form additionally requires cleaning type and optionally collects property type and square footage.
- Current redesign includes all requested home-page content areas that can be represented without inventing facts. The customer-feedback area has three clearly labeled fictional layout-preview cards, not real customer reviews; replace them with genuine feedback only after approval. The optional gallery and before-and-after sections default to hidden and now use CMS-managed Crown project photos only; the illustrative hero/story stock images are labeled and are not project evidence. Service-card images have an error fallback from CMS media to labeled stock imagery; service detail routes use the same fallback.
- The approved hero refinement renders the CMS headline in two color segments, with the latter half in gold, and uses the exact Vecteezy car-cleaning image from the reference, which the owner confirms is licensed for use. It remains clearly labeled illustrative stock, not Crown project work or a service claim.
- Matched the hero layout and styling to the reference’s split desktop composition, gold-accented eyebrow and image badge, heading scale, CTA treatment, and viewport-based height. Tuned hero copy leading and CTA height to keep the longer approved copy within the reference dimensions. Retained all wording and left the upper navy description bar unchanged; the inquiry follow-up note remains in the estimate section.
- Refined the hero description to 16px with 1.65 line-height on desktop and a 15px mobile treatment for a lighter, more readable text block without changing the approved wording.
- Added a standalone homepage section after section 01 to explain Light and Deep Cleaning without adding them to the selectable service catalog.
- Added a dedicated Light and Deep Cleaning page for the full company checklist, Deep-only tasks, supplies note, and all five available-by-request add-ons. Homepage section 02 now has only the option cards and a Read more link; primary and footer navigation point to the detail page.
- Removed the homepage pricing section and Pricing navigation/footer links. Removed public service price display and the related CMS field; migration `202611050002_hide_service_pricing_from_api.sql` is applied to the linked development database, where public-key reads of the legacy price column are denied. Estimate requests remain available for staff follow-up.
- Added CMS visibility toggles for the optional homepage gallery and before-and-after sections. Both default to hidden until approved project photos are ready and can be re-enabled without restoring deleted content or code.
- Moved the homepage Light & Deep Cleaning cards from position 02 to immediately after the optional gallery and before-and-after sections. The section labels now follow the rendered order and adjust when optional photo sections are hidden; the About section is now 02.
- Moved the Customer Feedback section directly after About Crown; it is now section 03, and the optional gallery/photo section numbers continue after it.
- Added a Customer Feedback link to the main navigation, targeting the homepage feedback section.
- Grouped the seven service detail links in a nested All Services dropdown under Solutions, alongside Light & Deep Cleaning.
- Added an About dropdown with links to About Crown and the Areas We Serve section.
- Added a Request an estimate button beside Explore services in the dedicated About page's service overview, linking to the homepage inquiry form.
- Added the reference-inspired Residential Deep Cleaning page with adapted residential/apartment service cards, a Crown-style hero, responsive quote request form, process steps, and ZIP-confirmed service-area details. The current staff-follow-up inquiry flow remains unchanged; reference assets are labeled illustrative. Lint, typecheck, tests, production build, desktop route checks, mobile overflow checks, and preservation of the other service-detail template pass.
- Removed the standalone `/services` catalog page. The Solutions menu now contains a nested All Services dropdown linking directly to all seven detail pages, alongside Light & Deep Cleaning. The About-page service CTA and detail-page back link now point to the homepage service section.
- Added a Move-In / Move-Out service hero based on the client-provided reference, adapted for Crown’s Aurora/Denver service area and navy/gold styling. The existing inquiry form is retained and preselects Move-In / Move-Out; submissions remain requests for staff follow-up.
- Expanded the Move-In / Move-Out page with adapted move-in/move-out explanations, benefits, request steps, and confirmed service-area wording. The Crown footer remains in place; unconfirmed invoice, experience, instant-quote, and booking claims are omitted. Its tailored form collects required ZIP and cleaning type plus optional property type and square footage, validated server-side and stored for staff; frequency is omitted.
- Applied migrations `202612010002_add_move_cleaning_type_to_inquiries.sql` and `202612010003_grant_move_cleaning_type_inquiry_insert.sql` to the linked development database. The second migration grants only the new move-type insert column needed by the anonymous inquiry path. Verified migration history, invalid ZIP rejection, successful persistence of synthetic move-inquiry fields, and deletion of that test record. Lint, typecheck, seven tests, production build, and a 375px mobile overflow check pass.
- Aligned active public service-area copy across the homepage, About, Contact, header, footer, and FAQ to Aurora and Denver, Colorado, with ZIP-code confirmation; removed unconfirmed references to other possible service areas.
- Made ZIP code required in the shared inquiry form, so homepage, residential, and Move-In / Move-Out forms all collect it. The server validates and stores ZIP for every inquiry; the existing database column and anonymous insert grant already supported it, so no migration was needed. Verified field availability on all three forms and a synthetic Commercial Cleaning inquiry, then removed the test record.
- Added `.github/workflows/supabase-free-activity-check.yml`, scheduled for Monday and Thursday at 13:29 UTC, to make a minimal public REST query using only the publishable key. Add repository Actions secrets `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. This is a best-effort activity check, not an uptime guarantee; Supabase documents Pro as the plan that guarantees no inactivity pause. GitHub scheduled workflows run from the default branch, so this workflow must reach `main` before the schedule becomes active.
- Updated Next.js from 16.4.1 to 16.4.6 for the security advisory and enabled the `security` agent-upgrade reminder policy. Updated compatible development dependency resolutions to address the reported `cross-spawn` and `minimatch` advisories; `npm audit` now reports zero vulnerabilities. Lint, typecheck, tests, and production build pass.
- Simplified the footer by removing the All cleaning services link and the duplicate About Crown link to the homepage story section.
- Added Crown-specific Privacy Policy and Terms of Service pages covering the current inquiry workflow and confirmed satisfaction policy. Excluded Denver-specific contact details, gift certificates, payment/client portal, advertising, and unconfirmed service fees/policies. These policy drafts need Crown and legal review before production.
- Added CMS-managed homepage gallery images and complete before-and-after pairs, with upload/replacement, alt text, captions, ordering, deletion, and previews. Server actions validate supported image signatures and 5 MB limits, restrict changes to content staff, clean up replaced files, and prevent deleting the last image while a section is enabled. Visibility and navigation are suppressed if a collection is empty. Migration `202611050003_add_homepage_project_photos.sql` is applied to the linked development database. The owner verified hiding/showing, replacing, and deleting photos in both homepage photo sections. Media storage is public even when its homepage section is hidden, and EXIF/location-metadata stripping is not automated; CMS guidance warns staff to upload only public-approved photos and remove location metadata first.
- Renamed the inquiry process section to “How It Works” in the homepage heading and navigation.
- Following the owner’s confirmation that the reference site represents the same business, replaced the generic homepage trust points with its “100% Satisfaction Guarantee” and placed it after the service list, retaining the Crown navy-and-gold styling.
- Expanded the satisfaction banner with the owner's confirmed 48-hour contact and return-for-touch-up wording, styled as a prominent navy-and-gold guarantee panel.
- Archived Light Cleaning and Deep Cleaning as service records and removed them from CMS options, FAQ service choices, and inquiry choices; the database migration preserves existing inquiry references.
- Refined the hero estimate CTA with a subtle shadow, small radius, and animated gold-accented arrow; other buttons retain their existing styling.
- Modernized the primary navigation quote CTA with a matching gold-accented arrow, refined shadow, hover lift, and visible keyboard-focus treatment, including the full-width mobile menu version.
- Distinguished the hero “Explore services” secondary CTA hover/focus state with a warm ivory fill and gold underline instead of the estimate CTA’s navy fill.
- Prevented Crown navigation labels from wrapping and moved the mobile-menu breakpoint to 1100px so the desktop links retain enough space at narrower viewport widths.
- Kept the Crown brand name on one line across desktop and mobile header layouts.
- Added a fixed minimum desktop separation between the Crown wordmark and navigation links to keep the header from appearing crowded.
- Constrained fixed public service-area copy to Aurora and Denver, Colorado, with ZIP-code confirmation; CMS-managed service-area entries remain unchanged.
- Pointed the primary About navigation to homepage section 03 and added a “Read more about Crown” link from that section to the dedicated About page.
- Reworked homepage section 03 into an About Crown introduction focused on approved service categories, coverage confirmation, and inquiry follow-up instead of repeating cleaning-type descriptions.
- Refined section 03 typography and paragraph rhythm for cleaner alignment, and removed the redundant “Tell us what you need” link while keeping the dedicated About-page link.
- Replaced the before-and-after headline with the reference gallery heading “Results You Can See” and removed repeated explanatory copy; each placeholder still states that approved Crown project photos are needed.
- Turned the four section 06 inquiry steps into keyboard-focusable cards with directional arrows, restrained hover/focus motion, tablet/mobile flow connectors, and reduced-motion handling.
- Rewrote section 01 supporting copy to introduce the company-provided service list in its approved order.
- The home service cards use a continuously looping horizontal carousel at the reference speed of 80px/s, with previous/next controls and no pause/resume button. It pauses on hover/focus and direct interaction, honors reduced-motion preferences, and keeps service content CMS-driven.
- The gallery is presented as “Evidence of Craft,” inspired by the reference’s three-image layout, with clear notices that current photos are illustrative stock rather than Crown project evidence.
- A separate before-and-after section provides three paired layout placeholders. It explicitly states that no Crown project photos are supplied and that only approved authentic photos will be used.
- The “How It Works” section follows the reference’s four-step process layout, while describing only the inquiry, staff follow-up, and confirmation workflow.
- Removed demo dollar ranges from the pricing section and replaced them with neutral inquiry guidance pending approved prices.
- The homepage service-area list now combines the approved Aurora and Denver locations with additional active locations managed in the CMS; inactive areas are excluded and saving an area refreshes the homepage.
- Expanded the footer into four reference-inspired columns for services, company links, and inquiries, with an approved service-area summary and no unconfirmed contact details or operating claims.
- Increased public-page descriptive copy, card descriptions, footer links, and inquiry form typography for readability across desktop and mobile while keeping compact labels and navigation sizes unchanged.
- Added the owner-provided email, two phone numbers, and business hours to the estimate and contact sections. These values have editable CMS settings; the estimate section retains the approved Aurora/Denver ZIP-confirmation wording.
- System blueprint: `SYSTEM-DESIGN.md`
- Product requirements: `PRD.md`
- Delivery plan: `PLAN.md`
- Visual concept: `Design.md`
- Project instructions: `AGENTS.md`
- Static demo: `index.html`, `styles.css`, and `script.js`
- Next.js app: `src/app/page.tsx`, `src/app/layout.tsx`, and `src/components/`
- Dependency audit: 0 reported vulnerabilities after replacing the generated Next-specific ESLint preset.
- Supabase SSR/browser clients, generated database types, and four version-controlled schema/content migrations are present locally.

## Repository and tooling

- Active GitHub repository: `https://github.com/EYONET/DEMO`. Its starter commit was merged with the application history; the local latest commit is confirmed on remote `main`.
- The local app history originated in `https://github.com/eyosyaszerihun384-netizen/Cleaning-full-stack-app-repository`; the user is switching to a new GitHub account/repository after losing access to the prior account's 2FA authenticator.
- Local Git author identity and credential helper are configured.
- The app includes the project docs, safe environment template, and four version-controlled Supabase migrations. `.env.local` is ignored. The standalone demo files remain separate from the tracked full-stack repository baseline.
- Git 2.55.0, Node.js `v24.22.0`, and npm `11.19.1` are available.
- New test Supabase project `feuiuvlbqbfcyahzqwnl` is linked in the local CLI and matches the ignored `.env.local` project URL. The owner reports all four migrations were applied and the admin role was created after correcting an initial stale CLI project link. Never share or commit project credentials.
- Production configuration has not been set up or verified.
- Added a Node built-in test runner for inquiry validation and a GitHub Actions workflow for lint, type-check, tests, and production build. Clean `npm ci`, all four inquiry tests, lint, type-check, and production build pass locally; the GitHub workflow awaits a push to run remotely. Browser smoke checks visited `/`, `/about`, `/contact`, `/services`, `/admin/login`, and `/admin/content` at 375px and 1440px. All public routes and login returned 200 without horizontal overflow; unauthenticated content management redirected to sign-in.
- Demo FAQ browser QA exercised 39 choices across 11 menus, including child navigation, root return, quote action, thinking completion, and the 375px layout. Prior synthetic CMS FAQ publish/fallback behavior was also verified. No live published business FAQ tree exists to test.
- Read-only Storage listing found one object left by the deleted generated image-test service. Removed that exact object from the development `site-media` bucket; a follow-up listing confirmed it is empty. Attempts to inspect service-area and archived FAQ rows through `supabase db query --linked` failed because the CLI's temporary database role could not authenticate with the configured database password. No database rows were changed; the inactive synthetic service-area and archived synthetic FAQ nodes remain pending a successful read-only audit.
- Documented a production operations checklist in the README covering account ownership, secrets, Auth setup, production RLS/Storage verification, provider-backed rate limiting, backup/restore rehearsal, monitoring, staff access, and launch smoke tests.
- Docker/Podman are unavailable, so local Supabase services cannot run in this environment.

## Open prerequisites

- Confirm real U.S. business identity, location/service area, approved content/pricing, and operational policies before production publication.

## Completed slice 1 — Next.js foundation and design shell

- Created an App Router TypeScript application with server-rendered homepage content and client components for mobile navigation and FAQ chat.
- Reused the approved demo visual language and adapted service cards for the company-provided services.
- Kept U.S.-specific business details unclaimed and made the estimate section explicitly inactive; it does not collect or store information.
- Added FAQ topic branches with a simulated three-second thinking animation and non-AI disclosure.
- Kept the standalone demo excluded from the full-stack Git repository.
- Added local development commands to the README and updated the Supabase public key variable placeholder.

**Validation:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit` (0 vulnerabilities), `.env.local` ignore check, and HTTP smoke check (200 with expected page content).

**Not connected yet:** Inquiry persistence, CMS, staff authentication, backups, and production deployment.

## Slice 2 — Supabase connection and schema foundation (complete)

- Added Zod-validated Supabase URL/publishable-key configuration and SSR/browser client helpers.
- Added an initial migration for staff roles, proposal services, editable page content/settings/service areas, inquiries and events, FAQ decision-tree data, RLS, explicit table grants, and the public site-media bucket.
- Anonymous inquiry inserts are limited to approved columns; the database derives the service slug snapshot from a currently published service.
- Set the Supabase CLI project ID to a stable app slug and disabled automatic seed-file loading.
- Documented remote development-project setup, migration application, and first-admin provisioning in `README.md`.
- Confirmed the initial migration is applied to the linked Supabase project and generated TypeScript database definitions from its live schema; both Supabase clients now use those types.
- Applied all four migrations to the linked Supabase project; `npx supabase migration list --linked` confirms local and remote versions `202610150001`, `202610150002`, `202610150003`, and `202610160001` match.
- Added and applied migration `202610160001_prevent_recent_duplicate_inquiries.sql`. The database now rejects repeat inquiries with the same normalized email within 10 minutes, serializing concurrent inserts; the Next.js action presents a specific wait-and-retry message.
- The security advisor no longer flags the app-owned `has_staff_role` and `record_inquiry_event` functions after they were moved to the non-exposed `private` schema. It still flags `public.rls_auto_enable()` as executable by `anon` and `authenticated`. Its definition shows a `SECURITY DEFINER` PostgreSQL event-trigger helper that automatically enables RLS for newly created tables in `public`; it is not an app RPC or business function. Leave it unchanged.

**Anonymous API checks:** Published-service SELECT returned HTTP 200 with four demo rows; draft-service SELECT returned HTTP 200 with zero rows. Anonymous SELECT from inquiries returned HTTP 401. Anonymous PATCH to services returned HTTP 401. A synthetic inquiry with reserved `.invalid` email was accepted with HTTP 201; anonymous SELECT of that inquiry returned HTTP 401; an insert attempting to set `status` and `staff_notes` was rejected with HTTP 401.

**Authenticated admin check:** The owner verified `assigned_role = admin` and zero remaining rows for both rollback-test records and the earlier anonymous synthetic inquiry. The transaction SQL returned the expected inquiry status/note when testing the admin update policy. This confirms the transaction's synthetic tests were rolled back and the inquiry update policy worked for the admin role. Separate inquiry-manager/content-editor permissions and no-staff sign-in denial were subsequently verified in Slice 5.

**Exit checks:** Migrations apply and are recorded on the linked development project; anonymous access returns only published services; anonymous inquiry SELECT and content UPDATE are denied; anonymous inquiry INSERT is restricted to allowed fields; authenticated admin inquiry management works; rollback-test rows were rolled back/deleted. Slice 4 synthetic rows were separately removed after verification. `rls_auto_enable()` is a PostgreSQL event-trigger helper and is left unchanged.

**Validation:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm audit` (0 vulnerabilities), `git diff --check`, anonymous REST permission tests, authenticated admin transaction test, and homepage HTTP smoke test pass. `.env.local` remains ignored by Git. Local Supabase is unavailable because Docker/Podman are not installed.

## Slice 3 — Public content integration (complete)

- Replaced hard-coded homepage service cards with a server-side query for published Supabase services; query errors are explicit and an empty result shows a clear preparation message.
- Added `/services` and `/services/[slug]` routes backed by the same published-service query, including details, optional inclusion/exclusion lists, clear pricing/availability caveat, and 404 for unpublished or unknown slugs.
- Extracted reusable site header/footer, service card, and category icon components; navigation links work across routes.
- Added `/about` with active service areas from Supabase and `/contact` with only explicitly public contact settings. Empty/unconfirmed data is described without inventing a location or contact method.
- Added and applied migration `202610150003_add_demo_services.sql` with four demo records and no prices or unverified operational promises.
- Verified an anonymous REST request returns all four published services and local production-build HTTP smoke tests return HTTP 200 for the homepage, listing, detail, About, and Contact routes; unknown service routes return HTTP 404.
- Local production preview at `http://localhost:3100` was stopped at the user's request.

## Slice 4 — Visitor inquiry submission (complete)

- Replaced the inactive estimate placeholder with a provisional form for name and email (required), plus optional phone, city, service, and message; stakeholder approval of the exact fields is still pending.
- Added server-side Zod validation, published-service validation, and an insert limited to visitor-provided inquiry fields; staff-only status/notes are not accepted from the form.
- Added field-level validation feedback, pending/error/success states, and clear language that a request is not an appointment.
- Added a honeypot as a basic spam deterrent. It is not rate limiting or CAPTCHA. Added a database trigger that rejects another inquiry from the same normalized email within 10 minutes; this protects direct API submissions and concurrent requests, but is not a substitute for IP-based rate limits or CAPTCHA.
- The visible data-use notice is explicitly a development draft; business approval of privacy/retention terms and production-grade abuse protection remain launch prerequisites.

**Verified live:** From a signed-out browser session, submitted a synthetic request using `slice4-anon-verification-20261016@example.invalid`; the app displayed its success state. An anonymous REST read for that email returned HTTP 401, as expected. An earlier form attempt was made while the shared browser was signed in as the `content_editor` test account; it succeeded but is not counted as an anonymous submission.

**Additional validation checks:** Invalid email displays its field error; an injected honeypot value is rejected with the generic failure message; and a forged, unavailable service UUID returns the service validation error. Follow-up database queries confirmed none of these tests created inquiry rows.

**Duplicate and backend-failure verification:** Applied `202610160001_prevent_recent_duplicate_inquiries.sql` to the linked development project. The public form's first synthetic submission succeeded; a repeat from the same email returned the explicit 10-minute wait message. Two simultaneous anonymous REST inserts for one test email returned exactly one HTTP 201 and one HTTP 400 / `P0001` duplicate error. After backdating only the synthetic test row to 11 minutes old, the same email was accepted again, confirming the cooldown expires; all three duplicate/concurrency test rows were then removed and a count query returned zero. An isolated local app and fault-injection proxy returned HTTP 503 for inquiry writes: the visitor saw the generic save-failure message, no success state, and all entered fields remained populated. The submit button displayed its disabled pending state during the delayed request. Outage-test requests were not forwarded to Supabase and created no rows.

**Verified with the inquiry manager:** The dashboard showed the anonymous test inquiry. Saved status `contacted` and a clearly synthetic staff note, reloaded the page to confirm both values persisted, and confirmed activity history records the status transition from `new` to `contacted`.

**Cleanup complete:** With owner approval, deleted the five synthetic Slice 4 inquiries used for the form, role, duplicate, and concurrency checks; exact row checks returned zero afterward. The separate older `slice5-admin-test@example.invalid` row was not changed.

**Role-matrix verification complete:** The owner confirmed the no-staff account was denied sign-in with “This account does not have staff access.” The inquiry-manager and content-editor accounts have their respective restricted access. Direct route attempts from the no-staff account were not separately performed.

## Slice 5 — Staff authentication and inquiry dashboard (complete)

- Added the `/admin/login` Supabase Auth password sign-in flow; there is no public account registration.
- Added Next.js `proxy.ts` session refresh for staff routes and server-side session plus `staff_roles` checks for protected pages and mutations.
- Limited inquiry dashboard access to `admin` and `inquiry_manager`; `content_editor` cannot read or modify inquiries.
- Added a paginated and status-filtered inquiry list, inquiry detail view, contact details, staff notes, status updates, and database-triggered activity history.
- Kept Supabase RLS as the final data boundary; server actions validate status/notes and set the actor ID from the authenticated user.
- Updated lint to include `proxy.ts`.

**Code and route checks:** `npm run lint`, `npm run typecheck`, `npm run build`, and `git diff --check` pass. A production HTTP smoke test confirmed `/admin/login` returns HTTP 200 and an unauthenticated `/admin` request redirects to `/admin/login`; its temporary server was stopped.

**Owner-verified live role checks:** The owner created and signed in with separate `inquiry_manager` and `content_editor` accounts. The inquiry manager has inquiry access only; the content editor has content-management access. No passwords or credentials were shared.

**Verification complete:** Owner confirmed no-staff sign-in is denied, while inquiry-manager and content-editor accounts have their respective access. The anonymous inquiry submission and persisted staff status/note/history flow are verified in Slice 4.

## Slice 6 — CMS, media, and FAQ editor (verified; approved production content remains)

- Added `/admin/content` protected for `admin` and `content_editor` roles, with a content link for admins and a role-aware post-login redirect for editors.
- Added a validated, plain-text homepage hero-copy editor backed by public `site_settings`; the homepage uses safe default copy until an approved CMS value is saved.
- Added service create/edit controls for title, slug, category, descriptions, inclusion/exclusion lists, approved pricing label, ordering, and publication status. Published service changes revalidate the homepage/listing/detail paths. Permanent service deletion is admin-only, requires browser confirmation, removes the public route, attempts to clean up its image, and redirects with a persistent success or cleanup-warning notice; existing inquiries retain their saved service-name snapshot while the live service relation is cleared.
- Added controlled public contact settings and service-area create/edit forms; coverage remains hidden until explicitly enabled.
- Added a FAQ question/choice editor backed by existing `faq_nodes` and `faq_options`, plus a public FAQ reader that uses a complete published database decision tree and retains the existing demo flow if no valid published tree exists.
- FAQ questions can be published leaf-first and root-last; publishing checks one root, at least one choice per published node, links only to published nodes, graph reachability, and absence of loops. The public reader independently rejects incomplete or malformed published graphs and falls back to the demo flow.
- Added authorized service-image upload using the existing `site-media` bucket, file-type and signature checks, a 5 MB limit, descriptive alt text, safe generated storage paths, metadata updates, and replacement-file cleanup. Next Server Actions body limit is configured to 6 MB for these checked uploads.
- Added a factual CMS note that backup behavior is determined by the Supabase plan and owner settings; the app does not claim to verify or create backups.

**Code and route checks:** `npm run lint`, `npm run typecheck`, and `npm run build` pass with the current CMS and deletion-feedback changes. Local smoke tests return 200 for `/`, `/about`, `/contact`, `/services`, and `/admin/login`; anonymous `/admin/content` redirects with HTTP 307. Both deletion notice variants render correctly. `git diff --check` passes. The development server on port 3000 remains available for owner-led review.

**Verified live with the signed-in admin:** Created a unique synthetic draft service, edited and reloaded it to confirm persistence, verified it stayed unpublished (absent from `/services` and returned 404 at its detail URL), opened and canceled the delete confirmation, then the owner permanently deleted it. A subsequent CMS reload confirmed the test service was gone. Existing services and inquiries were not changed.
The homepage copy save was also tested using the existing values without changing the public copy; the values persisted after reload and matched the eyebrow, headline, and introduction rendered on `/`.
Existing public contact settings were saved without changing their values, persisted after reload, and matched the contact links on `/contact`. A clearly labeled synthetic service area was created and edited; its values persisted, and `/about` hid it while inactive. With owner approval, it was temporarily activated and appeared on `/about`; it was then deactivated, persisted as inactive, and disappeared from the public page. The synthetic record `CMS Verification Test Updated, ZZ` remains in the CMS as inactive. The CMS currently has no delete control for service areas.
Uploaded a generated tiny PNG to a separate synthetic draft service, then replaced it with another; the updated alt text and image-present state persisted after reload, and the service remained unpublished. Replacement completed without a cleanup warning. The image-replacement action now reports a clear partial-success message if Supabase cannot remove the previous image. With owner approval, the image-test service was permanently deleted and is absent from the CMS. The delete action was subsequently updated to show a persistent success/cleanup-warning notice; both notice variants were tested. The actual storage-cleanup outcome for the already-deleted test image was not independently inspected.

**Verified with owner approval:** Created a synthetic FAQ root and leaf. Publishing the root before its child was rejected. Published the child first, then the root; verified the public chat showed the CMS root prompt and choices, navigated to the child, and displayed its predefined answer. Archived both test questions afterward and confirmed the demo FAQ fallback returned with the synthetic choices absent. The archived test nodes remain in the CMS because no FAQ-node delete control exists. Updated the chat so its opening message displays the active root prompt. `npm run lint`, `npm run typecheck`, and `npm run build` pass after this change.

**Local browser QA:** Confirmed the demo fallback opens with root options, a guided choice opens its child menu, “Main questions” returns to the root, and the estimate action restores the root menu. Escape closes the chat and returns focus to its launcher; reopening focuses the first option. At a 375px viewport, the page had no horizontal overflow. This smoke test does not yet cover every FAQ branch or a currently published CMS tree.

**Verification still required:** Review the remaining FAQ navigation and accessibility paths; inspect Supabase Storage for any orphan left by the earlier image-test deletion, which occurred before the persistent cleanup-warning notice was added. The CMS contains archived synthetic FAQ test questions and one inactive synthetic test area; none are published. No approved business FAQ content has been supplied.
