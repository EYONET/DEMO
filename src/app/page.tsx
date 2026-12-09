import Image from "next/image";
import Link from "next/link";
import FaqChat from "@/components/faq-chat";
import FeaturableReviews from "@/components/featurable-reviews";
import InquiryForm from "@/components/inquiry-form";
import ServiceCarousel from "@/components/service-carousel";
import ServiceCard from "@/components/service-card";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getPublishedFaqTree } from "@/lib/faq";
import {
  getHomepageBeforeAfterPairs,
  getHomepageGalleryImages,
  getHomepageImageUrl,
} from "@/lib/homepage-media";
import { getPublishedServices } from "@/lib/services";
import {
  DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL,
  splitAboutParagraphs,
} from "@/lib/homepage-about";
import { DEFAULT_HOMEPAGE_HERO_IMAGE_URL } from "@/lib/homepage-hero";
import { CUSTOMER_FEEDBACK_HREF } from "@/lib/customer-feedback";
import { HOME_CLEANING_OPTIONS_HREF } from "@/lib/home-cleaning-options";
import { buildServiceAreaLabels } from "@/lib/home-service-area";
import {
  getActiveServiceAreas,
  getPublicContactDetails,
  getPublicCustomerFeedback,
  getPublicHomeAbout,
  getPublicHomeCleaningOptions,
  getPublicHomeCopy,
  getPublicHomeHero,
  getPublicHomeServiceArea,
} from "@/lib/site-content";

function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function splitHeadline(headline: string) {
  const words = headline.trim().split(/\s+/);
  const splitIndex = Math.ceil(words.length / 2);
  return {
    lead: words.slice(0, splitIndex).join(" "),
    emphasis: words.slice(splitIndex).join(" "),
  };
}

