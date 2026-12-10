import { getHowItWorksSteps } from "@/lib/service-how-it-works";
import { getPublicServiceHowItWorks } from "@/lib/site-content";

/**
 * The shared "How it works" section for every service page. The text comes
 * from the CMS; `slug` decides whether the optional contract step is shown.
 */
export default async function ServiceHowItWorks({ slug }: { slug: string }) {
  const settings = await getPublicServiceHowItWorks();
  const steps = getHowItWorksSteps(settings, slug);

  return (
    <section
      className="crown-section crown-process-section"
      id="how-it-works"
      aria-labelledby="service-how-it-works-heading"
    >
      <div className="crown-container">
        <p className="crown-eyebrow">{settings.eyebrow}</p>
        <h2 id="service-how-it-works-heading">
          {settings.headingLead}
          <br />
          <span>{settings.headingAccent}</span>
        </h2>
        <div
          className={`crown-process-grid${steps.length === 3 ? " crown-process-grid-3" : ""}`}
        >
          {steps.map((item, index) => (
            <article key={item.key} tabIndex={0}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {index < steps.length - 1 && (
                <span className="crown-process-arrow" aria-hidden="true">→</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
