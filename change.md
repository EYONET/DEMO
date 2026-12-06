# Recent Changes Handoff (`change.md`)

**Last updated:** 2026-12-06  
**Scope:** Uncommitted working tree changes across public pages, CMS, navigation, styling, and applied Supabase Storage migration (`202612060001_allow_content_staff_to_manage_about_media.sql`).

## Summary of Changes

### 2026-12-06 — Compact Homepage Contact Section & Nav `Contacts` Link
1. **Replaced header phone link with `Contacts` anchor**
   - Updated `src/components/mobile-navigation.tsx` to replace the `tel:` phone link with `<Link href="/#contact">Contacts</Link>`.
   - Simplified `src/components/site-header.tsx` to remove the now-unused header `getPublicContactDetails()` lookup and `phone` prop.
2. **Added compact `#contact` section on the homepage**
   - Added a compact white `#contact` section between the hero and `01 / Cleaning services` (`#solutions`) in `src/app/page.tsx` displaying CMS-backed `phone`, `alternatePhone`, `email`, and `businessHours` cards (falling back to `/contact` if unset) and extracted a local `toTelHref` helper.
   - Replaced unused `.nav-phone` styles with `.crown-contact-strip-section` layout and mobile responsive rules in `src/app/globals.css`.

### 2026-12-06 — Remove `/about` Route & Make Homepage About Section CMS-Editable
1. **Removed `/about` route and added redirect**
   - Deleted `src/app/about/page.tsx`.
   - Added a permanent `/about` -> `/#about` redirect in `next.config.ts`.
   - Removed stale `revalidatePath("/about")` from `saveServiceArea` in `src/app/admin/content/actions.ts`.
2. **Updated anchors, navigation, and sticky-header offset**
   - Updated homepage section IDs in `src/app/page.tsx` from `id="story"` to `id="about"` and `id="coverage"` to `id="service-area"`.
   - Replaced the `About` dropdown in `src/components/mobile-navigation.tsx` with top-level `About` (`/#about`) and `Areas We Serve` (`/#service-area`) links.
   - Updated `src/components/site-footer.tsx` links to `/#about` (`About Crown`) and `/#service-area` (`Service area`).
   - Updated `.crown-section` `scroll-margin-top` to `96px`, `.crown-site .primary-nav` gap to `clamp(16px, 1.6vw, 24px)`, and the mobile-navigation breakpoint to `1200px` in `src/app/globals.css`.
3. **CMS-editable homepage About Crown section (text & image)**
   - Added `src/lib/homepage-about.ts` (Zod schema, `parseHomepageAboutSettings`, `splitAboutParagraphs`, and default approved copy + illustrative stock image) and `getPublicHomeAbout()` in `src/lib/site-content.ts` (`site_settings` key `home_about`).
   - Updated `src/app/page.tsx` to render the CMS-managed About copy, multi-paragraph text, image with stock-vs-project badge, and `Request an estimate` (`/#quote`) link.
   - Added `saveHomepageAboutCopy`, `saveHomepageAboutImage`, and `restoreDefaultHomepageAboutImage` in `src/app/admin/content/actions.ts`, plus `HomeAboutCopySettingsForm` and `HomepageAboutImageSettingsForm` (sharing `HomepageSingleImageForm` with Hero) in `src/app/admin/content/cms-forms.tsx` and `src/app/admin/content/page.tsx`.
   - Added and applied `supabase/migrations/202612060001_allow_content_staff_to_manage_about_media.sql` granting `admin` and `content_editor` DELETE access on `storage.objects` for `homepage/about/%` in `site-media` (verified via `supabase migration list --linked` and `pg_policies`).
   - Added unit tests in `tests/homepage-about.test.mjs`.
   - *(Google Maps embed / Prompt 3 was deferred and is not included.)*

