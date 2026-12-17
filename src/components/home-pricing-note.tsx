import Link from "next/link";
import styles from "./home-pricing-note.module.css";

/**
 * Small fixed homepage panel about pricing. It shows no prices: the team
 * confirms each quote after the customer shares the details of the job.
 */
export default function HomePricingNote() {
  return (
    <section className="crown-section" id="pricing" aria-labelledby="home-pricing-heading">
      <div className="crown-container">
        <div className={styles.panel}>
          <div>
            <p className={styles.eyebrow}>Pricing</p>
            <h2 id="home-pricing-heading" className={styles.heading}>
              Every space is different, so every quote is too.
            </h2>
            <p className={styles.intro}>
              We do not publish set prices. The cost depends on the service, the size of the
              space or vehicle, its condition, and any add-ons. Share your details and our team
              will confirm your price in USD before any work begins.
            </p>
          </div>
          <div>
            <p className={styles.shareTitle}>What to share with your request</p>
            <ul className={styles.list}>
              <li>The service you are interested in</li>
              <li>Your ZIP code or location</li>
              <li>The size of the space, or the type of vehicle</li>
              <li>Its current condition and any add-ons you want</li>
              <li>When you would like the work done</li>
            </ul>
            <Link className={`crown-button ${styles.cta}`} href="#quote">
              Request an estimate <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
