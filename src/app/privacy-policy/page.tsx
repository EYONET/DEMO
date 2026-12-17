import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getPublicContactDetails } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy | Crown Cleaning Solutions",
  description:
    "Learn how Crown Cleaning Solutions handles information submitted through its website.",
};

export default async function PrivacyPolicyPage() {
  const contact = await getPublicContactDetails();

  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <section className="page-hero section crown-page-hero">
          <div className="container">
            <Link className="back-link" href="/">← Back to home</Link>
            <div className="eyebrow"><span className="eyebrow-dot" /> Legal information</div>
            <h1>Privacy<br /><span>Policy.</span></h1>
            <p className="page-lead">Last updated December 18, 2026</p>
          </div>
        </section>
        <article className="crown-legal-content">
          <p>
            Crown Cleaning Solutions (“Crown,” “we,” “us,” or “our”) respects
            your privacy. This policy explains what information this website
            collects when you send an estimate inquiry, how that information is
            used and kept, and how you can contact us about it.
          </p>

          <section>
            <h2>Information you provide</h2>
            <p>
              The estimate inquiry form requires your name, email address, and
              ZIP code (and cleaning type on the Move-in / Move-out Cleaning
              form). Phone number, city, requested service, property type, size
              or number of rooms, and message are optional. Information you
              choose to include in your message may also be collected. Please do
              not include payment details, access codes, alarm codes, or other
              sensitive information in the form.
            </p>
          </section>

          <section>
            <h2>How we use and protect inquiry information</h2>
            <p>
              We use inquiry details to review your request, follow up with
              you, discuss service scope and pricing, and check whether your ZIP
              code is within our service area. Inquiry records are stored in
              Supabase and are available to authorized Crown staff for
              follow-up. Access is restricted through staff permissions and
              database access policies.
            </p>
            <p>
              We do not sell inquiry information. We do not use this website to
              accept payments or complete service bookings.
            </p>
          </section>

          <section>
            <h2>FAQ chat assistant</h2>
            <p>
              The “Questions?” chat on this website answers from pre-written
              content in your browser. The buttons you choose in the chat are
              not sent to us or stored. If you use the chat to start an
              estimate request, the details you send are only those you submit
              through the estimate inquiry form.
            </p>
          </section>

          <section>
            <h2>Service providers and external resources</h2>
            <p>
              Supabase provides the database and staff authentication used by
              this application, and Vercel hosts the website. Cloudflare
              Turnstile verifies inquiry submissions to help prevent automated
              spam, and Resend delivers brief inquiry alert emails to authorized
              staff (containing your name, requested service, ZIP code, and
              submission time, without your email address, phone number, or
              message).
            </p>
            <p>
              Public pages also request fonts and illustrative images from
              third-party providers, including Google Fonts, Unsplash, and
              Vecteezy. When Google reviews are shown on the website, they are
              loaded through Featurable from Google. Links to maps open Google
              Maps. These providers may receive technical information, such as
              your IP address and browser details, when your browser interacts
              with their resources or when pages are served. Their privacy
              practices are governed by their own policies.
            </p>
          </section>

          <section>
            <h2>Cookies and analytics</h2>
            <p>
              The website is not configured with Google Analytics, Google Ads,
              advertising retargeting, lead-attribution software, or call
              tracking. Necessary session cookies may be used for authorized
              staff sign-in. This website does not currently offer marketing
              email or SMS sign-up forms.
            </p>
          </section>

          <section>
            <h2>How long we keep information</h2>
            <p>
              We keep inquiry information for up to 24 months after our last
              communication with you about the request. After that, we delete
              it or remove the details that identify you. We may keep
              information for longer where it is needed for a service we
              provided to you or for legal, tax, accounting, or dispute
              reasons. Deleted information may remain in backup copies for a
              short period before those copies are replaced.
            </p>
          </section>

          <section>
            <h2>Your requests and privacy contact</h2>
            <p>
              You may contact us to ask what information we hold about you, to
              correct it, or to request that we delete it. We may need to keep
              some information where required for legitimate business or legal
              reasons. Privacy laws may provide additional rights depending on
              where you live.
            </p>
            <p>
              To make a privacy request, email{" "}
              {contact.email ? (
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              ) : (
                <>
                  us using the details in the <Link href="/#contact">contact section</Link> of
                  our home page
                </>
              )}
              {" "}and say that your message is a privacy request. If you
              prefer, you can also submit the{" "}
              <Link href="/#quote">estimate request form</Link> and identify
              your message as a privacy request. It will be stored as an
              inquiry and available to authorized staff.
            </p>
          </section>

          <section>
            <h2>Children’s privacy</h2>
            <p>
              This website is intended for adults seeking cleaning services. If
              you believe a child has submitted personal information through the
              website, please contact us so we can review the request.
            </p>
          </section>

          <section>
            <h2>Changes to this policy</h2>
            <p>
              We may update this policy when our website or information
              practices change. The latest version and its update date will be
              posted on this page.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
