import Link from "next/link";
import BrandMark from "@/components/brand-mark";

/**
 * Minimal header for the staff sign-in page: the brand and the small tagline
 * only, with no navigation links.
 */
export default function StaffHeader() {
  return (
    <>
      <div className="crown-ticker">
        <div className="container crown-ticker-inner">
          <span>Professional cleaning for your commercial and residential space</span>
        </div>
      </div>
      <header className="site-header crown-header">
        <div className="container nav-wrap">
          <Link className="brand crown-brand" href="/" aria-label="Crown Cleaning Solutions home">
            <BrandMark />
            <span>Crown <span className="brand-light">Cleaning Solutions</span></span>
          </Link>
        </div>
      </header>
    </>
  );
}
