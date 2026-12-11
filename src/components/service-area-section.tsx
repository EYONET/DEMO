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
 *
 * On the homepage it is used with `source="home"`: the same design, but the text
 * on the left comes from the homepage Service area section, so nothing changes
 * in the CMS.
 */
export default async function ServiceAreaSection({
  source = "service",
  eyebrowPrefix = "",
  buttonHref = "/contact",
}: {
  source?: "service" | "home";
  eyebrowPrefix?: string;
  buttonHref?: string;
} = {}) {
  const [copy, homeArea, areas] = await Promise.all([
    getPublicServicePageArea(),
    getPublicHomeServiceArea(),
    getActiveServiceAreas(),
  ]);
  const items = buildServiceAreaItems(homeArea.primaryArea, areas);
  const text =
    source === "home"
      ? {
          eyebrow: homeArea.eyebrow,
          headingLead: homeArea.headingLead,
          headingAccent: homeArea.headingAccent,
          body: homeArea.body,
          buttonLabel: copy.buttonLabel,
        }
      : copy;

  return (
    <section
      className="crown-section crown-residential-coverage"
      id="service-area"
      aria-labelledby="service-area-heading"
    >
      <div className="crown-container crown-residential-coverage-grid">
        <div>
          <p className="crown-eyebrow">{eyebrowPrefix}{text.eyebrow}</p>
          <h2 id="service-area-heading">
            {text.headingLead}
            <br />
            <span>{text.headingAccent}</span>
          </h2>
          <p>{text.body}</p>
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
          <Link className="crown-button crown-button-secondary" href={buttonHref}>
            {text.buttonLabel} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
