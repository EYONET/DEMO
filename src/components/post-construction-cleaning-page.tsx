import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

const requestDetails = [
  "Type of property and areas to discuss",
  "Current stage of the project",
  "Approximate size of the areas",
  "Your ZIP code and preferred way to be contacted",
];

export default function PostConstructionCleaningPage({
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
          alt="Illustrative stock image of a construction work area; not Crown project work"
          fill
          preload
          sizes="100vw"
        />
        <div className="crown-service-request-overlay" />
        <div className="crown-container crown-service-request-grid crown-service-request-grid-reversed">
          <div className="crown-service-request-copy">
            <p className="crown-eyebrow">Post-construction cleaning</p>
            <h1>
              A new space
              <span>after the work</span>
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>
              Share a few details about the property and project so Crown can
              follow up to discuss your post-construction cleaning request,
              scope, and availability.
            </p>
            <Link className="crown-button crown-button-primary" href="#request-details">
              Details to share <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-service-request-photo-note">
              Illustrative stock image · not Crown project work
            </span>
          </div>
          <div className="crown-service-request-form" id="estimate">
            <InquiryForm services={services} defaultServiceId={service.id} />
          </div>
        </div>
      </section>

      <section
        className="crown-section crown-service-request-details"
        id="request-details"
        aria-labelledby="construction-details-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">Help us understand the project</p>
              <h2 id="construction-details-heading">
                Put the important
                <br />
                <span>context in your request.</span>
              </h2>
            </div>
            <p>
              Use the optional message field to describe the space and what
              you would like the team to review. The requested scope is
              confirmed with Crown.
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
            Worksite conditions, requested tasks, and timing are discussed
            with Crown. An inquiry does not confirm that a project is within
            scope or reserve a service date.
          </p>
        </div>
      </section>

      <section
        className="crown-section crown-service-request-process"
        aria-labelledby="construction-process-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">What happens next</p>
              <h2 id="construction-process-heading">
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
          <div className="crown-service-request-process-grid">
            <article>
              <span>01</span>
              <h3>Share the project context</h3>
              <p>
                Describe the property, project stage, and areas you want to
                discuss.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Discuss the requested scope</h3>
              <p>
                Crown will follow up to review the request and clarify the
                details.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Confirm next steps</h3>
              <p>
                Confirm service scope and availability directly with Crown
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
        className="crown-section crown-service-request-coverage"
        aria-labelledby="construction-coverage-heading"
      >
        <div className="crown-container crown-service-request-coverage-grid">
          <div>
            <p className="crown-eyebrow">Service area</p>
            <h2 id="construction-coverage-heading">
              Post-construction cleaning
              <br />
              <span>around Denver.</span>
            </h2>
            <p>
              Crown serves Denver and the surrounding metro area. Include your
              ZIP code so the team can confirm whether your project location
              is within the service area.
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
