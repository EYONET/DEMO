import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

const facilityTypes = [
  "Office buildings",
  "Apartments and condominiums",
  "Hotels",
  "Restaurants",
  "Country clubs",
  "Fitness centers",
];

const cleaningAreas = [
  {
    number: "01",
    title: "Restrooms",
    tasks: [
      "Empty waste bins and replace liners.",
      "Clean and sanitize sinks, toilets, urinals, counters, partitions, and grab bars.",
      "Clean mirrors, dispensers, floors, and tiled surfaces.",
      "Refill soap and paper dispensers when supplies are available.",
      "Dust vents and ledges, and spot-clean doors and frames.",
    ],
  },
  {
    number: "02",
    title: "Kitchens and break rooms",
    tasks: [
      "Empty waste bins and replace liners.",
      "Clean tables, counters, backsplashes, and sinks.",
      "Clean coffee equipment and sanitize shared touchpoints.",
      "Sweep and mop floors; dust vents, grilles, and ledges.",
      "Clean microwave interiors and exteriors, and wipe refrigerator surfaces and interiors.",
    ],
  },
  {
    number: "03",
    title: "Offices and shared interiors",
    tasks: [
      "Remove waste and dust from furniture, desks, counters, phones, and exposed equipment.",
      "Dust partitions, cabinets, chairs, vents, fixtures, and blinds.",
      "Clean entry glass, interior glass, doors, and frames.",
      "Vacuum carpets, including edges and areas beneath desks where accessible.",
      "Wipe visible fingerprints from desks and other suitable surfaces.",
    ],
  },
  {
    number: "04",
    title: "Floors and additional areas",
    tasks: [
      "Sweep and mop hard floors.",
      "Vacuum carpeted areas.",
      "Discuss machine care and maintenance for suitable VCT floors.",
      "Ask the team about window-cleaning or deep-carpet requests and their scope.",
    ],
  },
];

export default function CommercialCleaningPage({
  services,
  service,
}: {
  services: PublishedService[];
  service: PublishedService;
}) {
  return (
    <main id="main">
      <section className="crown-commercial-hero">
        <Image
          className="crown-commercial-hero-image"
          src={getStockServiceImageUrl(service.category, 1800)}
          alt="Illustrative stock image of a commercial interior; not Crown project work"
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
            <p className="crown-eyebrow">Commercial cleaning</p>
            <h1>
              Cleaning for
              <span>your business</span>
              <small>Denver &amp; Metro Area</small>
            </h1>
            <p>
              From workplaces to guest-facing facilities, describe the space
              and the areas you would like to discuss. Include its approximate
              size and preferred cleaning frequency in your message. The team
              will follow up about scope and availability.
            </p>
            <Link className="crown-button crown-button-primary" href="#facilities">
              Explore facility types <span aria-hidden="true">↓</span>
            </Link>
            <span className="crown-commercial-photo-note">
              Illustrative stock image · not Crown project work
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
              <p className="crown-eyebrow">Commercial spaces</p>
              <h2 id="commercial-facilities-heading">
                Cleaning for a range
                <br />
                <span>of facilities.</span>
              </h2>
            </div>
            <p>
              Share what kind of facility you manage and what areas matter
              most. The team can discuss the requested scope with you.
            </p>
          </div>
          <ul className="crown-commercial-facility-grid">
            {facilityTypes.map((facility, index) => (
              <li key={facility}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{facility}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="crown-commercial-guarantee"
        aria-labelledby="commercial-guarantee-heading"
      >
        <div className="crown-container crown-commercial-guarantee-grid">
          <div className="crown-commercial-guarantee-mark" aria-hidden="true">
            100%
          </div>
          <div>
            <p className="crown-eyebrow">Crown's satisfaction guarantee</p>
            <h2 id="commercial-guarantee-heading">
              Your satisfaction matters.
            </h2>
            <p>
              If you are unhappy with any part of your cleaning, contact Crown
              within 48 hours. The team will return to touch up the areas
              you are dissatisfied with.
            </p>
          </div>
        </div>
      </section>

      <section
        className="crown-section crown-commercial-scope"
        aria-labelledby="commercial-scope-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">Areas of attention</p>
              <h2 id="commercial-scope-heading">
                A closer look at
                <br />
                <span>the cleaning scope.</span>
              </h2>
            </div>
            <p>
              Use the checklist to identify areas you would like to discuss.
              The final task list and scope are confirmed with the team.
            </p>
          </div>
          <div className="crown-commercial-scope-grid">
            {cleaningAreas.map((area) => (
              <article className="crown-commercial-scope-card" key={area.number}>
                <span>{area.number} / Checklist</span>
                <h3>{area.title}</h3>
                <ul>
                  {area.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="crown-section crown-commercial-process" aria-labelledby="commercial-process-heading">
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">Start with a request</p>
              <h2 id="commercial-process-heading">
                From facility details
                <br />
                <span>to next steps.</span>
              </h2>
            </div>
            <p>
              An estimate request starts a conversation; it does not reserve a
              service date or confirm an appointment.
            </p>
          </div>
          <div className="crown-commercial-process-grid">
            <article>
              <span>01</span>
              <h3>Describe the space</h3>
              <p>
                Share your facility type, approximate size, ZIP code, and
                cleaning priorities in the request.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Discuss the checklist</h3>
              <p>
                The team will follow up to discuss which areas and tasks match
                your request.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Confirm availability</h3>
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
        className="crown-section crown-commercial-coverage"
        aria-labelledby="commercial-coverage-heading"
      >
        <div className="crown-container crown-commercial-coverage-grid">
          <div>
            <p className="crown-eyebrow">Service area</p>
            <h2 id="commercial-coverage-heading">
              Serving businesses
              <br />
              <span>around Denver.</span>
            </h2>
            <p>
              Crown serves Denver and the surrounding metro area. Share your
              ZIP code so the team can confirm whether your facility is within
              the service area.
            </p>
          </div>
          <div className="crown-commercial-area-card">
            <span>Denver and the Metro Area, Colorado</span>
            <p>ZIP-code confirmation required</p>
          </div>
        </div>
      </section>
    </main>
  );
}
