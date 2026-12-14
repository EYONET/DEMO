import Image from "next/image";
import Link from "next/link";
import CarDetailingLevels from "@/components/car-detailing-levels";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceAboutSection from "@/components/service-about-section";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import ServiceAreaSection from "@/components/service-area-section";
import { getHomepageImageUrl } from "@/lib/homepage-media";
import {
  getPublicCarDetailingPage,
  getPublicServiceRequestImage,
} from "@/lib/site-content";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

export default async function CarDetailingPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  const [content, image] = await Promise.all([
    getPublicCarDetailingPage(),
    getPublicServiceRequestImage("car-detailing"),
  ]);
  const { hero } = content;

  return (
    <main id="main">
      <section className="crown-car-hero">
        <Image
          className="crown-car-hero-image"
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
        <div className="crown-car-hero-overlay" />
        <div className="crown-container crown-car-hero-grid">
          <div className="crown-car-hero-copy">
            <p className="crown-eyebrow">{hero.eyebrow}</p>
            <h1>
              {hero.headingLead}
              {hero.headingAccent && <span>{hero.headingAccent}</span>}
              {hero.headingSmall && <small>{hero.headingSmall}</small>}
            </h1>
            <p>{hero.intro}</p>
            <Link className="crown-button crown-button-primary" href="#detailing-levels">
              {hero.buttonLabel} <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-car-photo-note">
              {image.isProjectPhoto
                ? "Crown project photo · shared with permission"
                : "Illustrative stock image · not Crown project work"}
            </span>
          </div>
          <div className="crown-car-hero-form" id="estimate">
            <InquiryForm services={services} defaultServiceId={service.id} />
          </div>
        </div>
      </section>

      <CarDetailingLevels />

      <SatisfactionGuarantee />

      <ServiceAboutSection slug="car-detailing" />

      <ServiceHowItWorks slug="car-detailing" />

      <ServiceAreaSection />

      <ServiceContactStrip />
    </main>
  );
}
