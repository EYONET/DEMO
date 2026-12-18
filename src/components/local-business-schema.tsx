import { getSiteUrl } from "@/lib/site-url";

type Props = {
  email: string | null;
  phone: string | null;
  serviceNames: string[];
};

/**
 * Structured data that tells search engines who the business is, where it
 * works and what it offers. Nothing here is shown on the page.
 */
export default function LocalBusinessSchema({ email, phone, serviceNames }: Props) {
  const siteUrl = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Crown Cleaning Solutions",
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    description:
      "Professional commercial and residential cleaning in Denver and the surrounding metro area.",
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
    areaServed: [
      { "@type": "City", name: "Denver" },
      { "@type": "AdministrativeArea", name: "Denver metro area, Colorado" },
    ],
    ...(serviceNames.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Cleaning services",
            itemListElement: serviceNames.map((name) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name },
            })),
          },
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
