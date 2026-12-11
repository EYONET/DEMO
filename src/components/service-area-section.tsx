import Link from "next/link";
import { buildServiceAreaItems } from "@/lib/service-page-area";
import {
  getActiveServiceAreas,
  getPublicHomeServiceArea,
  getPublicServicePageArea,
} from "@/lib/site-content";

/**
 * The shared Service area section for every service page. The text on the left
 * is edited under Site content → Service pages: Service area. The list on the
 * right comes from the homepage Service area section (main area, ZIP note) and
 * the "Service areas" list.
 */
export default async function ServiceAreaSection() {
  const [copy, homeArea, areas] = await Promise.all([
    getPublicServicePageArea(),
    getPublicHomeServiceArea(),
    getActiveServiceAreas(),
  ]);
  const items = buildServiceAreaItems(homeArea.primaryArea, areas);

  return (
    <section
      className="crown-section crown-residential-coverage"
      id="service-area"
      aria-labelledby="service-area-heading"
    >
      <div className="crown-container crown-residential-coverage-grid">
        <div>
          <p className="crown-eyebrow">{copy.eyebrow}</p>
          <h2 id="service-area-heading">
            {copy.headingLead}
            <br />
            <span>{copy.headingAccent}</span>
          </h2>
          <p>{copy.body}</p>
        </div>
        <div className="crown-residential-area-card">
          <span className="crown-residential-area-label">Currently listed</span>
          {items.length > 0 && (
            <ul>
              {items.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  {item.mapUrl && (
                    <a href={item.mapUrl} target="_blank" rel="noreferrer">
                      View map <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
          {homeArea.zipNote && <p>{homeArea.zipNote}</p>}
          <Link className="crown-button crown-button-secondary" href="/contact">
            {copy.buttonLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
