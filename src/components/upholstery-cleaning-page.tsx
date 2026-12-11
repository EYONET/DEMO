import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

const requestDetails = [
  "Type of upholstered item",
  "How many pieces you would like to discuss",
  "Any particular areas or concerns",
  "Your ZIP code and preferred way to be contacted",
];

export default function UpholsteryCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  return (
    <main id="main">
      <section className="crown-service-request-hero">
        <Image
          className="crown-service-request-image"
          src={getStockServiceImageUrl(service.category, 1800)}
          alt="Illustrative stock image of upholstered furniture; not Crown project work"
          fill
          preload
          sizes="100vw"
        />
        <div className="crown-service-request-overlay" />
        <div className="crown-container crown-service-request-grid">
          <div className="crown-service-request-form" id="estimate">
            <InquiryForm services={services} defaultServiceId={service.id} />
          </div>
          <div className="crown-service-request-copy">
            <p className="crown-eyebrow">Upholstery cleaning</p>
            <h1>
              Care for
              <span>upholstered furnishings</span>
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>
              Tell Crown which upholstered items you would like to discuss and
              what you would like the team to know. They will follow up to
              discuss the requested scope and availability.
            </p>
            <Link className="crown-button crown-button-primary" href="#request-details">
              Details to share <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-service-request-photo-note">
              Illustrative stock image · not Crown project work
            </span>
          </div>
        </div>
      </section>

      <section
        className="crown-section crown-service-request-details"
        id="request-details"
        aria-labelledby="upholstery-details-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">Help us understand your request</p>
              <h2 id="upholstery-details-heading">
                Start with a few
                <br />
                <span>useful details.</span>
              </h2>
            </div>
            <p>
              There is no separate furniture checklist on this page. Use the
              optional message field to describe what you would like Crown to
              review.
            </p>
          </div>
          <ul className="crown-service-request-detail-grid">
            {requestDetails.map((detail, index) => (
              <li key={detail}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{detail}</h3>
              </li>
            ))}
          </ul>
          <p className="crown-service-request-note">
            Cleaning methods, fabric suitability, and the final task list are
            confirmed with Crown before service.
          </p>
        </div>
      </section>

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="upholstery-cleaning" />

      <ServiceContactStrip />

      <section
        className="crown-section crown-service-request-coverage"
        aria-labelledby="upholstery-coverage-heading"
      >
        <div className="crown-container crown-service-request-coverage-grid">
          <div>
            <p className="crown-eyebrow">Service area</p>
            <h2 id="upholstery-coverage-heading">
              Upholstery cleaning
              <br />
              <span>around Denver.</span>
            </h2>
            <p>
              Crown serves Denver and the surrounding metro area. Include your
              ZIP code so the team can confirm whether your location is within
              the service area.
            </p>
          </div>
          <div className="crown-service-request-area-card">
            <span>Denver and the Metro Area, Colorado</span>
            <p>ZIP-code confirmation required</p>
          </div>
        </div>
      </section>
    </main>
  );
}
