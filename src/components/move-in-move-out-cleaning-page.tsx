import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import ServiceAreaSection from "@/components/service-area-section";
import { getHomepageImageUrl } from "@/lib/homepage-media";
import { splitMoveParagraphs } from "@/lib/move-in-move-out-page";
import {
  getPublicMoveInMoveOutPage,
  getPublicServiceRequestImage,
} from "@/lib/site-content";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

export default async function MoveInMoveOutCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  const [content, image] = await Promise.all([
    getPublicMoveInMoveOutPage(),
    getPublicServiceRequestImage("move-in-move-out-cleaning"),
  ]);
  const { hero, options, reasons, about } = content;
  const num = (index: number) => String(index + 1).padStart(2, "0");

  return (
    <main id="main">
      <section className="crown-move-hero">
        <Image
          className="crown-move-hero-image"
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
        <div className="crown-move-hero-overlay" />
        <div className="crown-container crown-move-hero-grid">
          <div className="crown-move-hero-form" id="estimate">
            <InquiryForm
              key={service.id}
              services={services}
              defaultServiceId={service.id}
              moveDetails
            />
          </div>
          <div className="crown-move-hero-copy">
            <p className="crown-eyebrow">{hero.eyebrow}</p>
            <h1>
              {hero.headingLead}
              {hero.headingAccent && <span>{hero.headingAccent}</span>}
              {hero.headingSmall && <small>{hero.headingSmall}</small>}
            </h1>
            <p>{hero.intro}</p>
            <Link className="crown-button crown-button-primary" href="#estimate">
              {hero.buttonLabel} <span aria-hidden="true">↗</span>
            </Link>
            <span className="crown-move-photo-note">
              {image.isProjectPhoto
                ? "Crown project photo · shared with permission"
                : "Illustrative stock image · not Crown project work"}
            </span>
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-options" aria-labelledby="move-options-heading">
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">{options.eyebrow}</p>
              <h2 id="move-options-heading">
                {options.headingLead}
                {options.headingAccent && (
                  <>
                    <br />
                    <span>{options.headingAccent}</span>
                  </>
                )}
              </h2>
            </div>
            <p>{options.intro}</p>
          </div>
          <div className="crown-move-options-grid">
            {options.cards.map((card, index) => (
              <article className="crown-move-option" key={index}>
                <span className="crown-move-option-number">
                  {num(index)} / {card.label}
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <Link className="crown-move-option-link" href="#estimate">
                  {card.linkLabel} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-reasons" aria-labelledby="move-reasons-heading">
        <div className="crown-container">
          <div className="crown-section-heading crown-move-reasons-heading">
            <div>
              <p className="crown-eyebrow">{reasons.eyebrow}</p>
              <h2 id="move-reasons-heading">
                {reasons.headingLead}
                {reasons.headingAccent && (
                  <>
                    <br />
                    <span>{reasons.headingAccent}</span>
                  </>
                )}
              </h2>
            </div>
            <p>{reasons.intro}</p>
          </div>
          <div className="crown-move-reasons-grid">
            {reasons.cards.map((card, index) => (
              <article className="crown-move-reason" key={index}>
                <span>{num(index)}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-about" aria-labelledby="move-about-heading">
        <div className="crown-container crown-move-about-grid">
          <div>
            <p className="crown-eyebrow">{about.eyebrow}</p>
            <h2 id="move-about-heading">
              {about.headingLead}
              {about.headingAccent && (
                <>
                  <br />
                  <span>{about.headingAccent}</span>
                </>
              )}
            </h2>
          </div>
          <div className="crown-move-about-copy">
            {splitMoveParagraphs(about.body).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <Link className="crown-button crown-button-primary" href="#estimate">
              {about.buttonLabel} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="move-in-move-out-cleaning" />

      <ServiceAreaSection />

      <ServiceContactStrip />
    </main>
  );
}
