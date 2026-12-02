import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

const requestDetails = [
  "Property type and approximate number of rooms",
  "Larger carpeted areas and stairs",
  "Which floors have carpet",
  "Pet-related concerns or other priorities",
];

export default function CarpetCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  return (
    <main id="main">
      <section className="crown-carpet-hero">
        <Image
          className="crown-carpet-hero-image"
          src={getStockServiceImageUrl(service.category, 1800)}
          alt="Illustrative stock image of a carpeted room; not Crown project work"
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
            <p className="crown-eyebrow">Carpet cleaning</p>
            <h1>
              Carpet care
              <span>for your space</span>
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>
              Tell Crown about the carpeted areas you would like to discuss.
              Add room count, stairs, floors, and any special requests to your
              message so the team can follow up about scope and availability.
            </p>
            <Link className="crown-button crown-button-primary" href="#details">
              Details to share <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-carpet-photo-note">
              Illustrative stock image · not Crown project work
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
              <p className="crown-eyebrow">Help us understand your request</p>
              <h2 id="carpet-details-heading">
                A few details help
                <br />
                <span>start the conversation.</span>
              </h2>
            </div>
            <p>
              The shared estimate form keeps things simple. Use its message
              field for any details or requests you want the team to review.
            </p>
          </div>
          <ul className="crown-carpet-detail-grid">
            {requestDetails.map((detail, index) => (
              <li key={detail}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{detail}</h3>
              </li>
            ))}
          </ul>
          <p className="crown-carpet-options-note">
            If you have pet-related concerns or a preferred drying window,
            mention them in your request. The team can discuss options and
            availability with you.
          </p>
        </div>
      </section>

      <section
        className="crown-section crown-carpet-process"
        aria-labelledby="carpet-process-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">What happens next</p>
              <h2 id="carpet-process-heading">
                Request first.
                <br />
                <span>Then confirm the details.</span>
              </h2>
            </div>
            <p>
              Sending an estimate request starts a conversation; it does not
              reserve a date or confirm an appointment.
            </p>
          </div>
          <div className="crown-carpet-process-grid">
            <article>
              <span>01</span>
              <h3>Describe your space</h3>
              <p>
                Share your ZIP code and the carpeted areas or priorities you
                would like to discuss.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Hear from the team</h3>
              <p>
                Crown will follow up to discuss your request and any questions
                about available options.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Confirm scope</h3>
              <p>
                Confirm service details and availability directly with Crown
                before arranging a visit.
              </p>
            </article>
          </div>
          <Link className="crown-button crown-button-primary" href="#estimate">
            Request an estimate <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section
        className="crown-section crown-carpet-coverage"
        aria-labelledby="carpet-coverage-heading"
      >
        <div className="crown-container crown-carpet-coverage-grid">
          <div>
            <p className="crown-eyebrow">Service area</p>
            <h2 id="carpet-coverage-heading">
              Carpet cleaning
              <br />
              <span>around Denver.</span>
            </h2>
            <p>
              Crown serves Denver and the surrounding metro area. Include your
              ZIP code so the team can confirm whether your location is within
              the service area.
            </p>
          </div>
          <div className="crown-carpet-area-card">
            <span>Denver and the Metro Area, Colorado</span>
            <p>ZIP-code confirmation required</p>
          </div>
        </div>
      </section>
    </main>
  );
}
