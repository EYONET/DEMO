import Link from "next/link";
import { getPublicContactDetails } from "@/lib/site-content";

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/**
 * The "Reach the team directly" strip for the service pages. It has the same
 * design as the homepage strip and shows the details saved under
 * Site content → Contact information.
 */
export default async function ServiceContactStrip() {
  const contact = await getPublicContactDetails();

  return (
    <section
      className="crown-contact-strip-section"
      id="service-contact"
      aria-labelledby="service-contact-heading"
    >
      <div className="crown-container crown-contact-strip-layout">
        <div className="crown-contact-strip-copy">
          <p className="crown-eyebrow">Direct contact</p>
          <h2 id="service-contact-heading">Reach the team <span>directly.</span></h2>
          <p>
            Prefer to call or email? Reach out during business hours or{" "}
            <Link href="#estimate">send an estimate request</Link>.
          </p>
        </div>
        {contact.phone || contact.alternatePhone || contact.email || contact.businessHours ? (
          <div className="crown-contact-strip-cards">
            {contact.phone && (
              <div className="crown-contact-card">
                <span>Phone</span>
                <a href={toTelHref(contact.phone)}>{contact.phone}</a>
              </div>
            )}
            {contact.alternatePhone && (
              <div className="crown-contact-card">
                <span>Additional phone</span>
                <a href={toTelHref(contact.alternatePhone)}>{contact.alternatePhone}</a>
              </div>
            )}
            {contact.email && (
              <div className="crown-contact-card">
                <span>Email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
            )}
            {contact.businessHours && (
              <div className="crown-contact-card">
                <span>Business hours</span>
                <strong>{contact.businessHours}</strong>
              </div>
            )}
          </div>
        ) : (
          <div className="crown-contact-strip-cards">
            <div className="crown-contact-card">
              <span>Contact page</span>
              <Link href="/contact">View contact details ↗</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
