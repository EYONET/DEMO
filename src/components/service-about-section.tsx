import Link from "next/link";
import { splitAboutParagraphs } from "@/lib/service-about";
import type { ServiceAboutSlug } from "@/lib/service-about";
import { getPublicServiceAbout } from "@/lib/site-content";

/** The "About this service" block shown on a service page. Text is edited in the CMS. */
export default async function ServiceAboutSection({ slug }: { slug: ServiceAboutSlug }) {
  const about = await getPublicServiceAbout(slug);

  return (
    <section
      className="crown-section crown-move-about"
      id="about-this-service"
      aria-labelledby="service-about-heading"
    >
      <div className="crown-container crown-move-about-grid">
        <div>
          <p className="crown-eyebrow">{about.eyebrow}</p>
          <h2 id="service-about-heading">
            {about.headingLead}
            {about.headingAccent && (
              <>
                <br />
                <span>{about.headingAccent}</span>
              </>
            )}
          </h2>
        </div>
        <div className="crown-move-about-copy">
          {splitAboutParagraphs(about.body).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <Link className="crown-button crown-button-primary" href="#estimate">
            {about.buttonLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
