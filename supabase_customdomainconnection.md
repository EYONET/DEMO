# Custom domain, Supabase Auth, and production smoke test

This runbook connects the Crown Cleaning Solutions Vercel deployment to its custom domain, configures Supabase Auth redirects, and records the post-configuration smoke test.

## Current state

- The site is deployed on Vercel at `https://crownvs-one.vercel.app/`; the owner confirmed that deployment contains the latest application changes.
- The linked Supabase project has public Auth sign-ups disabled. Its current Auth Site URL is `http://localhost:3000`, and its additional redirect URL list is empty.
- The linked project's RLS and Storage policies have been checked. The public inquiry flow is intentionally allowed to create inquiries, but not read or modify them.
- The custom domain has not yet been provided or attached. Replace `example.com` below with the actual domain and use the exact DNS records Vercel displays.
- The security migration `202612020002_restrict_public_gallery_writes.sql` is applied to the linked database. The matching source changes should also be committed and pushed before considering the code/configuration synchronized.

## Before starting

Have access to:

1. The domain registrar's DNS settings.
2. The correct Crown Vercel project and its production deployment.
3. The linked Supabase project.

Decide which hostname is canonical, for example `https://example.com` or `https://www.example.com`. If both apex and `www` are used, choose one primary and redirect the other to it.

Do not share passwords, database credentials, or service-role/secret keys. Do not put secret keys in Git, browser code, or `NEXT_PUBLIC_*` environment variables.

## Part 1: Attach the custom domain to Vercel

1. Sign in to Vercel and open the Crown project that deploys the `main` branch.
2. Open **Settings → Domains**.
3. Add the chosen domain (for example, `example.com`). Add the `www` hostname too if it should be supported.
4. Choose the canonical primary domain. Configure the alternate hostname to redirect to it.
5. Vercel will display the DNS records required for this project. In the domain registrar's DNS control panel, add those exact records and values.
   - Do not copy DNS values from an old guide or guess them; use the current Vercel instructions for this project.
   - Review existing records before changing them. Remove or replace only records that conflict with Vercel's instructions.
6. Wait for Vercel to report the domain as **Valid Configuration** and for HTTPS certificate provisioning to complete.
7. Open both hostnames in a private browser window:
   - The primary hostname should load the site over HTTPS.
   - The alternate hostname should redirect to the primary hostname over HTTPS.
   - No browser certificate warning or insecure HTTP page should appear.

Do not proceed until the primary HTTPS domain is verified.

## Part 2: Configure Supabase Auth URLs

1. Open the linked Supabase project in the Dashboard.
2. Go to **Authentication → URL Configuration** (the dashboard may label this **URL Configuration** under Auth settings).
3. Set **Site URL** to the canonical production origin, including `https://` and no trailing path; for example, `https://example.com`.
4. Under **Redirect URLs**, allow only the origins and paths the app actually needs for Auth email links or callbacks.
   - Add the canonical production URL and any required Auth callback/reset routes.
   - If the `www` hostname will receive Auth links directly, add its exact required URL(s), or use a path wildcard scoped to that exact hostname, such as `https://www.example.com/**`.
   - Keep `http://localhost:3000/**` only if local development still needs Auth redirects. Do not use a broad wildcard such as `https://**`.
5. Save the settings.
6. Confirm public sign-ups are still disabled in **Authentication → Settings / Providers**. Staff must use accounts provisioned by the administrator; public registration must remain unavailable.

The current app signs staff in with email and password. If there are no Auth email links or external-provider callbacks in use, do not add unnecessary redirect patterns.

**Important:** The repository's root `supabase/config.toml` is the local-development config and sets its Auth Site URL to `http://127.0.0.1:3000`. Configure the production Site URL in the Supabase Dashboard; do not run `supabase config push` from the repository root to set production URLs, because that can overwrite the remote Site URL with the local-development value. Keep local Auth configuration separate from production settings.

## Part 3: Verify Vercel production settings

