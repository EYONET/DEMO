import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import apartmentImageOne from "../../img/a1.jpg";
import apartmentImageTwo from "../../img/a2.jpg";
import apartmentImageThree from "../../img/a3.jpg";
import CleaningOptionsSummary from "@/components/cleaning-options-summary";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceAboutSection from "@/components/service-about-section";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import ServiceAreaSection from "@/components/service-area-section";
import { getHomepageImageUrl } from "@/lib/homepage-media";
import {
  getPublicResidentialPage,
  getPublicServiceRequestImage,
} from "@/lib/site-content";
import type { ActiveServiceArea } from "@/lib/site-content";
import { getStockServiceImageUrl, type PublishedService } from "@/lib/services";

function ImageCard({
  title,
  image,
  alt,
  description,
  linkLabel,
  isProjectPhoto,
  index,
}: {
  title: string;
  image: StaticImageData | string;
  alt: string;
  description: string;
  linkLabel: string;
  isProjectPhoto: boolean;
  index: number;
}) {
  return (
    <article className="crown-residential-card">
      <div className="crown-residential-card-image">
        <Image src={image} alt={alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
        <span className="crown-image-label">
          {isProjectPhoto
            ? "Crown project photo · shared with permission"
            : "Illustrative image · not Crown project work"}
        </span>
      </div>
      <div className="crown-residential-card-copy">
        <span className="crown-residential-card-number">
          {String(index).padStart(2, "0")}
        </span>
        <h3>{title}</h3>
        <p>{description}</p>
        <Link
          href="#estimate"
          aria-label={`Request an estimate for ${title}`}
          className="crown-residential-card-link"
        >
          {linkLabel} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export default async function ResidentialDeepCleaningPage({
  services,
}: {
  services: PublishedService[];
  /** No longer used: the Service area section loads its own data. */
  serviceAreas?: ActiveServiceArea[];
}) {
  const [content, heroImage, cardOne, cardTwo, cardThree] = await Promise.all([
    getPublicResidentialPage(),
    getPublicServiceRequestImage("residential-deep-cleaning"),
    getPublicServiceRequestImage("residential-apartment-1"),
    getPublicServiceRequestImage("residential-apartment-2"),
    getPublicServiceRequestImage("residential-apartment-3"),
  ]);
  const { hero, apartments } = content;
  const cardImages = [
    { data: cardOne, fallback: apartmentImageOne },
    { data: cardTwo, fallback: apartmentImageTwo },
    { data: cardThree, fallback: apartmentImageThree },
  ];

  return (
    <main id="main">
      <section className="crown-residential-hero">
        <Image
          className="crown-residential-hero-image"
          src={
            heroImage.imagePath
              ? getHomepageImageUrl(heroImage.imagePath)
              : getStockServiceImageUrl("residential_deep", 1800)
          }
          alt={heroImage.imageAlt}
          fill
          preload
          sizes="100vw"
        />
        <div className="crown-residential-hero-overlay" />
        <div className="crown-container crown-residential-hero-grid">
          <div className="crown-residential-hero-copy">
            <p className="crown-eyebrow">{hero.eyebrow}</p>
            <h1>
              {hero.headingLead}
              {hero.headingAccent && <span>{hero.headingAccent}</span>}
            </h1>
            <p>{hero.intro}</p>
            <div className="crown-residential-hero-actions">
              <Link className="crown-button crown-button-primary" href="#residential-services">
                {hero.primaryButtonLabel} <span aria-hidden="true">↓</span>
              </Link>
              <Link className="crown-button crown-button-secondary" href="#how-it-works">
                {hero.secondaryButtonLabel}
              </Link>
            </div>
            <span className="crown-residential-photo-note">
              {heroImage.isProjectPhoto
                ? "Crown project photo · shared with permission"
                : "Illustrative stock image · not Crown project work"}
            </span>
          </div>
          <div className="crown-residential-hero-form" id="estimate">
            <InquiryForm services={services} />
          </div>
        </div>
      </section>

      <CleaningOptionsSummary id="residential-services" source="residential" />

      <section className="crown-section crown-residential-apartments" id="apartment-cleaning">
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">{apartments.eyebrow}</p>
              <h2>
                {apartments.headingLead}
                {apartments.headingAccent && (
                  <>
                    <br />
                    <span>{apartments.headingAccent}</span>
                  </>
                )}
              </h2>
            </div>
            <p>{apartments.intro}</p>
          </div>
          <div className="crown-residential-card-grid">
            {apartments.cards.map((card, index) => (
              <ImageCard
                key={index}
                title={card.title}
                description={card.description}
                linkLabel={apartments.linkLabel}
                image={
                  cardImages[index].data.imagePath
                    ? getHomepageImageUrl(cardImages[index].data.imagePath)
                    : cardImages[index].fallback
                }
                alt={cardImages[index].data.imageAlt}
                isProjectPhoto={cardImages[index].data.isProjectPhoto}
                index={index + 1}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceAboutSection slug="residential-deep-cleaning" />

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="residential-deep-cleaning" />

      <ServiceAreaSection />

      <ServiceContactStrip />
    </main>
  );
}
