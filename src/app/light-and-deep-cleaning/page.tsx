import type { Metadata } from "next";
import Link from "next/link";
import CleaningOptionsDetails from "@/components/cleaning-options-details";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { LIGHT_DEEP_CTA_HREF } from "@/lib/light-deep-page";
import { getPublicLightDeepPage } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Standard and Deep Cleaning | Crown Cleaning Solutions",
  description:
    "Review Standard and Deep Cleaning options for residential cleaning and car detailing, including the residential checklist and add-ons.",
};

export default async function CleaningOptionsPage() {
  const settings = await getPublicLightDeepPage();
  const { hero, cta } = settings;

  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <section className="page-hero section crown-page-hero">
          <div className="container">
            <Link className="back-link" href="/#cleaning-options">
              ← Back to home
            </Link>
            <div className="eyebrow"><span className="eyebrow-dot" /> {hero.eyebrow}</div>
            <h1>{hero.titleLead}<br /><span>{hero.titleAccent}</span></h1>
            <p className="page-lead">{hero.intro}</p>
          </div>
        </section>
        <section className="crown-section crown-cleaning-details-section">
          <div className="crown-container">
            <CleaningOptionsDetails settings={settings} />
            <div className="page-cta">
              <p>{cta.text}</p>
              <Link className="button button-dark" href={LIGHT_DEEP_CTA_HREF}>
                {cta.buttonLabel} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}