import InquiryNoticeText from "@/components/inquiry-notice-text";
import Image from "next/image";
import { splitAboutParagraphs } from "@/lib/about-page";
import type { AboutPageSection } from "@/lib/about-page";
import { getHomepageImageUrl } from "@/lib/homepage-media";

/**
 * One About block: image and text side by side, using the homepage About
 * design. `reverse` puts the text on the left and the image on the right
 * (on phones the image always comes first).
 */
export default function AboutStory({
  section,
  fallbackImageUrl,
  id,
  reverse = false,
  asH1 = false,
}: {
  section: AboutPageSection;
  fallbackImageUrl: string;
  id: string;
  reverse?: boolean;
  asH1?: boolean;
}) {
  const Heading = asH1 ? "h1" : "h2";
  const paragraphs = splitAboutParagraphs(section.body);

  return (
    <section
      className="crown-section"
      id={id}
      aria-labelledby={`${id}-heading`}
    >
      <div
        className={`crown-container crown-story-grid${reverse ? " crown-story-grid-reverse" : ""}`}
      >
        <div className="crown-story-image crown-story-image-framed">
          <Image
            src={
              section.imagePath
                ? getHomepageImageUrl(section.imagePath)
                : fallbackImageUrl
            }
            alt={section.imageAlt}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <span className="crown-image-label">
            {section.isProjectPhoto
              ? "Crown project photo · shared with permission"
              : "Illustrative stock image · not a Crown project"}
          </span>
        </div>
        <div className="crown-story-copy">
          <p className="crown-eyebrow">{section.eyebrow}</p>
          <Heading id={`${id}-heading`}>
            {section.headingLead}
            {section.headingAccent && (
              <>
                <br />
                <span>{section.headingAccent}</span>
              </>
            )}
          </Heading>
          {paragraphs.map((paragraph, index) => (
            <p key={index}><InquiryNoticeText text={paragraph} /></p>
          ))}
        </div>
      </div>
    </section>
  );
}
