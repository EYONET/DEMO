import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

export default function MoveInMoveOutCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  return (
    <main id="main">
      <section className="crown-move-hero">
        <Image
          className="crown-move-hero-image"
          src={getStockServiceImageUrl(service.category, 1800)}
          alt="Illustrative stock image of a home interior; not Crown project work"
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
            <p className="crown-eyebrow">A fresh start for your next chapter</p>
            <h1>
              Move-In / Move-Out
              <span>Cleaning Services</span>
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>
              Moving brings enough to organize. Whether you’re preparing to
              leave or settle in, share the details that matter—from floor care
              to the inside of cabinets or appliances. The team will follow up
              to discuss the requested scope and availability.
            </p>
            <Link className="crown-button crown-button-primary" href="#estimate">
              Request an estimate <span aria-hidden="true">↗</span>
            </Link>
            <span className="crown-move-photo-note">
              Illustrative stock image · not Crown project work
            </span>
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-options" aria-labelledby="move-options-heading">
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">Cleaning around a move</p>
              <h2 id="move-options-heading">
                Two moments.<br />
                <span>One fresh start.</span>
              </h2>
            </div>
            <p>
              Moving out and moving in come with different priorities. Tell
              Crown which stage you’re at and what you’d like to discuss.
            </p>
          </div>
          <div className="crown-move-options-grid">
            <article className="crown-move-option">
              <span className="crown-move-option-number">01 / Move-out</span>
              <h3>Prepare for the handoff</h3>
              <p>
                A move-out request can help you plan around packing and the
                transition. Share the rooms and tasks you want to discuss,
                including floor care or cabinet and appliance interiors.
              </p>
              <Link className="crown-move-option-link" href="#estimate">
                Request move-out cleaning <span aria-hidden="true">↗</span>
              </Link>
            </article>
            <article className="crown-move-option">
              <span className="crown-move-option-number">02 / Move-in</span>
              <h3>Settle into your next space</h3>
              <p>
                Before you unpack, describe what matters for the space you’re
                moving into. The team can discuss your requested tasks and
                confirm the service details with you.
              </p>
              <Link className="crown-move-option-link" href="#estimate">
                Request move-in cleaning <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-reasons" aria-labelledby="move-reasons-heading">
        <div className="crown-container">
          <div className="crown-section-heading crown-move-reasons-heading">
            <div>
              <p className="crown-eyebrow">A little more breathing room</p>
              <h2 id="move-reasons-heading">
                Make space for<br />
                <span>what comes next.</span>
              </h2>
            </div>
            <p>
              A move has plenty of moving parts. A clear request helps you
              share your priorities before the team follows up.
            </p>
          </div>
          <div className="crown-move-reasons-grid">
            <article className="crown-move-reason">
              <span>01</span>
              <h3>Save time for the move</h3>
              <p>
                Add cleaning to your plan and keep your attention on the many
                other details involved in a move.
              </p>
            </article>
            <article className="crown-move-reason">
              <span>02</span>
              <h3>Make your priorities clear</h3>
              <p>
                Note the property type, approximate size, and whether you need
                move-in or move-out cleaning so the team can discuss your
                request.
              </p>
            </article>
            <article className="crown-move-reason">
              <span>03</span>
              <h3>Plan with fewer unknowns</h3>
              <p>
                Share your ZIP code and preferred details. The team will
                confirm coverage, scope, and availability with you.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-about" aria-labelledby="move-about-heading">
        <div className="crown-container crown-move-about-grid">
          <div>
            <p className="crown-eyebrow">About this service</p>
            <h2 id="move-about-heading">
              A clean transition,<br />
              <span>planned together.</span>
            </h2>
          </div>
          <div className="crown-move-about-copy">
            <p>
              Crown Cleaning Solutions offers move-in and move-out cleaning
              requests in Denver and the surrounding metro area. Share the type
              of move,
              property details, and areas you’d like to discuss.
            </p>
            <p>
              A team member will follow up to clarify the requested scope and
              availability. Submitting a request does not reserve a date or
              confirm an appointment.
            </p>
            <Link className="crown-button crown-button-primary" href="#estimate">
              Share your request <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="crown-section crown-move-process" aria-labelledby="move-process-heading">
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">How it works</p>
              <h2 id="move-process-heading">
                From request<br />
                <span>to next steps.</span>
              </h2>
            </div>
            <p>
              The online form starts a conversation. The team must confirm
              details and availability with you directly.
            </p>
          </div>
          <div className="crown-process-grid crown-move-process-grid">
            <article>
              <span>01</span>
              <h3>Share the details</h3>
              <p>
                Choose move-in, move-out, or both, and provide your ZIP code
                and any useful property details.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Discuss your request</h3>
              <p>
                A team member follows up to talk through the requested tasks
                and answer questions.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Confirm with the team</h3>
              <p>
                Coverage, scope, and availability are confirmed directly. The
                request itself is not a booked appointment.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="crown-section crown-coverage-section crown-move-coverage" aria-labelledby="move-coverage-heading">
        <div className="crown-container crown-coverage-grid">
          <div>
            <p className="crown-eyebrow">Service area</p>
            <h2 id="move-coverage-heading">
              Moving in<br />
              <span>the Denver area?</span>
            </h2>
            <p>
              Crown serves Denver and the surrounding metro area. Share your
              ZIP code so the team can confirm whether your location is within
              the service area.
            </p>
          </div>
          <div className="crown-city-list">
            <span>Denver and the Metro Area, Colorado</span>
            <p>ZIP-code confirmation required</p>
          </div>
        </div>
      </section>
    </main>
  );
}
