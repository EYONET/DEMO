import type { Metadata } from "next";
import Link from "next/link";
import FeaturableReviews from "@/components/featurable-reviews";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getPublicCustomerFeedback } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Customer Feedback | Crown Cleaning Solutions",
  description:
    "Read feedback from customers of Crown Cleaning Solutions.",
};

export default async function CustomerFeedbackPage() {
  const settings = await getPublicCustomerFeedback();

  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <section className="page-hero section crown-page-hero">
          <div className="container">
            <Link className="back-link" href="/">← Back to home</Link>
            <div className="eyebrow"><span className="eyebrow-dot" /> {settings.pageEyebrow}</div>
            <h1>{settings.pageTitleLead}<br /><span>{settings.pageTitleAccent}</span></h1>
            <p className="page-lead">{settings.pageIntro}</p>
          </div>
        </section>
        <section className="crown-section crown-testimonials-section">
          <div className="crown-container">
            {settings.widgetId ? (
              <FeaturableReviews featurableId={settings.widgetId} showBadge />
            ) : (
              <p className="crown-empty-state">
                Customer reviews will appear here soon. In the meantime, you
                can contact the team to discuss your cleaning needs.
              </p>
            )}
            <div className="page-cta">
              <p>Ready to talk about your space?</p>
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
