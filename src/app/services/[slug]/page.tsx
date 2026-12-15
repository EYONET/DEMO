import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import ResidentialDeepCleaningPage from "@/components/residential-deep-cleaning-page";
import MoveInMoveOutCleaningPage from "@/components/move-in-move-out-cleaning-page";
import CommercialCleaningPage from "@/components/commercial-cleaning-page";
import CarpetCleaningPage from "@/components/carpet-cleaning-page";
import CarDetailingPage from "@/components/car-detailing-page";
import UpholsteryCleaningPage from "@/components/upholstery-cleaning-page";
import PostConstructionCleaningPage from "@/components/post-construction-cleaning-page";
import AddedServicePage from "@/components/added-service-page";
import { getPublishedServices, getPublishedService } from "@/lib/services";
import { getActiveServiceAreas } from "@/lib/site-content";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublishedService(slug);

  if (!service) {
    return { title: "Service not found | Crown Cleaning Solutions" };
  }

  if (slug === "residential-deep-cleaning") {
    return {
      title: "Residential Deep Cleaning | Crown Cleaning Solutions",
      description:
        "Explore residential, deep, move-in / move-out, apartment, and condo cleaning options from Crown Cleaning Solutions in Denver and the metro area.",
    };
  }

  if (slug === "move-in-move-out-cleaning") {
    return {
      title: "Move-In / Move-Out Cleaning | Crown Cleaning Solutions",
      description:
        "Explore move-in and move-out cleaning from Crown Cleaning Solutions in Denver and the metro area. Request an estimate and share your service needs.",
    };
  }

  if (slug === "commercial-cleaning") {
    return {
      title: "Commercial Cleaning | Crown Cleaning Solutions",
      description:
        "Explore commercial cleaning for offices, restaurants, hotels, and other facilities in Denver and the metro area. Share your ZIP code to confirm coverage.",
    };
  }

  if (slug === "carpet-cleaning") {
    return {
      title: "Carpet Cleaning | Crown Cleaning Solutions",
      description:
        "Request carpet cleaning information from Crown Cleaning Solutions in Denver and the metro area. ZIP-code confirmation required.",
    };
  }

  if (slug === "car-detailing") {
    return {
      title: "Car Detailing | Crown Cleaning Solutions",
      description:
        "Explore Standard and Deep Car Detailing options from Crown Cleaning Solutions in Denver and the metro area. ZIP-code confirmation required.",
    };
  }

  if (slug === "upholstery-cleaning") {
    return {
      title: "Upholstery Cleaning | Crown Cleaning Solutions",
      description:
        "Request upholstery cleaning information from Crown Cleaning Solutions in Denver and the metro area. ZIP-code confirmation required.",
    };
  }

  if (slug === "post-construction-cleaning") {
    return {
      title: "Post-Construction Cleaning | Crown Cleaning Solutions",
      description:
        "Request post-construction cleaning information from Crown Cleaning Solutions in Denver and the metro area. ZIP-code confirmation required.",
    };
  }

  return {
    title: `${service.title} | Crown Cleaning Solutions`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getPublishedService(slug);

  if (!service) {
    notFound();
  }

  if (slug === "residential-deep-cleaning") {
    const [services, serviceAreas] = await Promise.all([
      getPublishedServices(),
      getActiveServiceAreas(),
    ]);

    return (
      <div className="crown-site">
        <SiteHeader />
        <ResidentialDeepCleaningPage
          services={services}
          serviceAreas={serviceAreas}
        />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "move-in-move-out-cleaning") {
    const services = await getPublishedServices();

    return (
      <div className="crown-site">
        <SiteHeader />
        <MoveInMoveOutCleaningPage services={services} service={service} />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "commercial-cleaning") {
    const services = await getPublishedServices();

    return (
      <div className="crown-site">
        <SiteHeader />
        <CommercialCleaningPage services={services} service={service} />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "carpet-cleaning") {
    const services = await getPublishedServices();

    return (
      <div className="crown-site">
        <SiteHeader />
        <CarpetCleaningPage services={services} service={service} />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "car-detailing") {
    const services = await getPublishedServices();

    return (
      <div className="crown-site">
        <SiteHeader />
        <CarDetailingPage services={services} service={service} />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "upholstery-cleaning" || slug === "post-construction-cleaning") {
    const services = await getPublishedServices();
    const Page =
      slug === "upholstery-cleaning"
        ? UpholsteryCleaningPage
        : PostConstructionCleaningPage;

    return (
      <div className="crown-site">
        <SiteHeader />
        <Page services={services} service={service} />
        <SiteFooter />
      </div>
    );
  }

  const services = await getPublishedServices();

  return (
    <div className="crown-site">
      <SiteHeader />
      <AddedServicePage services={services} service={service} />
      <SiteFooter />
    </div>
  );
}
