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
  getPublicCommercialPage,
  getPublicServiceRequestImage,
} from "@/lib/site-content";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

export default async function CommercialCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  const [content, image] = await Promise.all([
    getPublicCommercialPage(),
    getPublicServiceRequestImage("commercial-cleaning"),
  ]);
  const { hero, facilities, scope } = content;

  return (
    <main id="main">
      <section className="crown-commercial-hero">
        <Image
          className="crown-commercial-hero-image"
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
        <div className="crown-commercial-hero-overlay" />
        <div className="crown-container crown-commercial-hero-grid">
          <div className="crown-commercial-hero-form" id="estimate">
            <InquiryForm services={services} defaultServiceId={service.id} />
          </div>
          <div className="crown-commercial-hero-copy">
            <p className="crown-eyebrow">{hero.eyebrow}</p>
            <h1>
              {hero.headingLead}
              {hero.headingAccent && <span>{hero.headingAccent}</span>}
              {hero.headingSmall && <small>{hero.headingSmall}</small>}
            </h1>
            <p>{hero.intro}</p>
            <Link className="crown-button crown-button-primary" href="#facilities">
              {hero.buttonLabel} <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-commercial-photo-note">
              {image.isProjectPhoto
                ? "Crown project photo · shared with permission"
                : "Illustrative stock image · not Crown project work"}
            </span>
          </div>
        </div>
      </section>

      <section
        className="crown-section crown-commercial-facilities"
        id="facilities"
        aria-labelledby="commercial-facilities-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">{facilities.eyebrow}</p>
              <h2 id="commercial-facilities-heading">
                {facilities.headingLead}
                {facilities.headingAccent && (
                  <>
                    <br />
                    <span>{facilities.headingAccent}</span>
                  </>
                )}
              </h2>
            </div>
            <p>{facilities.intro}</p>
          </div>
          <ul className="crown-commercial-facility-grid">
            {facilities.items.map((facility, index) => (
              <li key={`${index}-${facility}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{facility}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="crown-section crown-commercial-scope"
        aria-labelledby="commercial-scope-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">{scope.eyebrow}</p>
              <h2 id="commercial-scope-heading">
                {scope.headingLead}
                {scope.headingAccent && (
                  <>
                    <br />
                    <span>{scope.headingAccent}</span>
                  </>
                )}
              </h2>
            </div>
            <p>{scope.intro}</p>
          </div>
          <div className="crown-commercial-scope-grid">
            {scope.cards.map((card, index) => (
              <article className="crown-commercial-scope-card" key={index}>
                <span>{String(index + 1).padStart(2, "0")} / Checklist</span>
                <h3>{card.title}</h3>
                <ul>
                  {card.tasks.map((task, taskIndex) => (
                    <li key={`${taskIndex}-${task}`}>{task}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceAboutSection slug="commercial-cleaning" />

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="commercial-cleaning" />

      <ServiceAreaSection />

      <ServiceContactStrip />
    </main>
  );
}
