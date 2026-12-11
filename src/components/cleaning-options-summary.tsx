import Link from "next/link";
import { HOME_CLEANING_OPTIONS_HREF } from "@/lib/home-cleaning-options";
import {
  getPublicHomeCleaningOptions,
  getPublicResidentialCleaningOptions,
} from "@/lib/site-content";

/**
 * The Standard & Deep Cleaning summary cards. `source="residential"` reads the
 * Residential page's own CMS text (Site content → Residential: Standard & Deep);
 * `source="home"` reads the homepage text (home and car detailing).
 */
export default async function CleaningOptionsSummary({
  id = "cleaning-options",
  source = "home",
}: {
  id?: string;
  source?: "home" | "residential";
}) {
  const options =
    source === "residential"
      ? await getPublicResidentialCleaningOptions()
      : await getPublicHomeCleaningOptions();

  return (
    <section className="crown-section crown-standard-section" id={id}>
      <div className="crown-container">
        <div className="crown-section-heading crown-standard-heading">
          <div>
            <p className="crown-eyebrow">{options.eyebrow}</p>
            <h2>
              {options.headingLead}
              <br />
              <span>{options.headingAccent}</span>
            </h2>
          </div>
          <p>{options.intro}</p>
        </div>

        <div className="crown-standard-grid">
          <article className="crown-cleaning-option">
            <div className="crown-cleaning-option-header">
              <span className="crown-cleaning-option-number">01</span>
              <span className="crown-cleaning-option-label">{options.standard.label}</span>
            </div>
            <h3>{options.standard.title}</h3>
            <p>{options.standard.body}</p>
            <span className="crown-cleaning-recommendation">{options.standard.note}</span>
          </article>
          <article className="crown-cleaning-option crown-cleaning-option-deep">
            <div className="crown-cleaning-option-header">
              <span className="crown-cleaning-option-number">02</span>
              <span className="crown-cleaning-option-label">{options.deep.label}</span>
            </div>
            <h3>{options.deep.title}</h3>
            <p>{options.deep.body}</p>
            <span className="crown-cleaning-recommendation">{options.deep.note}</span>
          </article>
        </div>
        <div className="crown-cleaning-more">
          <Link className="crown-button crown-button-primary" href={HOME_CLEANING_OPTIONS_HREF}>
            {options.buttonLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
