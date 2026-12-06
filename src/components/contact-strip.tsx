import type { PublicContactDetails } from "@/lib/site-content";

type ContactStripProps = {
  contact: PublicContactDetails;
  /** "hero" sits under the hero button; "footer" is a stacked list. */
  variant?: "hero" | "footer";
};

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export default function ContactStrip({
  contact,
  variant = "hero",
}: ContactStripProps) {
  const { phone, alternatePhone, email, businessHours } = contact;

  if (!phone && !alternatePhone && !email && !businessHours) {
    return null;
  }

  return (
    <ul
      className={`contact-strip contact-strip-${variant}`}
      aria-label="Contact details"
    >
      {phone && (
        <li>
          <a href={toTelHref(phone)}>{phone}</a>
        </li>
      )}
      {alternatePhone && (
        <li>
          <a href={toTelHref(alternatePhone)}>{alternatePhone}</a>
        </li>
      )}
      {email && (
        <li>
          <a href={`mailto:${email}`}>{email}</a>
        </li>
      )}
      {businessHours && <li>{businessHours}</li>}
    </ul>
  );
}
