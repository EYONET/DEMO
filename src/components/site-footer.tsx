import Link from "next/link";
import BrandMark from "@/components/brand-mark";
import ContactStrip from "@/components/contact-strip";
import FaqChat from "@/components/faq-chat";
import HashLinkScroll from "@/components/hash-link-scroll";
import PageAwareLink from "@/components/page-aware-link";
import { getAddedServiceLinks } from "@/lib/added-services";
import { getPublishedFaqTree } from "@/lib/faq";
import {
  getPublicContactDetails,
  getPublicFaqText,
  getPublicHomeCopy,
} from "@/lib/site-content";

export default async function SiteFooter() {
  const [homeCopy, contact, addedServices, faqNodes, faqText] = await Promise.all([
    getPublicHomeCopy(),
    getPublicContactDetails(),
    getAddedServiceLinks(),
    getPublishedFaqTree(),
    getPublicFaqText(),
  ]);

  return (
    <>
    <footer className="site-footer crown-footer">
      <div className="crown-container crown-footer-grid">
        <div className="crown-footer-brand">
          <Link className="brand crown-brand" href="/">
            <BrandMark />
            <span>Crown <span className="brand-light">Cleaning Solutions</span></span>
          </Link>
          <p>
            Send us your details. A team member will follow up to discuss your needs.
          </p>
          <ContactStrip contact={contact} variant="footer" />
        </div>
        <nav className="crown-footer-column" aria-label="Cleaning services">
          <h2>Services</h2>
          <Link href="/services/commercial-cleaning">Commercial Cleaning</Link>
          <Link href="/services/carpet-cleaning">Carpet Cleaning</Link>
          <Link href="/services/upholstery-cleaning">Upholstery Cleaning</Link>
          <Link href="/services/move-in-move-out-cleaning">Move-in / Move-out Cleaning</Link>
          <Link href="/services/residential-deep-cleaning">Residential Deep Cleaning</Link>
          <Link href="/services/post-construction-cleaning">Post-Construction Cleaning</Link>
          <Link href="/services/car-detailing">Car Detailing</Link>
          {addedServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>
          ))}
        </nav>
        <nav className="crown-footer-column" aria-label="Company information">
          <h2>Company</h2>
          <PageAwareLink to="about">About Crown</PageAwareLink>
          <Link href="/light-and-deep-cleaning">Standard &amp; Deep Cleaning</Link>
          {homeCopy.galleryEnabled && <Link href="/#gallery">Evidence of Craft</Link>}
          {homeCopy.beforeAfterEnabled && <Link href="/#before-after">Before &amp; after</Link>}
          <PageAwareLink to="feedback">Customer feedback</PageAwareLink>
        </nav>
        <nav className="crown-footer-column" aria-label="Customer inquiries">
          <h2>Inquiries</h2>
          <PageAwareLink to="areas">Service area</PageAwareLink>
          <Link href="/#protocol">How It Works</Link>
          <PageAwareLink to="contact">Contact</PageAwareLink>
          <Link className="crown-footer-cta" href="/#quote">
            Request an estimate <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
      <div className="crown-container crown-footer-bottom">
        <span>© {new Date().getFullYear()} Crown Cleaning Solutions</span>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-of-service">Terms of Service</Link>
        <span>Estimate requests require team follow-up and are not confirmed appointments.</span>
      </div>
    </footer>
    <HashLinkScroll />
    <FaqChat publishedNodes={faqNodes} contact={contact} textSettings={faqText} />
    </>
  );
}
