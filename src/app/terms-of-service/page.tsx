import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getPublicContactDetails } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Terms of Service | Crown Cleaning Solutions",
  description:
    "Read the terms for using the Crown Cleaning Solutions website and submitting an estimate inquiry.",
};

export default async function TermsOfServicePage() {
  const contact = await getPublicContactDetails();

  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <section className="page-hero section crown-page-hero">
          <div className="container">
            <Link className="back-link" href="/">← Back to home</Link>
            <div className="eyebrow"><span className="eyebrow-dot" /> Legal information</div>
            <h1>Terms of<br /><span>Service.</span></h1>
            <p className="page-lead">Last updated December 18, 2026</p>
          </div>
        </section>
        <article className="crown-legal-content">
          <p>
            These terms describe use of the Crown Cleaning Solutions website
            and its estimate inquiry form. By using the website, you agree to
            use it lawfully and provide accurate information when submitting a
            request.
          </p>

          <section>
            <h2>Services and service area</h2>
            <p>
              Crown offers Commercial Cleaning, Carpet Cleaning, Upholstery
              Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning,
              Post-Construction Cleaning, and Car Detailing. Crown may add or
              change services over time, and the services listed on the website
              at any time are the ones Crown offers. Standard and Deep options
              are described for residential cleaning and car detailing.
            </p>
            <p>
              Crown serves Denver and the surrounding metro area. Please
              provide your ZIP code to confirm coverage. Service scope and
              availability are discussed with the team.
            </p>
          </section>

          <section>
            <h2>Estimate inquiries are not bookings</h2>
            <p>
              <strong>An inquiry is not an appointment.</strong> Submitting the
              website form sends an inquiry; it does not reserve a time,
              confirm an appointment, or create a service booking. Crown staff
              must follow up to discuss the request, confirm service-area
              eligibility, scope, availability, and any terms agreed for the
              requested service.
            </p>
          </section>

          <section>
            <h2>Pricing</h2>
            <p>
              Public prices are not displayed on this website. The price depends
              on the service, the size of the space or vehicle, its condition,
              and any add-ons. Crown confirms your price in US dollars (USD)
              before work begins. Do not treat information on the website,
              including answers from the FAQ chat assistant, as a price quote
              or confirmation of service.
            </p>
          </section>

          <section>
            <h2>Standard and Deep Cleaning information</h2>
            <p>
              The separate Standard and Deep Cleaning page describes
              residential recommendations and the home task checklist provided
              by Crown. The checklist and residential add-ons do not describe
              car detailing tasks. These levels are informational options, not
              separate choices in the estimate inquiry service list. Any
              requested work is discussed with Crown before service.
            </p>
          </section>

          <section>
            <h2>Satisfaction policy</h2>
            <p>
              If you are unhappy with any part of your cleaning, contact Crown
              within 48 hours of your service. Crown will return to touch up
              the areas you are dissatisfied with.
            </p>
          </section>

          <section>
            <h2>FAQ chat assistant</h2>
            <p>
              The “Questions?” chat provides general information from content
              approved by Crown. It does not give quotes, confirm bookings, or
              replace a conversation with the team.
            </p>
          </section>

          <section>
            <h2>Website content and third-party resources</h2>
            <p>
              Some website photographs are illustrative stock images and do not
              depict Crown projects. Project photos, when displayed, are
              presented as Crown work only when approved for publication.
              Customer reviews, when shown, come from Google and are displayed
              through a third-party service. Links or resources provided by
              third parties are subject to those providers’ own terms and
              policies.
            </p>
          </section>

          <section>
            <h2>Privacy</h2>
            <p>
              How we handle information you send through the website is
              described in our{" "}
              <Link href="/privacy-policy">Privacy Policy</Link>.
            </p>
          </section>

          <section>
            <h2>Changes and questions</h2>
            <p>
              Website content and these terms may be updated as Crown’s
              services and practices change. The latest version and its update
              date are posted on this page. For questions about these terms,{" "}
              {contact.email ? (
                <>
                  email <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </>
              ) : (
                <>
                  use the details in the <Link href="/#contact">contact section</Link> of
                  our home page
                </>
              )}
              .
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
