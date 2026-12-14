import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceAboutSection from "@/components/service-about-section";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import ServiceAreaSection from "@/components/service-area-section";
import { getHomepageImageUrl } from "@/lib/homepage-media";
import {
  getPublicServiceRequestImage,
  getPublicServiceRequestPage,
} from "@/lib/site-content";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

export default async function CarpetCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  const [content, image] = await Promise.all([
    getPublicServiceRequestPage("carpet-cleaning"),
    getPublicServiceRequestImage("carpet-cleaning"),
  ]);
  const { hero, details } = content;

  return (
    <main id="main">
      <section className="crown-carpet-hero">
        <Image
          className="crown-carpet-hero-image"
          src={
            image.imagePath
              ? getHomepageImageUrl(image.imagePath)
              : getStockServiceImageUrl(service.category, 1800)
          }
          alt={image.imageAlt}
          fill
          preload
          sizes="100vw"
        />
        <div className="crown-carpet-hero-overlay" />
        <div className="crown-container crown-carpet-hero-grid">
          <div className="crown-carpet-hero-form" id="estimate">
            <InquiryForm services={services} defaultServiceId={service.id} />
          </div>
          <div className="crown-carpet-hero-copy">
            <p className="crown-eyebrow">{hero.eyebrow}</p>
            <h1>
              {hero.headingLead}
              {hero.headingAccent && <span>{hero.headingAccent}</span>}
              {hero.headingSmall && <small>{hero.headingSmall}</small>}
            </h1>
            <p>{hero.intro}</p>
            <Link className="crown-button crown-button-primary" href="#details">
              {hero.buttonLabel} <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-carpet-photo-note">
              {image.isProjectPhoto
                ? "Crown project photo · shared with permission"
                : "Illustrative stock image · not Crown project work"}
            </span>
          </div>
        </div>
      </section>

      <section
        className="crown-section crown-carpet-details"
        id="details"
        aria-labelledby="carpet-details-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">{details.eyebrow}</p>
              <h2 id="carpet-details-heading">
                {details.headingLead}
                {details.headingAccent && (
                  <>
                    <br />
                    <span>{details.headingAccent}</span>
                  </>
                )}
              </h2>
            </div>
            <p>{details.intro}</p>
          </div>
          <ul className="crown-carpet-detail-grid">
            {details.items.map((detail, index) => (
              <li key={`${index}-${detail}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{detail}</h3>
              </li>
            ))}
          </ul>
          {details.note && <p className="crown-carpet-options-note">{details.note}</p>}
        </div>
      </section>

      <SatisfactionGuarantee />

      <ServiceAboutSection slug="carpet-cleaning" />

      <ServiceHowItWorks slug="carpet-cleaning" />

      <ServiceAreaSection />

      <ServiceContactStrip />
    </main>
  );
}
