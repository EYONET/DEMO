import type { Metadata } from "next";
import Link from "next/link";
import AdminShell from "@/app/admin/admin-shell";
import {
  FaqTextForm,
  CarDetailingChecklistForm,
  ServiceAboutForm,
  CarDetailingPageForm,
  ResidentialPageForm,
  CommercialPageForm,
  MoveInMoveOutPageForm,
  ServiceRequestImageForm,
  ServiceRequestPageForm,
  AboutPageCopyForm,
  AboutPageImageForm,
  CarDetailingLevelsForm,
  ContactSettingsForm,
  CustomerFeedbackForm,
  FaqNodeForm,
  HomepageBeforeAfterPairForm,
  HomepageGalleryImageForm,
  HomepageAboutImageSettingsForm,
  HomepageHeroImageSettingsForm,
  HomeAboutCopySettingsForm,
  HomeCleaningOptionsForm,
  HomeCopySettingsForm,
  HomeServiceAreaForm,
  LightDeepPageForm,
  NewFaqNodeForm,
  ResidentialCleaningOptionsForm,
  SatisfactionGuaranteeForm,
  ServiceAreaForm,
  ServiceForm,
  ServiceHowItWorksForm,
  ServicePageAreaForm,
} from "@/app/admin/content/cms-forms";
import {
  getPublicFaqText,
  getPublicCarDetailingChecklist,
  getPublicServiceAbout,
  getPublicCarDetailingPage,
  getPublicResidentialPage,
  getPublicCommercialPage,
  getPublicMoveInMoveOutPage,
  getPublicServiceRequestImage,
  getPublicServiceRequestPage,
  getPublicAboutPage,
  getPublicCarDetailingLevels,
  getPublicContactDetails,
  getPublicCustomerFeedback,
  getPublicHomeAbout,
  getPublicHomeCleaningOptions,
  getPublicHomeCopy,
  getPublicHomeHero,
  getPublicHomeServiceArea,
  getPublicLightDeepPage,
  getPublicResidentialCleaningOptions,
  getPublicSatisfactionGuarantee,
  getPublicServiceHowItWorks,
  getPublicServicePageArea,
} from "@/lib/site-content";
import apartmentImageOne from "../../../../img/a1.jpg";
import apartmentImageTwo from "../../../../img/a2.jpg";
import apartmentImageThree from "../../../../img/a3.jpg";
import { buildDefaultFaqTree } from "@/lib/faq-default";
import { applyFaqTextOverrides, listEditableFaqNodes } from "@/lib/faq-text";
import { SERVICE_ABOUT_OPTIONS } from "@/lib/service-about";
import { SERVICE_REQUEST_PAGE_OPTIONS } from "@/lib/service-request-page";
import { DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL } from "@/lib/homepage-about";
import { DEFAULT_HOMEPAGE_HERO_IMAGE_URL } from "@/lib/homepage-hero";
import { getHomepageImageUrl } from "@/lib/homepage-media";
import { getStockServiceImageUrl } from "@/lib/services";
import { requireContentStaff } from "@/lib/staff-auth";

const APARTMENT_SLUGS = [
  "residential-apartment-1",
  "residential-apartment-2",
  "residential-apartment-3",
] as const;
const APARTMENT_DEFAULT_IMAGES = [apartmentImageOne, apartmentImageTwo, apartmentImageThree];

export const metadata: Metadata = {
  title: "Site content | Crown Cleaning Solutions",
  robots: { index: false, follow: false },
};

