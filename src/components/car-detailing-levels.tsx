import { getPublicCarDetailingLevels } from "@/lib/site-content";

/** The "two levels" section of the Car Detailing page. Text comes from the CMS. */
export default async function CarDetailingLevels() {
  const levels = await getPublicCarDetailingLevels();
  const cards = [levels.standard, levels.deep];

  return (
    <section
      className="crown-section crown-car-levels"
      id="detailing-levels"
      aria-labelledby="car-levels-heading"
    >
      <div className="crown-container">
        <div className="crown-section-heading">
          <div>
            <p className="crown-eyebrow">{levels.eyebrow}</p>
            <h2 id="car-levels-heading">
              {levels.headingLead}
              <br />
              <span>{levels.headingAccent}</span>
            </h2>
          </div>
          <p>{levels.intro}</p>
        </div>
        <div className="crown-car-level-grid">
          {cards.map((card, index) => (
            <article className="crown-car-level-card" key={index}>
              <span>{String(index + 1).padStart(2, "0")} / {card.label}</span>
              <h3>{card.title}</h3>
              <h4>{card.heading}</h4>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
        {levels.note && <p className="crown-car-level-note">{levels.note}</p>}
      </div>
    </section>
  );
}
