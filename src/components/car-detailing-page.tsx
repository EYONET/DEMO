import Image from "next/image";
import Link from "next/link";
import CarDetailingLevels from "@/components/car-detailing-levels";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

export default function CarDetailingPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  return (
    <main id="main">
      <section className="crown-car-hero">
        <Image
          className="crown-car-hero-image"
          src={getStockServiceImageUrl(service.category, 1800)}
          alt="Illustrative stock image of a car; not Crown project work"
          fill
          preload
          sizes="100vw"
        />
        <div className="crown-car-hero-overlay" />
        <div className="crown-container crown-car-hero-grid">
          <div className="crown-car-hero-copy">
            <p className="crown-eyebrow">Car detailing</p>
            <h1>
              Standard or Deep
              <span>Car Detailing</span>
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>
              Choose the level you would like to discuss, then share a few
              details about your vehicle. Crown will follow up to confirm
              requested work and availability.
            </p>
            <Link className="crown-button crown-button-primary" href="#detailing-levels">
              Explore the options <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-car-photo-note">
              Illustrative stock image · not Crown project work
            </span>
          </div>
          <div className="crown-car-hero-form" id="estimate">
            <InquiryForm services={services} defaultServiceId={service.id} />
          </div>
        </div>
      </section>

      <CarDetailingLevels />

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="car-detailing" />

      <ServiceContactStrip />

      <section
        className="crown-section crown-car-coverage"
        aria-labelledby="car-coverage-heading"
      >
        <div className="crown-container crown-car-coverage-grid">
          <div>
            <p className="crown-eyebrow">Service area</p>
            <h2 id="car-coverage-heading">
              Car detailing
              <br />
              <span>around Denver.</span>
            </h2>
            <p>
              Crown serves Denver and the surrounding metro area. Include your
              ZIP code so the team can confirm whether your location is within
              the service area.
            </p>
          </div>
          <div className="crown-car-area-card">
            <span>Denver and the Metro Area, Colorado</span>
            <p>ZIP-code confirmation required</p>
          </div>
        </div>
      </section>
    </main>
  );
}
