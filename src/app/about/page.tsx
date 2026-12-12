import type { Metadata } from "next";
import AboutStory from "@/components/about-story";
import ServiceAreaSection from "@/components/service-area-section";
import ServiceContactStrip from "@/components/service-contact-strip";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL } from "@/lib/homepage-about";
import { DEFAULT_HOMEPAGE_HERO_IMAGE_URL } from "@/lib/homepage-hero";
import { getPublicAboutPage } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About Us | Crown Cleaning Solutions",
  description:
    "Learn how Crown Cleaning Solutions works: every request starts with a direct conversation, serving Denver and the surrounding metro area.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const about = await getPublicAboutPage();

  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <AboutStory
          id="about-main"
          section={about.main}
          fallbackImageUrl={DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL}
          asH1
        />
        <AboutStory
          id="about-second"
          section={about.second}
          fallbackImageUrl={DEFAULT_HOMEPAGE_HERO_IMAGE_URL}
          reverse
        />
        <ServiceAreaSection source="home" buttonHref="/#quote" />
        <ServiceContactStrip
          id="about-contact-bottom"
          estimateHref="/#quote"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
