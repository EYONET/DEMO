import type { Metadata } from "next";
import Link from "next/link";
import CleaningOptionsDetails from "@/components/cleaning-options-details";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Standard and Deep Cleaning | Crown Cleaning Solutions",
  description:
    "Review Standard and Deep Cleaning options for residential cleaning and car detailing, including the residential checklist and add-ons.",
};

export default function CleaningOptionsPage() {
  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <section className="page-hero section crown-page-hero">
          <div className="container">
            <Link className="back-link" href="/#cleaning-options">
              ← Back to home
            </Link>
            <div className="eyebrow"><span className="eyebrow-dot" /> Cleaning options</div>
            <h1>Standard and Deep<br /><span>Cleaning.</span></h1>
            <p className="page-lead">
              Standard and Deep options are available for residential cleaning
              and car detailing. The checklist and add-ons on this page apply
              to residential cleaning only; vehicle tasks are discussed
              separately with the team.
            </p>
          </div>
        </section>
        <section className="crown-section crown-cleaning-details-section">
          <div className="crown-container">
            <CleaningOptionsDetails />
            <div className="page-cta">
              <p>Have questions about residential Standard or Deep Cleaning?</p>
              <Link className="button button-dark" href="/#quote">
                Request an estimate <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
