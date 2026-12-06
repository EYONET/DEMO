import Link from "next/link";
import ContactStrip from "@/components/contact-strip";
import { getPublicContactDetails, getPublicHomeCopy } from "@/lib/site-content";

export default async function SiteFooter() {
  const [homeCopy, contact] = await Promise.all([
    getPublicHomeCopy(),
    getPublicContactDetails(),
  ]);

  return (
    <footer className="site-footer crown-footer">
      <div className="crown-container crown-footer-grid">
        <div className="crown-footer-brand">
          <Link className="brand crown-brand" href="/">
            <span className="brand-mark" aria-hidden="true">♛</span>
            <span>Crown <span className="brand-light">Cleaning Solutions</span></span>
          </Link>
          <p>
            Service information for Denver and the metro area. ZIP-code
            confirmation is required.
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
        </nav>
        <nav className="crown-footer-column" aria-label="Company information">
          <h2>Company</h2>
          <Link href="/#about">About Crown</Link>
          <Link href="/light-and-deep-cleaning">Standard &amp; Deep Cleaning</Link>
          {homeCopy.galleryEnabled && <Link href="/#gallery">Evidence of Craft</Link>}
          {homeCopy.beforeAfterEnabled && <Link href="/#before-after">Before &amp; after</Link>}
          <Link href="/#testimonials">Customer feedback</Link>
        </nav>
        <nav className="crown-footer-column" aria-label="Customer inquiries">
          <h2>Inquiries</h2>
          <Link href="/#service-area">Service area</Link>
          <Link href="/#protocol">How It Works</Link>
          <Link href="/contact">Contact</Link>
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
  );
}