export default async function Home() {
  const [services, faqNodes, homeCopy, homeHero, homeAbout, activeServiceAreas, contact, cleaningOptions, serviceAreaCopy, customerFeedback] = await Promise.all([
    getPublishedServices(),
    getPublishedFaqTree(),
    getPublicHomeCopy(),
    getPublicHomeHero(),
    getPublicHomeAbout(),
    getActiveServiceAreas(),
    getPublicContactDetails(),
    getPublicHomeCleaningOptions(),
    getPublicHomeServiceArea(),
    getPublicCustomerFeedback(),
  ]);
  const [galleryImages, beforeAfterPairs] = await Promise.all([
    homeCopy.galleryEnabled ? getHomepageGalleryImages() : Promise.resolve([]),
    homeCopy.beforeAfterEnabled ? getHomepageBeforeAfterPairs() : Promise.resolve([]),
  ]);
  const serviceAreaLabels = buildServiceAreaLabels(serviceAreaCopy.primaryArea, activeServiceAreas);
  const { lead: headlineLead, emphasis: headlineEmphasis } = splitHeadline(homeCopy.headline);
  const aboutHeadline = splitHeadline(homeAbout.headline);
  const aboutParagraphs = splitAboutParagraphs(homeAbout.body);
  const gallerySectionNumber = 4;
  const beforeAfterSectionNumber =
    gallerySectionNumber + Number(homeCopy.galleryEnabled);
  const cleaningOptionsSectionNumber =
    beforeAfterSectionNumber + Number(homeCopy.beforeAfterEnabled);
  const processSectionNumber = cleaningOptionsSectionNumber + 1;

  return (
    <div className="crown-site">
      <SiteHeader />
      <main id="main">
        <section className="crown-hero">
          <div className="crown-hero-copy">
            <div className="crown-eyebrow">{homeCopy.eyebrow}</div>
            <h1>
              {headlineLead}
              {headlineEmphasis && <> <span>{headlineEmphasis}</span></>}
            </h1>
            <p>{homeCopy.introduction}</p>
            <div className="crown-actions">
              <Link className="crown-button crown-button-primary" href="#quote">
                Request an estimate <span aria-hidden="true">↗</span>
              </Link>
              <Link className="crown-button crown-button-secondary" href="#solutions">
                Explore services
              </Link>
            </div>
          </div>
          <div className="crown-hero-visual">
            <Image
              src={
                homeHero.imagePath
                  ? getHomepageImageUrl(homeHero.imagePath)
                  : DEFAULT_HOMEPAGE_HERO_IMAGE_URL
              }
              alt={homeHero.imageAlt}
              fill
              preload
              sizes="(max-width: 900px) 100vw, 50vw"
            />
            <span className="crown-image-label">
              {homeHero.isProjectPhoto
                ? "Crown project photo · shared with permission"
                : "Illustrative stock image · not a Crown project"}
            </span>
          </div>
        </section>

        <section className="crown-contact-strip-section" id="contact" aria-labelledby="home-contact-heading">
          <div className="crown-container crown-contact-strip-layout">
            <div className="crown-contact-strip-copy">
              <p className="crown-eyebrow">Direct contact</p>
              <h2 id="home-contact-heading">Reach the team <span>directly.</span></h2>
              <p>
                Prefer to call or email? Reach out during business hours or{" "}
                <Link href="#quote">send an estimate request below</Link>.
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

        <section className="crown-section" id="solutions">
          <div className="crown-container">
            <div className="crown-section-heading">
              <div>
                <p className="crown-eyebrow">01 / Cleaning services</p>
                <h2>Find the right clean<br /><span>for your space.</span></h2>
              </div>
              <p>
                Explore Commercial Cleaning, Carpet Cleaning, Upholstery
                Cleaning, Move-in / Move-out Cleaning, Residential Deep
                Cleaning, Post-Construction Cleaning, and Car Detailing.
              </p>
            </div>
            {services.length > 0 ? (
              <ServiceCarousel>
                {services.map((service, index) => (
                  <ServiceCard key={service.id} service={service} index={index} />
                ))}
              </ServiceCarousel>
            ) : (
              <p className="crown-empty-state">
                Service details are being prepared. Contact the team to discuss
                what you need.
              </p>
            )}
          </div>
        </section>

        <section className="crown-trust-strip crown-guarantee-strip" aria-label="100% Satisfaction Guarantee">
          <div className="crown-container crown-guarantee-content">
            <div className="crown-guarantee-seal" aria-hidden="true">100%</div>
            <div className="crown-guarantee-copy">
              <h2>100% Satisfaction Guarantee</h2>
              <p>
                At Crown Cleaning Solutions, your satisfaction comes first. If
                you’re unhappy with any part of your cleaning, contact us
                within 48 hours of your service and we’ll return to touch up
                the areas you’re dissatisfied with.
              </p>
            </div>
          </div>
        </section>

        <section className="crown-section" id="about">
          <div className="crown-container crown-story-grid">
            <div className="crown-story-image">
              <Image
                src={
                  homeAbout.imagePath
                    ? getHomepageImageUrl(homeAbout.imagePath)
                    : DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL
                }
                alt={homeAbout.imageAlt}
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />
              <span className="crown-image-label">
                {homeAbout.isProjectPhoto
                  ? "Crown project photo · shared with permission"
                  : "Illustrative stock image · not a Crown project"}
              </span>
            </div>
            <div className="crown-story-copy">
              <p className="crown-eyebrow">02 / {homeAbout.eyebrow}</p>
              <h2>
                {aboutHeadline.lead}
                {aboutHeadline.emphasis && <><br /><span>{aboutHeadline.emphasis}</span></>}
              </h2>
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <Link className="crown-text-link" href="/#quote">
                Request an estimate <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="crown-section crown-testimonials-section" id="testimonials">
          <div className="crown-container">
            <p className="crown-eyebrow">03 / Customer feedback</p>
            <h2>{customerFeedback.homeHeadingLead}<br /><span>{customerFeedback.homeHeadingAccent}</span></h2>
            {customerFeedback.widgetId ? (
              <>
                <FeaturableReviews featurableId={customerFeedback.widgetId} />
                <div className="crown-feedback-more">
                  <Link className="crown-button crown-button-secondary" href={CUSTOMER_FEEDBACK_HREF}>
                    {customerFeedback.homeButtonLabel} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </>
            ) : (
              <>
            <div className="crown-review-grid">
              {[1, 2, 3].map((previewNumber) => (
                <article className="crown-placeholder-card" key={previewNumber}>
                  <span aria-hidden="true">“</span>
                  <div className="crown-review-preview">
                    <p className="crown-review-preview-label">
                      Fictional layout preview · not a real review
                    </p>
                    <blockquote>
                      Sample customer feedback will appear here after a real
                      review is received and approved for publication.
                    </blockquote>
                    <p className="crown-review-attribution">
                      Placeholder {String(previewNumber).padStart(2, "0")} · no customer
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <div className="crown-feedback-more">
              <Link className="crown-button crown-button-secondary" href={CUSTOMER_FEEDBACK_HREF}>
                {customerFeedback.homeButtonLabel} <span aria-hidden="true">↗</span>
              </Link>
            </div>
              </>
            )}
          </div>
        </section>

        {homeCopy.galleryEnabled && galleryImages.length > 0 && <section className="crown-section crown-gallery-section" id="gallery">
          <div className="crown-container">
            <div className="crown-section-heading">
              <div>
                <p className="crown-eyebrow">{String(gallerySectionNumber).padStart(2, "0")} / Evidence of Craft</p>
                <h2>A closer look<br /><span>at clean spaces.</span></h2>
              </div>
              <p>
                These photos show Crown Cleaning Solutions projects and are
                shared with permission.
              </p>
            </div>
            <div className="crown-gallery-grid">
              {galleryImages.map((image) => (
                <figure className="crown-gallery-card" key={image.id}>
                  <div className="crown-gallery-image">
                    <Image src={getHomepageImageUrl(image.image_path)} alt={image.image_alt} fill sizes="(max-width: 760px) 100vw, 33vw" unoptimized />
                  </div>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="crown-gallery-note">
              Each image is an authentic project photo shared with permission.
            </p>
          </div>
        </section>}

        {homeCopy.beforeAfterEnabled && beforeAfterPairs.length > 0 && <section className="crown-section crown-before-after-section" id="before-after">
          <div className="crown-container">
            <div className="crown-section-heading">
              <div>
                <p className="crown-eyebrow">{String(beforeAfterSectionNumber).padStart(2, "0")} / Before &amp; after</p>
                <h2>Results You Can See</h2>
              </div>
            </div>
            <div className="crown-before-after-grid">
              {beforeAfterPairs.map((pair) => (
                <article className="crown-before-after-card" key={pair.id}>
                  <div className="crown-before-after-pair">
                    <div className="crown-before-after-slot crown-before-after-image">
                      <Image src={getHomepageImageUrl(pair.before_image_path)} alt={pair.before_image_alt} fill sizes="(max-width: 760px) 100vw, 17vw" unoptimized />
                      <span>Before</span>
                    </div>
                    <div className="crown-before-after-slot crown-before-after-image">
                      <Image src={getHomepageImageUrl(pair.after_image_path)} alt={pair.after_image_alt} fill sizes="(max-width: 760px) 100vw, 17vw" unoptimized />
                      <span>After</span>
                    </div>
                  </div>
                  <p className="crown-before-after-caption">{pair.caption}</p>
                </article>
              ))}
            </div>
          </div>
        </section>}

        <section className="crown-section crown-standard-section" id="cleaning-options">
          <div className="crown-container">
            <div className="crown-section-heading crown-standard-heading">
              <div>
                <p className="crown-eyebrow">{String(cleaningOptionsSectionNumber).padStart(2, "0")} / {cleaningOptions.eyebrow}</p>
                <h2>{cleaningOptions.headingLead}<br /><span>{cleaningOptions.headingAccent}</span></h2>
              </div>
              <p>{cleaningOptions.intro}</p>
            </div>

            <div className="crown-standard-grid">
              <article className="crown-cleaning-option">
                <div className="crown-cleaning-option-header">
                  <span className="crown-cleaning-option-number">01</span>
                  <span className="crown-cleaning-option-label">{cleaningOptions.standard.label}</span>
                </div>
                <h3>{cleaningOptions.standard.title}</h3>
                <p>{cleaningOptions.standard.body}</p>
                <span className="crown-cleaning-recommendation">{cleaningOptions.standard.note}</span>
              </article>
              <article className="crown-cleaning-option crown-cleaning-option-deep">
                <div className="crown-cleaning-option-header">
                  <span className="crown-cleaning-option-number">02</span>
                  <span className="crown-cleaning-option-label">{cleaningOptions.deep.label}</span>
                </div>
                <h3>{cleaningOptions.deep.title}</h3>
                <p>{cleaningOptions.deep.body}</p>
                <span className="crown-cleaning-recommendation">{cleaningOptions.deep.note}</span>
              </article>
            </div>
            <div className="crown-cleaning-more">
              <Link className="crown-button crown-button-primary" href={HOME_CLEANING_OPTIONS_HREF}>
                {cleaningOptions.buttonLabel} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="crown-section crown-process-section" id="protocol">
          <div className="crown-container">
            <p className="crown-eyebrow">{String(processSectionNumber).padStart(2, "0")} / How It Works</p>
            <h2>From first inquiry<br /><span>to confirmed service.</span></h2>
            <div className="crown-process-grid">
              <article tabIndex={0}>
                <span>01</span>
                <h3>Send an inquiry</h3>
                <p>Share the cleaning service you are interested in and your location so the team can review your request.</p>
                <span className="crown-process-arrow" aria-hidden="true">→</span>
              </article>
              <article tabIndex={0}>
                <span>02</span>
                <h3>Request review</h3>
                <p>The team reviews the information you provide and considers the service you are asking about.</p>
                <span className="crown-process-arrow" aria-hidden="true">→</span>
              </article>
              <article tabIndex={0}>
                <span>03</span>
                <h3>Discuss your needs</h3>
                <p>A team member follows up with you to discuss your request and any details that need clarification.</p>
                <span className="crown-process-arrow" aria-hidden="true">→</span>
              </article>
              <article tabIndex={0}>
                <span>04</span>
                <h3>Confirm service</h3>
                <p>The business confirms service and availability with you. Submitting an inquiry is not an appointment.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="crown-section crown-coverage-section" id="service-area">
          <div className="crown-container crown-coverage-grid">
            <div>
              <p className="crown-eyebrow">{String(processSectionNumber + 1).padStart(2, "0")} / {serviceAreaCopy.eyebrow}</p>
              <h2>{serviceAreaCopy.headingLead}<br /><span>{serviceAreaCopy.headingAccent}</span></h2>
              <p>{serviceAreaCopy.body}</p>
            </div>
            <div className="crown-city-list" aria-label="Service areas listed by Crown">
              {serviceAreaLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
              {serviceAreaCopy.zipNote && <p>{serviceAreaCopy.zipNote}</p>}
            </div>
          </div>
        </section>

        <section className="crown-section crown-quote-section" id="quote">
          <div className="crown-container crown-quote-grid">
            <div>
              <p className="crown-eyebrow">{String(processSectionNumber + 2).padStart(2, "0")} / Request an estimate</p>
              <h2>Tell us about<br /><span>your space.</span></h2>
              <p>
                Share a few detail and a ZIP code. The team will follow up to
                discuss your needs and confirm service availability.
              </p>
              <p className="crown-request-note">
                An inquiry is not a confirmed appointment.
              </p>
              <dl className="crown-contact-details">
                {contact.email && (
                  <div>
                    <dt>Email</dt>
                    <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
                  </div>
                )}
                {contact.phone && (
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={toTelHref(contact.phone)}>
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {contact.alternatePhone && (
                  <div>
                    <dt>Additional phone</dt>
                    <dd>
                      <a href={toTelHref(contact.alternatePhone)}>
                        {contact.alternatePhone}
                      </a>
                    </dd>
                  </div>
                )}
                {contact.businessHours && (
                  <div>
                    <dt>Business hours</dt>
                    <dd>{contact.businessHours}</dd>
                  </div>
                )}

              </dl>
            </div>
            <InquiryForm services={services} />
          </div>
        </section>
      </main>
      <SiteFooter />
      <FaqChat publishedNodes={faqNodes} contact={contact} />
    </div>
  );
}
