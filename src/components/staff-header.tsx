import Link from "next/link";

/**
 * Minimal header for the staff sign-in page: the brand and the small tagline
 * only, with no navigation links.
 */
export default function StaffHeader() {
  return (
    <>
      <div className="crown-ticker">
        <div className="container crown-ticker-inner">
          <span>Professional cleaning for homes, businesses and vehicles</span>
        </div>
      </div>
      <header className="site-header crown-header">
        <div className="container nav-wrap">
          <Link className="brand crown-brand" href="/" aria-label="Crown Cleaning Solutions home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none">
                <path d="m5 12 9 7 6-13 6 13 9-7-3 20H8L5 12Z" fill="currentColor" />
                <path d="M10 27h20" stroke="#0b1a30" strokeWidth="2" />
              </svg>
            </span>
            <span>Crown <span className="brand-light">Cleaning Solutions</span></span>
          </Link>
        </div>
      </header>
    </>
  );
}