1. In Vercel, confirm the project's **Production Branch** is `main`.
2. Confirm the latest deployment for `main` is **Ready** and the custom domain is assigned to that production deployment, not only to a preview deployment.
3. Under **Settings → Environment Variables**, verify the **Production** environment has:
   - `NEXT_PUBLIC_SUPABASE_URL` set to the intended Supabase project URL.
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` set to that project's publishable key.
4. Do not add a Supabase service-role/secret key to browser-facing or `NEXT_PUBLIC_*` variables. This app should not need a service-role key.
5. If any Vercel environment variable was changed, redeploy the latest `main` commit to Production.
6. Re-open the site at the canonical custom HTTPS domain and confirm it is serving the expected production deployment.

## Part 4: Production smoke test

Run this only after Parts 1–3 are complete. Use a private browser window for public checks and synthetic test details only. Do not submit a real customer's information as a test.

### A. Public pages and responsive behavior

- [ ] The canonical domain loads over HTTPS without a certificate warning; the alternate hostname redirects correctly.
- [ ] These pages load and render correctly:
  - `/`
  - `/about`
  - `/contact`
  - `/light-and-deep-cleaning`
  - `/terms-of-service`
  - `/privacy-policy`
  - `/services/commercial-cleaning`
  - `/services/carpet-cleaning`
  - `/services/upholstery-cleaning`
  - `/services/move-in-move-out-cleaning`
  - `/services/residential-deep-cleaning`
  - `/services/post-construction-cleaning`
  - `/services/car-detailing`
- [ ] The guided FAQ opens, follows its button-based choices, and closes normally.
- [ ] Check the homepage, an individual service page, contact form, and staff sign-in on both desktop and a narrow mobile viewport (about 360–390 px). No horizontal overflow, clipped controls, or unreadable text.
- [ ] Forms identify submissions as inquiries for staff follow-up, not confirmed appointments. ZIP-code confirmation wording is visible.

### B. Inquiry submission and persistence

1. Open the homepage inquiry form and submit one clearly synthetic inquiry using a reserved `.invalid` email address and a safe test name. Use only the fields required by the form and an allowed test ZIP.
2. Confirm the page reports success only after submission completes. Confirm the inquiry appears in the authorized staff dashboard with the expected service and ZIP.
3. Submit an invalid ZIP in a separate attempt and confirm it is rejected without creating another inquiry.
4. Do not repeatedly resubmit the same test email: the service rejects same-email duplicates within a 10-minute window.
5. After verification, find the exact synthetic test inquiry in the CMS, confirm its test identity, delete only that record, and confirm it is gone. Deletion is permanent and also removes its activity history; do not delete any other record.

### C. Auth and staff authorization

- [ ] While logged out, `/admin` redirects to the staff sign-in page.
- [ ] Public account registration is disabled; do not create an account through a public sign-up flow.
- [ ] Sign in with the owner's authorized admin account and confirm the inquiry dashboard and CMS load.
- [ ] In CMS Homepage settings, replace the hero with a clearly synthetic test image, confirm its alt text and stock/project label on the public homepage, then restore the licensed stock image and confirm the test upload is removed.
- [ ] Sign out and confirm protected pages again require sign-in.
- [ ] If separate inquiry-manager or content-editor accounts exist, verify each can access only its intended area. Do not create or promote staff accounts as part of this test.

### D. Public database and Storage permissions

- [ ] Using only the Supabase publishable key (never a service-role key), test a direct anonymous REST read of `public.inquiries`. It should be denied (typically HTTP 401/403), not return customer records.
- [ ] Confirm anonymous users cannot update or delete inquiries or write homepage gallery/before-after metadata.
- [ ] Confirm the normal public inquiry form can still create an inquiry; this is the intentional anonymous insert path.
- [ ] Confirm published public content and approved `site-media` images still load. Do not make the media bucket private as part of this test.
- [ ] Confirm media upload/update requires an authorized content staff account and deletion is role-restricted. Avoid changing or deleting live media; use a clearly synthetic draft/test image only if an upload test is necessary, then remove that test asset.

For the anonymous REST check, use a browser/API client or command-line request with the project's public publishable key in an `apikey` header and a read-only request such as `GET /rest/v1/inquiries?select=id`. Do not paste the key into chat, commit it, or use a service-role key. Record the HTTP status, not the key.

### E. Record results

Record the date, canonical domain, production deployment/commit, tester, and pass/fail for sections A–D. For each failure, record the affected URL/action and the error without including credentials or customer data. Resolve failures and rerun the affected check.

Do not mark the site production-ready until the required checks pass and remaining operational items (abuse protection, backups/recovery, confirmed data cleanup, and ownership/handover) have an agreed plan.
