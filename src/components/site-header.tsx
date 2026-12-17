import Link from "next/link";
import BrandMark from "@/components/brand-mark";
import MobileNavigation from "@/components/mobile-navigation";
import PageAwareLink from "@/components/page-aware-link";
import { getAddedServiceLinks } from "@/lib/added-services";
import { getPublicHomeCopy } from "@/lib/site-content";

export default async function SiteHeader() {
  const [homeCopy, addedServices] = await Promise.all([
    getPublicHomeCopy(),
    getAddedServiceLinks(),
  ]);

  return (
    <>
      <div className="crown-ticker">
        <div className="container crown-ticker-inner">
          <span>Professional cleaning for your commercial and residential space</span>
          <PageAwareLink to="estimate">Request an estimate <span aria-hidden="true">↗</span></PageAwareLink>
        </div>
      </div>
      <header className="site-header crown-header">
        <div className="container nav-wrap">
          <Link className="brand crown-brand" href="/" aria-label="Crown Cleaning Solutions home">
            <BrandMark />
            <span>Crown <span className="brand-light">Cleaning Solutions</span></span>
          </Link>
          <MobileNavigation
            showBeforeAfter={homeCopy.beforeAfterEnabled}
            addedServices={addedServices}
          />
        </div>
      </header>
    </>
  );
}
