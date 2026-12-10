import Image from "next/image";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceHowItWorks from "@/components/service-how-it-works";
import type { PublishedService } from "@/lib/services";
import { getStockServiceImageUrl } from "@/lib/services";

const detailingLevels = [
  {
    number: "01",
    title: "Standard Car Detailing",
    heading: "A starting point for vehicle care",
    description:
      "Share the type of vehicle and the areas you would like to discuss. Crown will follow up to confirm the requested tasks and scope.",
  },
  {
    number: "02",
    title: "Deep Car Detailing",
    heading: "A request for more detailed care",
    description:
      "Tell the team about the vehicle's condition and the details you want to address. The specific work included is confirmed with Crown.",
  },
];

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

      <section
        className="crown-section crown-car-levels"
        id="detailing-levels"
        aria-labelledby="car-levels-heading"
      >
        <div className="crown-container">
          <div className="crown-section-heading">
            <div>
              <p className="crown-eyebrow">Two levels to discuss</p>
              <h2 id="car-levels-heading">
                Start with the level
                <br />
                <span>that suits your request.</span>
              </h2>
            </div>
            <p>
              Standard and Deep are options for both residential cleaning and
              car detailing. The home-cleaning checklist does not describe
              vehicle tasks; Crown confirms car-detailing scope with you.
            </p>
          </div>
          <div className="crown-car-level-grid">
            {detailingLevels.map((level) => (
              <article className="crown-car-level-card" key={level.number}>
                <span>{level.number} / Car detailing option</span>
                <h3>{level.title}</h3>
                <h4>{level.heading}</h4>
                <p>{level.description}</p>
              </article>
            ))}
          </div>
          <p className="crown-car-level-note">
            In the optional message field, mention whether you are interested
            in Standard or Deep Car Detailing. Car Detailing remains the
            service selection on the request form.
          </p>
        </div>
      </section>

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="car-detailing" />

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
