import { getPublicSatisfactionGuarantee } from "@/lib/site-content";

/**
 * The shared 100% satisfaction guarantee band, used on the homepage and on
 * every service page. The text comes from the CMS.
 */
export default async function SatisfactionGuarantee() {
  const guarantee = await getPublicSatisfactionGuarantee();

  return (
    <section
      className="crown-commercial-guarantee"
      aria-labelledby="satisfaction-guarantee-heading"
    >
      <div className="crown-container crown-commercial-guarantee-grid">
        <div className="crown-commercial-guarantee-mark" aria-hidden="true">
          {guarantee.markText}
        </div>
        <div>
          <p className="crown-eyebrow">{guarantee.eyebrow}</p>
          <h2 id="satisfaction-guarantee-heading">{guarantee.heading}</h2>
          <p>{guarantee.body}</p>
        </div>
      </div>
    </section>
  );
}