### 2026-12-06 — Contact Details Cleanup & CMS Wiring
1. **Removed leftover/duplicate files**
   - Deleted unreferenced `contact-and-legal-styles.css`, `.github/contact-and-legal-styles.css`, and hardcoded `src/lib/contact-details.ts`.
   - Cleaned up the paste comment in `src/app/globals.css` and added footer contrast/typography styling for `.contact-strip-footer`.
2. **Unified header and footer contact details with CMS settings**
   - Updated `src/components/site-header.tsx` and `src/components/mobile-navigation.tsx` to read `getPublicContactDetails()` for the optional nav phone link.
   - Updated `src/components/site-footer.tsx` and `src/components/contact-strip.tsx` to render `phone`, `alternatePhone`, `email`, and `businessHours` from `getPublicContactDetails()`.
   - Updated `Last updated` dates on `src/app/privacy-policy/page.tsx` and `src/app/terms-of-service/page.tsx` to `December 6, 2026`.

### 2026-12-05 — Non-Supabase Cleanup & Fixes
1. **Removed unused duplicate footer component**
   - Deleted `src/components/site-footer - Copy.tsx` and fixed footer bottom link indentation in `src/components/site-footer.tsx`.
2. **Fixed exact `/admin` path redirect check in Next.js proxy**
   - Added `shouldRedirectUnauthenticatedAdminPath` in `src/lib/admin-path.ts`, wired it into `proxy.ts`, and added unit tests in `tests/admin-path.test.mjs`.
3. **Aligned Privacy Policy page with current inquiry form & integrations**
   - Updated `src/app/privacy-policy/page.tsx` for required inquiry fields (`name`, `email`, `ZIP code`, plus `cleaning type` on Move-in / Move-out) and disclosed Cloudflare Turnstile and Resend.

## Verification Run (After Final Code Edits)

- `npx next typegen`: **passed**
- `npm run lint` (`eslint src eslint.config.mjs next.config.ts proxy.ts`): **passed**
- `npm run typecheck` (`tsc --noEmit`): **passed**
- `npm test` (`node --experimental-strip-types --test tests/*.test.mjs`): **passed** (`30/30` tests passing across all 6 test files)
- `npm run build` (`next build`): **passed** (11 App Router routes generated; `/about` removed)

## Notes & Pending Follow-Up

- **Supabase migration applied (`202612060001`):** `npx supabase db push --linked` failed dry-run with `DbPushMissingLocalError` due to a pre-existing remote-only migration `202612040001` (`add_service_page_sections`). Executed `202612060001_allow_content_staff_to_manage_about_media.sql` directly via `npx supabase db query --linked -f ...`, recorded `202612060001` with `npx supabase migration repair --status applied 202612060001 --linked`, and verified both `supabase migration list --linked` (`local: 202612060001`, `remote: 202612060001`) and `pg_policies` (`Content staff can delete homepage about media` on `storage.objects`). `202612040001` was left untouched on remote.
- **Note on `next-env.d.ts`:** `next build` on Windows regenerates `next-env.d.ts` with CRLF line endings (empty content diff).
- **Files in current working tree:**
  - Deleted: `src/app/about/page.tsx`, `src/components/site-footer - Copy.tsx`
  - Modified: `DEVELOPMENT-STATUS.md`, `next-env.d.ts`, `next.config.ts`, `proxy.ts`, `src/app/admin/content/actions.ts`, `src/app/admin/content/cms-forms.tsx`, `src/app/admin/content/page.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/terms-of-service/page.tsx`, `src/components/mobile-navigation.tsx`, `src/components/site-footer.tsx`, `src/components/site-header.tsx`, `src/lib/site-content.ts`
  - Added: `change.md`, `src/components/contact-strip.tsx`, `src/lib/admin-path.ts`, `src/lib/homepage-about.ts`, `supabase/migrations/202612060001_allow_content_staff_to_manage_about_media.sql`, `tests/admin-path.test.mjs`, `tests/homepage-about.test.mjs`
