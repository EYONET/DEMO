import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceAreaSection from "@/components/service-area-section";
import ServiceContactStrip from "@/components/service-contact-strip";
import ServiceHowItWorks from "@/components/service-how-it-works";
import { splitAboutParagraphs } from "@/lib/service-about";
import {
  getServiceImageUrl,
  getStockServiceImageUrl,
  getStringList,
} from "@/lib/services";
import type { PublishedService } from "@/lib/services";

/**
 * Page for a service that staff added in the CMS (one of the seven premade
 * services has its own page). Everything comes from the service record:
 * title, summary, description, inclusions, exclusions and image. It uses the
 * same layout as the Carpet page, plus the shared sections.
 */
export default function AddedServicePage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  const inclusions = getStringList(service.inclusions);
  const exclusions = getStringList(service.exclusions);
  const paragraphs = splitAboutParagraphs(service.description);

  return (
    <main id="main">
      <section className="crown-service-request-hero">
        <Image
          className="crown-service-request-image"
          src={
            service.image_path
              ? getServiceImageUrl(service.image_path)
              : getStockServiceImageUrl(service.category, 1800)
          }
          alt={service.image_alt || service.title}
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
            <p className="crown-eyebrow">Cleaning service</p>
            <h1>
              {service.title}
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>{service.summary}</p>
            <Link
              className="crown-button crown-button-primary"
              href={inclusions.length > 0 ? "#request-details" : "#about-this-service"}
            >
              Service details <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </section>

      {inclusions.length > 0 && (
        <section
          className="crown-section crown-service-request-details"
          id="request-details"
          aria-labelledby="added-service-details-heading"
        >
          <div className="crown-container">
            <div className="crown-section-heading">
              <div>
                <p className="crown-eyebrow">What to expect</p>
                <h2 id="added-service-details-heading">
                  What may be
                  <br />
                  <span>included.</span>
                </h2>
              </div>
            </div>
            <ul className="crown-service-request-detail-grid">
              {inclusions.map((item, index) => (
                <li key={`${index}-${item}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item}</h3>
                </li>
              ))}
            </ul>
            {exclusions.length > 0 && (
              <p className="crown-service-request-note">
                What may not be included: {exclusions.join("; ")}.
              </p>
            )}
          </div>
        </section>
      )}

      <SatisfactionGuarantee />

      <section
        className="crown-section crown-move-about"
        id="about-this-service"
        aria-labelledby="added-service-about-heading"
      >
        <div className="crown-container crown-move-about-grid">
          <div>
            <p className="crown-eyebrow">About this service</p>
            <h2 id="added-service-about-heading">{service.title}</h2>
          </div>
          <div className="crown-move-about-copy">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <Link className="crown-button crown-button-primary" href="#estimate">
              Share your request <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <ServiceHowItWorks slug={service.slug} />

      <ServiceAreaSection />

      <ServiceContactStrip />
    </main>
  );
}