export default async function ContentManagementPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string | string[] }>;
}) {
  const params = await searchParams;
  const notice = Array.isArray(params.notice) ? "" : params.notice;
  const deletionNotice =
    notice === "service-deleted"
      ? {
            message: "Service permanently deleted. Existing inquiries retain the saved service name.",
            tone: "delete" as const,
        }
      : notice === "service-image-cleanup"
        ? {
              message: "Service deleted, but its image could not be removed. Ask the administrator to clean it up in Supabase Storage.",
              tone: "error" as const,
          }
        : null;

  const { supabase, user, role } = await requireContentStaff();
  const [
    { data: services, error: serviceError },
    { data: areas, error: areaError },
    { data: faqNodes, error: faqNodeError },
    { data: faqOptions, error: faqOptionError },
    { data: galleryImages, error: galleryError },
    { data: beforeAfterPairs, error: beforeAfterError },
    contact,
    homeCopy,
    homeHero,
    homeAbout,
    lightDeepPage,
    homeCleaningOptions,
    homeServiceArea,
    customerFeedback,
    serviceHowItWorks,
    satisfactionGuarantee,
    residentialCleaningOptions,
    carDetailingLevels,
    servicePageArea,
    aboutPage,
    serviceRequestPages,
    serviceRequestImages,
    moveInMoveOutPage,
    moveImage,
    commercialPage,
    commercialImage,
    residentialPage,
    residentialImage,
    apartmentImages,
    carDetailingPage,
    carImage,
    serviceAbouts,
    carDetailingChecklist,
    faqText,
  ] = await Promise.all([
    supabase
      .from("services")
      .select("id, slug, category, title, summary, description, inclusions, exclusions, image_path, image_alt, sort_order, status, created_at, updated_at")
      .order("sort_order")
      .order("title"),
    supabase.from("service_areas").select("*").order("sort_order").order("city"),
    supabase.from("faq_nodes").select("*").order("sort_order").order("slug"),
    supabase.from("faq_options").select("*").order("sort_order"),
    supabase.from("homepage_gallery_images").select("*").order("sort_order").order("created_at"),
    supabase.from("homepage_before_after_pairs").select("*").order("sort_order").order("created_at"),
    getPublicContactDetails(),
    getPublicHomeCopy(),
    getPublicHomeHero(),
    getPublicHomeAbout(),
    getPublicLightDeepPage(),
    getPublicHomeCleaningOptions(),
    getPublicHomeServiceArea(),
    getPublicCustomerFeedback(),
    getPublicServiceHowItWorks(),
    getPublicSatisfactionGuarantee(),
    getPublicResidentialCleaningOptions(),
    getPublicCarDetailingLevels(),
    getPublicServicePageArea(),
    getPublicAboutPage(),
    Promise.all(
      SERVICE_REQUEST_PAGE_OPTIONS.map((option) => getPublicServiceRequestPage(option.slug)),
    ),
    Promise.all(
      SERVICE_REQUEST_PAGE_OPTIONS.map((option) => getPublicServiceRequestImage(option.slug)),
    ),
    getPublicMoveInMoveOutPage(),
    getPublicServiceRequestImage("move-in-move-out-cleaning"),
    getPublicCommercialPage(),
    getPublicServiceRequestImage("commercial-cleaning"),
    getPublicResidentialPage(),
    getPublicServiceRequestImage("residential-deep-cleaning"),
    Promise.all(APARTMENT_SLUGS.map((slug) => getPublicServiceRequestImage(slug))),
    getPublicCarDetailingPage(),
    getPublicServiceRequestImage("car-detailing"),
    Promise.all(SERVICE_ABOUT_OPTIONS.map((option) => getPublicServiceAbout(option.slug))),
    getPublicCarDetailingChecklist(),
    getPublicFaqText(),
  ]);

  if (serviceError) throw new Error("Unable to load editable services.", { cause: serviceError });

  const faqEffectiveTree = applyFaqTextOverrides(
    buildDefaultFaqTree({ phone: null, email: null, businessHours: null }),
    faqText,
  );
  const faqEditableNodes = listEditableFaqNodes(faqEffectiveTree);
  const faqHasChanges = faqText.scopeNote !== "" || Object.keys(faqText.nodes).length > 0;
  if (areaError) throw new Error("Unable to load editable service areas.", { cause: areaError });
  if (faqNodeError) throw new Error("Unable to load FAQ questions.", { cause: faqNodeError });
  if (faqOptionError) throw new Error("Unable to load FAQ choices.", { cause: faqOptionError });
  if (galleryError) throw new Error("Unable to load homepage gallery images.", { cause: galleryError });
  if (beforeAfterError) throw new Error("Unable to load homepage before-and-after photos.", { cause: beforeAfterError });

  return (
    <AdminShell
      userEmail={user.email ?? ""}
      role={role}
      toast={deletionNotice ?? undefined}
    >
      <div className="cms-page">
        <div className="admin-title-row">
          <div>
            <div className="eyebrow">Staff workspace</div>
            <h1>Site content</h1>
            <p>Changes to published content appear on the public website. Only publish business-approved information.</p>
          </div>
          <Link className="button button-small button-outline" href="/" target="_blank">View website ↗</Link>
        </div>

        <section className="cms-section" id="services">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Public service pages</span><h2>Services</h2></div>
            <p>The seven company-provided service categories are available below. Draft services stay private; publishing makes service details visible on the site.</p>
          </div>
          <div className="cms-grid">
            {services.map((service) => (
              <article className="cms-card" key={service.id}>
                <div className="cms-card-heading">
                  <h3>{service.title}</h3>
                  <span className={`status-pill status-${service.status}`}>{service.status}</span>
                </div>
                <ServiceForm service={service} isAdmin={role === "admin"} />
              </article>
            ))}
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Add a service</h3><span className="status-pill">draft by default</span></div>
              <ServiceForm service={null} isAdmin={role === "admin"} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="homepage">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Homepage</span><h2>Homepage settings</h2></div>
            <p>Update the landing-page hero and About Crown copy and images, and control optional project photo sections.</p>
          </div>
          <div className="cms-grid">
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Hero image</h3></div>
              <HomepageHeroImageSettingsForm
                hero={homeHero}
                imageUrl={
                  homeHero.imagePath
                    ? getHomepageImageUrl(homeHero.imagePath)
                    : DEFAULT_HOMEPAGE_HERO_IMAGE_URL
                }
              />
            </article>
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Hero copy &amp; sections</h3></div>
              <HomeCopySettingsForm {...homeCopy} />
            </article>
            <article className="cms-card">
              <div className="cms-card-heading"><h3>About Crown image</h3></div>
              <HomepageAboutImageSettingsForm
                about={homeAbout}
                imageUrl={
                  homeAbout.imagePath
                    ? getHomepageImageUrl(homeAbout.imagePath)
                    : DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL
                }
              />
            </article>
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>About Crown copy</h3></div>
              <HomeAboutCopySettingsForm
                eyebrow={homeAbout.eyebrow}
                headline={homeAbout.headline}
                body={homeAbout.body}
              />
            </article>
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Standard &amp; Deep section</h3></div>
              <HomeCleaningOptionsForm settings={homeCleaningOptions} />
            </article>
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Service area section</h3></div>
              <HomeServiceAreaForm settings={homeServiceArea} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="about-page">
          <div className="cms-section-heading">
            <div><span className="eyebrow">About page</span><h2>About page (/about)</h2></div>
            <p>The two story blocks of the About page: the main block (image on the left) and the second block (text on the left, image on the right). The contact strips and Service area on that page come from Contact details and the Homepage Service area section.</p>
          </div>
          <div className="cms-grid">
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Main block: image</h3></div>
              <AboutPageImageForm
                section="main"
                values={aboutPage.main}
                imageUrl={
                  aboutPage.main.imagePath
                    ? getHomepageImageUrl(aboutPage.main.imagePath)
                    : DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL
                }
              />
            </article>
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Main block: text</h3></div>
              <AboutPageCopyForm section="main" values={aboutPage.main} />
            </article>
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Second block: image</h3></div>
              <AboutPageImageForm
                section="second"
                values={aboutPage.second}
                imageUrl={
                  aboutPage.second.imagePath
                    ? getHomepageImageUrl(aboutPage.second.imagePath)
                    : DEFAULT_HOMEPAGE_HERO_IMAGE_URL
                }
              />
            </article>
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Second block: text</h3></div>
              <AboutPageCopyForm section="second" values={aboutPage.second} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="standard-deep-page">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Public page</span><h2>Standard &amp; Deep Cleaning page</h2></div>
            <p>Edit the heading text, the home cleaning checklist, add-ons, and the car detailing note shown on the Standard and Deep Cleaning page.</p>
          </div>
          <article className="cms-card">
            <LightDeepPageForm settings={lightDeepPage} />
          </article>
        </section>

        <section className="cms-section" id="car-detailing-checklist">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Public page</span><h2>Standard &amp; Deep: car detailing checklist</h2></div>
            <p>An explanation and a Standard / Deep comparison table for car detailing, shown on the Standard &amp; Deep Cleaning page under the home cleaning checklist. It stays hidden until you add the tasks and switch it on.</p>
          </div>
          <article className="cms-card">
            <CarDetailingChecklistForm settings={carDetailingChecklist} />
          </article>
        </section>

        <section className="cms-section" id="service-how-it-works">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Homepage &amp; service pages</span><h2>How it works</h2></div>
            <p>One section shared by the homepage and all service pages. Choose which services also show the optional contract signing step (the homepage never shows it).</p>
          </div>
          <article className="cms-card">
            <ServiceHowItWorksForm settings={serviceHowItWorks} />
          </article>
        </section>

        <section className="cms-section" id="satisfaction-guarantee">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Homepage and service pages</span><h2>Satisfaction guarantee</h2></div>
            <p>One 100% guarantee band shared by the homepage and all service pages. It is the same text everywhere.</p>
          </div>
          <article className="cms-card cms-narrow">
            <SatisfactionGuaranteeForm settings={satisfactionGuarantee} />
          </article>
        </section>

        <section className="cms-section" id="residential-cleaning-options">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Residential page</span><h2>Residential: Standard &amp; Deep</h2></div>
            <p>The Standard &amp; Deep section on the Residential Deep Cleaning page. It has its own text, separate from the homepage section, so it can talk about home cleaning only.</p>
          </div>
          <article className="cms-card">
            <ResidentialCleaningOptionsForm settings={residentialCleaningOptions} />
          </article>
        </section>

        <section className="cms-section" id="service-request-pages">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>Carpet, Upholstery &amp; Post-Construction pages</h2></div>
            <p>The background image, the text at the top of each page, and its &quot;details to share&quot; section. The estimate form and the shared sections below are managed elsewhere.</p>
          </div>
          <div className="cms-grid">
            {SERVICE_REQUEST_PAGE_OPTIONS.map((option, index) => (
              <article className="cms-card cms-narrow" id={`service-request-${option.slug}`} key={option.slug}>
                <div className="cms-card-heading"><h3>{option.label}</h3></div>
                <ServiceRequestImageForm
                  slug={option.slug}
                  values={serviceRequestImages[index]}
                  imageUrl={
                    serviceRequestImages[index].imagePath
                      ? getHomepageImageUrl(serviceRequestImages[index].imagePath)
                      : getStockServiceImageUrl(
                          services.find((service) => service.slug === option.slug)?.category ?? services[0].category,
                          900,
                        )
                  }
                />
                <ServiceRequestPageForm slug={option.slug} values={serviceRequestPages[index]} />
              </article>
            ))}
          </div>
        </section>

        <section className="cms-section" id="move-in-move-out-page">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>Move-In / Move-Out page</h2></div>
            <p>The background image and all the text on the Move-In / Move-Out page. The estimate form and the shared sections below are managed elsewhere.</p>
          </div>
          <div className="cms-grid">
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Move-In / Move-Out Cleaning</h3></div>
              <ServiceRequestImageForm
                slug="move-in-move-out-cleaning"
                values={moveImage}
                imageUrl={
                  moveImage.imagePath
                    ? getHomepageImageUrl(moveImage.imagePath)
                    : getStockServiceImageUrl(
                        services.find((service) => service.slug === "move-in-move-out-cleaning")?.category ?? services[0].category,
                        900,
                      )
                }
              />
              <MoveInMoveOutPageForm values={moveInMoveOutPage} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="commercial-page">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>Commercial Cleaning page</h2></div>
            <p>The background image and all the text on the Commercial Cleaning page, including the facility types and the four-card cleaning checklist. The estimate form and the shared sections below are managed elsewhere.</p>
          </div>
          <div className="cms-grid">
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Commercial Cleaning</h3></div>
              <ServiceRequestImageForm
                slug="commercial-cleaning"
                values={commercialImage}
                imageUrl={
                  commercialImage.imagePath
                    ? getHomepageImageUrl(commercialImage.imagePath)
                    : getStockServiceImageUrl(
                        services.find((service) => service.slug === "commercial-cleaning")?.category ?? services[0].category,
                        900,
                      )
                }
              />
              <CommercialPageForm values={commercialPage} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="residential-page">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>Residential Deep Cleaning page</h2></div>
            <p>The background image, the text at the top, and the apartment cleaning section with its three cards and their pictures. The Standard &amp; Deep section, the estimate form and the shared sections are managed elsewhere.</p>
          </div>
          <div className="cms-grid">
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Residential Deep Cleaning</h3></div>
              <ServiceRequestImageForm
                slug="residential-deep-cleaning"
                values={residentialImage}
                imageUrl={
                  residentialImage.imagePath
                    ? getHomepageImageUrl(residentialImage.imagePath)
                    : getStockServiceImageUrl("residential_deep", 900)
                }
              />
              <ResidentialPageForm values={residentialPage} />
            </article>
          </div>
          <div className="cms-grid">
            {apartmentImages.map((image, index) => (
              <article className="cms-card" key={index}>
                <div className="cms-card-heading"><h3>Apartment card {index + 1}: picture</h3></div>
                <ServiceRequestImageForm
                  slug={APARTMENT_SLUGS[index]}
                  values={image}
                  imageUrl={
                    image.imagePath
                      ? getHomepageImageUrl(image.imagePath)
                      : APARTMENT_DEFAULT_IMAGES[index].src
                  }
                />
              </article>
            ))}
          </div>
        </section>

        <section className="cms-section" id="car-detailing-page">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>Car Detailing page</h2></div>
            <p>The background image and the text at the top of the Car Detailing page. The two-level cards (&quot;Car Detailing: levels&quot;), the estimate form and the shared sections are managed elsewhere.</p>
          </div>
          <div className="cms-grid">
            <article className="cms-card cms-narrow">
              <div className="cms-card-heading"><h3>Car Detailing</h3></div>
              <ServiceRequestImageForm
                slug="car-detailing"
                values={carImage}
                imageUrl={
                  carImage.imagePath
                    ? getHomepageImageUrl(carImage.imagePath)
                    : getStockServiceImageUrl(
                        services.find((service) => service.slug === "car-detailing")?.category ?? services[0].category,
                        900,
                      )
                }
              />
              <CarDetailingPageForm values={carDetailingPage} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="service-about">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>About this service</h2></div>
            <p>The &quot;About this service&quot; block near the bottom of each service page: a heading, a short text and a button that scrolls to the estimate form. Move-In / Move-Out edits its own in its page card.</p>
          </div>
          <div className="cms-grid">
            {SERVICE_ABOUT_OPTIONS.map((option, index) => (
              <article className="cms-card" id={`service-about-${option.slug}`} key={option.slug}>
                <div className="cms-card-heading"><h3>{option.label}</h3></div>
                <ServiceAboutForm slug={option.slug} values={serviceAbouts[index]} />
              </article>
            ))}
          </div>
        </section>

        <section className="cms-section" id="car-detailing-levels">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Car Detailing page</span><h2>Car Detailing: levels</h2></div>
            <p>The &quot;two levels to discuss&quot; section on the Car Detailing page: heading, introduction, the Standard and Deep cards, and the note under them.</p>
          </div>
          <article className="cms-card">
            <CarDetailingLevelsForm settings={carDetailingLevels} />
          </article>
        </section>

        <section className="cms-section" id="service-page-area">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Service pages</span><h2>Service area</h2></div>
            <p>The Service area section shared by all service pages. Edit its text here; its list of places comes from the homepage Service area section and the Service areas list.</p>
          </div>
          <article className="cms-card cms-narrow">
            <ServicePageAreaForm settings={servicePageArea} />
          </article>
        </section>

        <section className="cms-section" id="contact">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Public details</span><h2>Contact information</h2></div>
            <p>Only provide contact details approved by the business.</p>
          </div>
          <article className="cms-card cms-narrow">
            <ContactSettingsForm
              email={contact.email ?? ""}
              phone={contact.phone ?? ""}
              alternatePhone={contact.alternatePhone ?? ""}
              businessHours={contact.businessHours ?? ""}
            />
          </article>
        </section>

        <section className="cms-section" id="customer-feedback">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Reviews</span><h2>Customer feedback</h2></div>
            <p>Connect the Featurable reviews widget and edit the text of the homepage section and the Customer Feedback page.</p>
          </div>
          <article className="cms-card">
            <CustomerFeedbackForm settings={customerFeedback} />
          </article>
        </section>

        <section className="cms-section" id="homepage-gallery">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Homepage project photos</span><h2>Evidence of Craft gallery</h2></div>
            <p>Add, replace, caption, reorder, or remove approved Crown project photos. Uploaded files are publicly readable even while this section is hidden; enable it in Homepage settings after adding images.</p>
          </div>
          <div className="cms-grid">
            {galleryImages.map((image) => (
              <article className="cms-card" key={image.id}>
                <div className="cms-card-heading"><h3>{image.caption}</h3><span className="status-pill status-published">public when section is on</span></div>
                <HomepageGalleryImageForm image={image} imageUrl={getHomepageImageUrl(image.image_path)} />
              </article>
            ))}
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Add a gallery photo</h3><span className="status-pill status-closed">hidden until section is on</span></div>
              <HomepageGalleryImageForm image={null} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="homepage-before-after">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Homepage project photos</span><h2>Before &amp; after pairs</h2></div>
            <p>Upload authentic before-and-after photos as a pair, with descriptive alt text and a caption. Files are publicly readable even while this section is hidden; enable it in Homepage settings when ready.</p>
          </div>
          <div className="cms-grid">
            {beforeAfterPairs.map((pair) => (
              <article className="cms-card" key={pair.id}>
                <div className="cms-card-heading"><h3>{pair.caption}</h3><span className="status-pill status-published">public when section is on</span></div>
                <HomepageBeforeAfterPairForm
                  pair={pair}
                  beforeImageUrl={getHomepageImageUrl(pair.before_image_path)}
                  afterImageUrl={getHomepageImageUrl(pair.after_image_path)}
                />
              </article>
            ))}
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Add a before-and-after pair</h3><span className="status-pill status-closed">hidden until section is on</span></div>
              <HomepageBeforeAfterPairForm pair={null} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="service-areas">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Coverage</span><h2>Service areas</h2></div>
            <p>Enable an area only after the business confirms it is served.</p>
          </div>
          <div className="cms-grid">
            {areas.map((area) => (
              <article className="cms-card" key={area.id}>
                <div className="cms-card-heading">
                  <h3>{area.city}, {area.state}</h3>
                  <span className={`status-pill${area.is_active ? "" : " status-closed"}`}>{area.is_active ? "active" : "hidden"}</span>
                </div>
                <ServiceAreaForm area={area} />
              </article>
            ))}
            <article className="cms-card">
              <div className="cms-card-heading"><h3>Add an area</h3><span className="status-pill status-closed">hidden by default</span></div>
              <ServiceAreaForm area={null} />
            </article>
          </div>
        </section>

        <section className="cms-section" id="faq-text">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Chatbot</span><h2>FAQ chatbot text</h2></div>
            <p>The wording of the approved FAQ chatbot that visitors see on every page: the chat messages and the button labels of each question. The question flow itself is fixed.</p>
          </div>
          <article className="cms-card">
            <FaqTextForm
              nodes={faqEditableNodes}
              scopeNote={faqEffectiveTree.scopeNote}
              hasChanges={faqHasChanges}
            />
          </article>
        </section>

        <section className="cms-section" id="faq">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Guided answers</span><h2>FAQ decision tree</h2></div>
            <p>Advanced and optional. Predefined buttons only; no AI. If you publish a complete tree here, it replaces the approved chatbot that you edit in &quot;FAQ chatbot text&quot;. Leave this empty to keep using the approved chatbot.</p>
          </div>
          <article className="cms-card cms-narrow">
            <div className="cms-card-heading"><h3>Add a question</h3><span className="status-pill status-closed">draft by default</span></div>
            <NewFaqNodeForm />
          </article>
          {faqNodes.length === 0 && (
            <p className="admin-empty">
              No FAQ questions have been added to Supabase yet. The existing
              demo FAQ remains visible to visitors until a complete published
              decision tree replaces it.
            </p>
          )}
          {faqNodes.map((node) => (
            <article className="cms-card cms-faq-card" key={node.id}>
              <div className="cms-card-heading">
                <h3>{node.prompt}</h3>
                <span className={`status-pill status-${node.status}`}>{node.is_root ? "root · " : ""}{node.status}</span>
              </div>
              <FaqNodeForm
                node={node}
                nodes={faqNodes}
                options={faqOptions.filter((option) => option.node_id === node.id)}
                isAdmin={role === "admin"}
              />
            </article>
          ))}
        </section>

        <section className="cms-section cms-operational-note">
          <div className="cms-section-heading">
            <div><span className="eyebrow">Operations</span><h2>Backups and recovery</h2></div>
          </div>
          <article className="cms-card cms-narrow">
            <p>Backup schedules and recovery guarantees depend on the current Supabase project plan and owner configuration. Confirm these in the Supabase dashboard; this app does not independently create or verify backups.</p>
          </article>
        </section>
      </div>
    </AdminShell>
  );
}
