import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import apartmentImageOne from "../../img/a1.jpg";
import apartmentImageTwo from "../../img/a2.jpg";
import apartmentImageThree from "../../img/a3.jpg";
import CleaningOptionsSummary from "@/components/cleaning-options-summary";
import InquiryForm from "@/components/inquiry-form";
import SatisfactionGuarantee from "@/components/satisfaction-guarantee";
import ServiceHowItWorks from "@/components/service-how-it-works";
import ServiceContactStrip from "@/components/service-contact-strip";
import type { ActiveServiceArea } from "@/lib/site-content";
import { getStockServiceImageUrl, type PublishedService } from "@/lib/services";

const apartmentServices = [
  {
    title: "Professional Cleaning for Apartments",
    image: apartmentImageOne,
    alt: "A flat mop cleaning an apartment floor",
    description:
      "Apartment living has plenty of conveniences, but keeping everything clean can be difficult when life is busy. Crown’s apartment cleaning is designed to help you enjoy a spotless living space without the hassle.",
  },
  {
    title: "Condo Cleaning",
    image: apartmentImageTwo,
    alt: "Cleaning team members working together",
    description:
      "Condos can have distinct layouts and shared spaces that call for specialized cleaning. Crown’s condo-cleaning approach considers the needs of your home, including both the interior of your unit and common areas.",
  },
  {
    title: "Other Apartment Cleaning Services",
    image: apartmentImageThree,
    alt: "A cleaner vacuuming a living room",
    description:
      "Crown takes pride in offering exceptional cleaning services for other residential properties. The goal is to make your apartment a place you enjoy coming home to, with flexible scheduling to fit a busy lifestyle. Compare the home-cleaning options above to explore the types of cleaning available.",
  },
];

function ImageCard({
  title,
  image,
  alt,
  description,
  index,
}: {
  title: string;
  image: StaticImageData;
  alt: string;
  description: string;
  index: number;
}) {
  return (
    <article className="crown-residential-card">
      <div className="crown-residential-card-image">
        <Image src={image} alt={alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
        <span className="crown-image-label">
          Illustrative image · not Crown project work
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
          Discuss this service <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

function ServiceArea({
  areas,
}: {
  areas: ActiveServiceArea[];
}) {
  const additionalAreas = areas.filter((area) => {
    const city = area.city.trim().toLowerCase();
    const state = area.state.trim().toLowerCase();
    return !(
      ["aurora", "denver"].includes(city) &&
      ["co", "colorado"].includes(state)
    );
  });

  return (
    <section className="crown-section crown-residential-coverage" id="service-area">
      <div className="crown-container crown-residential-coverage-grid">
        <div>
          <p className="crown-eyebrow">Service area</p>
          <h2>
            A clean home,
            <br />
            <span>closer to you.</span>
          </h2>
          <p>
            Crown Cleaning Solutions serves Denver and the surrounding metro
            area. Share your ZIP code with the team to confirm whether your
            location is within the service area.
          </p>
        </div>
        <div className="crown-residential-area-card">
          <span className="crown-residential-area-label">Currently listed</span>
          <ul>
            <li>Denver and the Metro Area, Colorado</li>
            {additionalAreas.map((area) => (
              <li key={area.id}>
                <span>{area.city}, {area.state}</span>
                {area.map_url && (
                  <a href={area.map_url} target="_blank" rel="noreferrer">
                    View map <span aria-hidden="true">↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p>ZIP-code confirmation required</p>
          <Link className="crown-button crown-button-secondary" href="/contact">
            Ask about your location <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ResidentialDeepCleaningPage({
  services,
  serviceAreas,
}: {
  services: PublishedService[];
  serviceAreas: ActiveServiceArea[];
}) {
  return (
    <main id="main">
      <section className="crown-residential-hero">
        <Image
          className="crown-residential-hero-image"
          src={getStockServiceImageUrl("residential_deep", 1800)}
          alt="Illustrative stock image of a clean home; not Crown project work"
          fill
          preload
          sizes="100vw"
        />
        <div className="crown-residential-hero-overlay" />
        <div className="crown-container crown-residential-hero-grid">
          <div className="crown-residential-hero-copy">
            <p className="crown-eyebrow">Residential cleaning</p>
            <h1>
              Residential Deep Cleaning
              <span>Denver &amp; Metro Area</span>
            </h1>
            <p>
              A busy schedule can make it hard to keep up with cleaning. Crown
              is a phone call away, and our experienced cleaners can handle the
              work while you relax or get on with your day. Explore Standard,
              Deep, and move-in / move-out options below to discuss what a
              visit may include. Send an estimate request and the team will
              follow up about your space and service needs.
            </p>
            <div className="crown-residential-hero-actions">
              <Link className="crown-button crown-button-primary" href="#residential-services">
                Explore cleaning options <span aria-hidden="true">↓</span>
              </Link>
              <Link className="crown-button crown-button-secondary" href="#how-it-works">
                How it works
              </Link>
            </div>
            <span className="crown-residential-photo-note">
              Illustrative stock image · not Crown project work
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
              <p className="crown-eyebrow">Homes of different sizes</p>
              <h2>
                Apartment Cleaning
                <br />
                <span>Services in Colorado</span>
              </h2>
            </div>
            <p>
              Apartment and condo cleaning can be shaped around the layout of
              your home, shared spaces, and day-to-day routine.
            </p>
          </div>
          <div className="crown-residential-card-grid">
            {apartmentServices.map((service, index) => (
              <ImageCard key={service.title} {...service} index={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <SatisfactionGuarantee />

      <ServiceHowItWorks slug="residential-deep-cleaning" />

      <ServiceContactStrip />

      <ServiceArea areas={serviceAreas} />
    </main>
  );
}
