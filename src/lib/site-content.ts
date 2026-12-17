import { createClient } from "@/lib/supabase/server";
import {
  defaultHomepageAboutSettings,
  parseHomepageAboutSettings,
} from "@/lib/homepage-about";
import type { HomepageAboutSettings } from "@/lib/homepage-about";
import {
  defaultHomepageHeroSettings,
  parseHomepageHeroSettings,
} from "@/lib/homepage-hero";
import type { HomepageHeroSettings } from "@/lib/homepage-hero";
import {
  HOME_SERVICE_AREA_KEY,
  defaultHomeServiceAreaSettings,
  parseHomeServiceAreaSettings,
} from "@/lib/home-service-area";
import type { HomeServiceAreaSettings } from "@/lib/home-service-area";
import {
  HOME_CLEANING_OPTIONS_KEY,
  defaultHomeCleaningOptionsSettings,
  parseHomeCleaningOptionsSettings,
} from "@/lib/home-cleaning-options";
import type { HomeCleaningOptionsSettings } from "@/lib/home-cleaning-options";
import {
  CUSTOMER_FEEDBACK_KEY,
  defaultCustomerFeedbackSettings,
  parseCustomerFeedbackSettings,
} from "@/lib/customer-feedback";
import type { CustomerFeedbackSettings } from "@/lib/customer-feedback";
import {
  LIGHT_DEEP_PAGE_KEY,
  defaultLightDeepPageSettings,
  parseLightDeepPageSettings,
} from "@/lib/light-deep-page";
import type { LightDeepPageSettings } from "@/lib/light-deep-page";
import { FAQ_TEXT_KEY, defaultFaqTextSettings, parseFaqTextSettings } from "@/lib/faq-text";
import type { FaqTextSettings } from "@/lib/faq-text";
import {
  CAR_DETAILING_CHECKLIST_KEY,
  defaultCarDetailingChecklistSettings,
  parseCarDetailingChecklistSettings,
} from "@/lib/car-detailing-checklist";
import type { CarDetailingChecklistSettings } from "@/lib/car-detailing-checklist";
import {
  defaultServiceAboutSettings,
  parseServiceAboutSettings,
  serviceAboutKey,
} from "@/lib/service-about";
import type { ServiceAboutSettings, ServiceAboutSlug } from "@/lib/service-about";
import {
  CAR_DETAILING_PAGE_KEY,
  defaultCarDetailingPageSettings,
  parseCarDetailingPageSettings,
} from "@/lib/car-detailing-page";
import type { CarDetailingPageSettings } from "@/lib/car-detailing-page";
import {
  RESIDENTIAL_PAGE_KEY,
  defaultResidentialPageSettings,
  parseResidentialPageSettings,
} from "@/lib/residential-page";
import type { ResidentialPageSettings } from "@/lib/residential-page";
import {
  COMMERCIAL_PAGE_KEY,
  defaultCommercialPageSettings,
  parseCommercialPageSettings,
} from "@/lib/commercial-page";
import type { CommercialPageSettings } from "@/lib/commercial-page";
import {
  MOVE_IN_MOVE_OUT_PAGE_KEY,
  defaultMoveInMoveOutPageSettings,
  parseMoveInMoveOutPageSettings,
} from "@/lib/move-in-move-out-page";
import type { MoveInMoveOutPageSettings } from "@/lib/move-in-move-out-page";
import {
  defaultServiceRequestImageSettings,
  defaultServiceRequestPageSettings,
  parseServiceRequestImageSettings,
  parseServiceRequestPageSettings,
  serviceRequestImageKey,
  serviceRequestPageKey,
} from "@/lib/service-request-page";
import type {
  ServiceHeroImageSlug,
  ServiceRequestImageSettings,
  ServiceRequestPageSettings,
  ServiceRequestPageSlug,
} from "@/lib/service-request-page";
import {
  ABOUT_PAGE_KEY,
  defaultAboutPageSettings,
  parseAboutPageSettings,
} from "@/lib/about-page";
import type { AboutPageSettings } from "@/lib/about-page";
import {
  SERVICE_HOW_IT_WORKS_KEY,
  defaultServiceHowItWorksSettings,
  parseServiceHowItWorksSettings,
} from "@/lib/service-how-it-works";
import type { ServiceHowItWorksSettings } from "@/lib/service-how-it-works";
import {
  SATISFACTION_GUARANTEE_KEY,
  defaultSatisfactionGuaranteeSettings,
  parseSatisfactionGuaranteeSettings,
} from "@/lib/satisfaction-guarantee";
import type { SatisfactionGuaranteeSettings } from "@/lib/satisfaction-guarantee";
import {
  CAR_DETAILING_LEVELS_KEY,
  defaultCarDetailingLevelsSettings,
  parseCarDetailingLevelsSettings,
} from "@/lib/car-detailing-levels";
import type { CarDetailingLevelsSettings } from "@/lib/car-detailing-levels";
import {
  SERVICE_PAGE_AREA_KEY,
  defaultServicePageAreaSettings,
  parseServicePageAreaSettings,
} from "@/lib/service-page-area";
import type { ServicePageAreaSettings } from "@/lib/service-page-area";
import {
  RESIDENTIAL_CLEANING_OPTIONS_KEY,
  defaultResidentialCleaningOptionsSettings,
  parseResidentialCleaningOptionsSettings,
} from "@/lib/residential-cleaning-options";
import type { Database, Json } from "@/lib/supabase/database.types";

export type ActiveServiceArea = Pick<
  Database["public"]["Tables"]["service_areas"]["Row"],
  "id" | "city" | "state" | "postal_codes" | "map_url"
>;

export type PublicContactDetails = {
  email: string | null;
  phone: string | null;
  alternatePhone: string | null;
  businessHours: string | null;
};

const defaultPublicContactDetails: PublicContactDetails = {
  email: "info@cleancrown.net",
  phone: "983-456-4745",
  alternatePhone: "(720) 757 1163",
  businessHours: "Monday through Saturday, 8:00 AM–5:00 PM",
};

export type PublicHomeCopy = {
  eyebrow: string;
  headline: string;
  introduction: string;
  galleryEnabled: boolean;
  beforeAfterEnabled: boolean;
};

export async function getPublicHomeHero(): Promise<HomepageHeroSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "home_hero")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the public homepage hero image.", {
      cause: error,
    });
  }

  return data
    ? parseHomepageHeroSettings(data.value)
    : defaultHomepageHeroSettings;
}

export async function getPublicHomeAbout(): Promise<HomepageAboutSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "home_about")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the public homepage about section.", {
      cause: error,
    });
  }

  return data
    ? parseHomepageAboutSettings(data.value)
    : defaultHomepageAboutSettings;
}

export async function getPublicHomeServiceArea(): Promise<HomeServiceAreaSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", HOME_SERVICE_AREA_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the homepage service area section.", {
      cause: error,
    });
  }
  if (!data) return defaultHomeServiceAreaSettings;

  try {
    return parseHomeServiceAreaSettings(data.value);
  } catch (parseError) {
    // Never take the homepage down because of bad stored content.
    console.error("Stored homepage service area settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultHomeServiceAreaSettings;
  }
}

export async function getPublicHomeCleaningOptions(): Promise<HomeCleaningOptionsSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", HOME_CLEANING_OPTIONS_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the homepage Standard and Deep section.", {
      cause: error,
    });
  }
  if (!data) return defaultHomeCleaningOptionsSettings;

  try {
    return parseHomeCleaningOptionsSettings(data.value);
  } catch (parseError) {
    // Never take the homepage down because of bad stored content.
    console.error("Stored homepage cleaning options settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultHomeCleaningOptionsSettings;
  }
}

export async function getPublicLightDeepPage(): Promise<LightDeepPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", LIGHT_DEEP_PAGE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Standard and Deep Cleaning page.", {
      cause: error,
    });
  }
  if (!data) return defaultLightDeepPageSettings;

  try {
    return parseLightDeepPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Standard and Deep Cleaning page settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultLightDeepPageSettings;
  }
}

export async function getPublicCustomerFeedback(): Promise<CustomerFeedbackSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", CUSTOMER_FEEDBACK_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the customer feedback settings.", {
      cause: error,
    });
  }
  if (!data) return defaultCustomerFeedbackSettings;

  try {
    return parseCustomerFeedbackSettings(data.value);
  } catch (parseError) {
    // Never take the public pages down because of bad stored content.
    console.error("Stored customer feedback settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultCustomerFeedbackSettings;
  }
}

export async function getPublicServiceHowItWorks(): Promise<ServiceHowItWorksSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", SERVICE_HOW_IT_WORKS_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the service pages How it works section.", {
      cause: error,
    });
  }
  if (!data) return defaultServiceHowItWorksSettings;

  try {
    return parseServiceHowItWorksSettings(data.value);
  } catch (parseError) {
    // Never take the service pages down because of bad stored content.
    console.error("Stored service How it works settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultServiceHowItWorksSettings;
  }
}

export async function getPublicServicePageArea(): Promise<ServicePageAreaSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", SERVICE_PAGE_AREA_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the service pages Service area section.", {
      cause: error,
    });
  }
  if (!data) return defaultServicePageAreaSettings;

  try {
    return parseServicePageAreaSettings(data.value);
  } catch (parseError) {
    // Never take the public pages down because of bad stored content.
    console.error("Stored service page area settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultServicePageAreaSettings;
  }
}

export async function getPublicCarDetailingLevels(): Promise<CarDetailingLevelsSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", CAR_DETAILING_LEVELS_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Car Detailing levels section.", {
      cause: error,
    });
  }
  if (!data) return defaultCarDetailingLevelsSettings;

  try {
    return parseCarDetailingLevelsSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Car Detailing levels settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultCarDetailingLevelsSettings;
  }
}

export async function getPublicResidentialCleaningOptions(): Promise<HomeCleaningOptionsSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", RESIDENTIAL_CLEANING_OPTIONS_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Residential Standard and Deep section.", {
      cause: error,
    });
  }
  if (!data) return defaultResidentialCleaningOptionsSettings;

  try {
    return parseResidentialCleaningOptionsSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Residential Standard and Deep settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultResidentialCleaningOptionsSettings;
  }
}

export async function getPublicSatisfactionGuarantee(): Promise<SatisfactionGuaranteeSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", SATISFACTION_GUARANTEE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the satisfaction guarantee section.", {
      cause: error,
    });
  }
  if (!data) return defaultSatisfactionGuaranteeSettings;

  try {
    return parseSatisfactionGuaranteeSettings(data.value);
  } catch (parseError) {
    // Never take the public pages down because of bad stored content.
    console.error("Stored satisfaction guarantee settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultSatisfactionGuaranteeSettings;
  }
}

const defaultHomeCopy: PublicHomeCopy = {
  eyebrow: "Serving Denver and the Metro Area",
  headline: "The right clean for your space.",
  introduction:
    "Explore our full range of professional cleaning solutions:\n\n1. Commercial Cleaning\n2. Residential Deep Cleaning\n3. Move-in / Move-out Cleaning\n4. Post-Construction Cleaning\n5. Carpet Cleaning\n6. Upholstery Cleaning\n7. Car Detailing\n\nReady to get started? Send us your request, and our team will be glad to discuss the details of your service.",
  galleryEnabled: false,
  beforeAfterEnabled: false,
};

const legacyDemoHomeCopy: PublicHomeCopy = {
  eyebrow: "A little more breathing room",
  headline: "Come home to a brighter kind of clean.",
  introduction:
    "Thoughtful home cleaning that gives you back your time—and makes your space feel like your favorite place.",
  galleryEnabled: false,
  beforeAfterEnabled: false,
};

function getJsonString(value: Json, key: string): string | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }

  const field = value[key];
  return typeof field === "string" && field.trim() ? field.trim() : null;
}

function getJsonBoolean(value: Json, key: string, fallback: boolean): boolean {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return fallback;
  }

  const field = value[key];
  return typeof field === "boolean" ? field : fallback;
}

function getJsonStringOrDefault(value: Json, key: string, fallback: string): string | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return fallback;
  }

  if (!(key in value)) {
    return fallback;
  }

  return getJsonString(value, key);
}

export async function getActiveServiceAreas(): Promise<ActiveServiceArea[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("service_areas")
    .select("id, city, state, postal_codes, map_url")
    .eq("is_active", true)
    .order("sort_order")
    .order("city");

  if (error) {
    throw new Error("Unable to load active service areas.", { cause: error });
  }

  return data;
}

export async function getPublicContactDetails(): Promise<PublicContactDetails> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "contact")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load public contact details.", { cause: error });
  }

  const email = data
    ? getJsonStringOrDefault(data.value, "email", defaultPublicContactDetails.email ?? "")
    : defaultPublicContactDetails.email;
  const phone = data
    ? getJsonStringOrDefault(data.value, "phone", defaultPublicContactDetails.phone ?? "")
    : defaultPublicContactDetails.phone;
  const alternatePhone = data
    ? getJsonStringOrDefault(
        data.value,
        "alternatePhone",
        defaultPublicContactDetails.alternatePhone ?? "",
      )
    : defaultPublicContactDetails.alternatePhone;
  const businessHours = data
    ? getJsonStringOrDefault(
        data.value,
        "businessHours",
        defaultPublicContactDetails.businessHours ?? "",
      )
    : defaultPublicContactDetails.businessHours;

  return {
    email:
      email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null,
    phone:
      phone && /^\+?[0-9().\-\s]{7,30}$/.test(phone) ? phone : null,
    alternatePhone:
      alternatePhone && /^\+?[0-9().\-\s]{7,30}$/.test(alternatePhone)
        ? alternatePhone
        : null,
    businessHours:
      businessHours && businessHours.length <= 160 ? businessHours : null,
  };
}

export async function getPublicHomeCopy(): Promise<PublicHomeCopy> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "home_copy")
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load public homepage copy.", { cause: error });
  }

  if (!data || typeof data.value !== "object" || data.value === null || Array.isArray(data.value)) {
    return defaultHomeCopy;
  }

  const eyebrow = getJsonString(data.value, "eyebrow");
  const headline = getJsonString(data.value, "headline");
  const introduction = getJsonString(data.value, "introduction");
  const galleryEnabled = getJsonBoolean(data.value, "gallery_enabled", false);
  const beforeAfterEnabled = getJsonBoolean(data.value, "before_after_enabled", false);
  const [galleryResult, beforeAfterResult] = await Promise.all([
    galleryEnabled
      ? supabase.from("homepage_gallery_images").select("id", { count: "exact", head: true })
      : Promise.resolve({ count: 0, error: null }),
    beforeAfterEnabled
      ? supabase.from("homepage_before_after_pairs").select("id", { count: "exact", head: true })
      : Promise.resolve({ count: 0, error: null }),
  ]);

  if (galleryResult.error) {
    throw new Error("Unable to verify homepage gallery visibility.", { cause: galleryResult.error });
  }
  if (beforeAfterResult.error) {
    throw new Error("Unable to verify before-and-after section visibility.", { cause: beforeAfterResult.error });
  }

  return {
    eyebrow:
      eyebrow === legacyDemoHomeCopy.eyebrow ||
      eyebrow === "Serving Aurora and Denver, Colorado"
        ? defaultHomeCopy.eyebrow
        : eyebrow ?? defaultHomeCopy.eyebrow,
    headline:
      headline === legacyDemoHomeCopy.headline
        ? defaultHomeCopy.headline
        : headline ?? defaultHomeCopy.headline,
    introduction:
      introduction === legacyDemoHomeCopy.introduction ||
      introduction === "Explore Commercial Cleaning, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, Post-Construction Cleaning, and Car Detailing. Share your request with the team to discuss service details."
        ? defaultHomeCopy.introduction
        : introduction ?? defaultHomeCopy.introduction,
    galleryEnabled: galleryEnabled && (galleryResult.count ?? 0) > 0,
    beforeAfterEnabled: beforeAfterEnabled && (beforeAfterResult.count ?? 0) > 0,
  };
}

export async function getPublicAboutPage(): Promise<AboutPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", ABOUT_PAGE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the About page.", { cause: error });
  }
  if (!data) return defaultAboutPageSettings;

  try {
    return parseAboutPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored About page settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultAboutPageSettings;
  }
}

export async function getPublicServiceRequestPage(
  slug: ServiceRequestPageSlug,
): Promise<ServiceRequestPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", serviceRequestPageKey(slug))
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the service page text.", { cause: error });
  }
  if (!data) return defaultServiceRequestPageSettings[slug];

  try {
    return parseServiceRequestPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored service page settings are invalid.", {
      slug,
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultServiceRequestPageSettings[slug];
  }
}

export async function getPublicServiceRequestImage(
  slug: ServiceHeroImageSlug,
): Promise<ServiceRequestImageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", serviceRequestImageKey(slug))
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the service page image.", { cause: error });
  }
  if (!data) return defaultServiceRequestImageSettings[slug];

  try {
    return parseServiceRequestImageSettings(data.value);
  } catch (parseError) {
    console.error("Stored service page image settings are invalid.", {
      slug,
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultServiceRequestImageSettings[slug];
  }
}

export async function getPublicMoveInMoveOutPage(): Promise<MoveInMoveOutPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", MOVE_IN_MOVE_OUT_PAGE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Move-In / Move-Out page text.", { cause: error });
  }
  if (!data) return defaultMoveInMoveOutPageSettings;

  try {
    return parseMoveInMoveOutPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Move-In / Move-Out page settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultMoveInMoveOutPageSettings;
  }
}

export async function getPublicCommercialPage(): Promise<CommercialPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", COMMERCIAL_PAGE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Commercial page text.", { cause: error });
  }
  if (!data) return defaultCommercialPageSettings;

  try {
    return parseCommercialPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Commercial page settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultCommercialPageSettings;
  }
}

export async function getPublicResidentialPage(): Promise<ResidentialPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", RESIDENTIAL_PAGE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Residential page text.", { cause: error });
  }
  if (!data) return defaultResidentialPageSettings;

  try {
    return parseResidentialPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Residential page settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultResidentialPageSettings;
  }
}


export async function getPublicCarDetailingPage(): Promise<CarDetailingPageSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", CAR_DETAILING_PAGE_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the Car Detailing page text.", { cause: error });
  }
  if (!data) return defaultCarDetailingPageSettings;

  try {
    return parseCarDetailingPageSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored Car Detailing page settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultCarDetailingPageSettings;
  }
}

export async function getPublicServiceAbout(slug: ServiceAboutSlug): Promise<ServiceAboutSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", serviceAboutKey(slug))
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the About this service text.", { cause: error });
  }
  if (!data) return defaultServiceAboutSettings[slug];

  try {
    return parseServiceAboutSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored About this service settings are invalid.", {
      slug,
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultServiceAboutSettings[slug];
  }
}

export async function getPublicCarDetailingChecklist(): Promise<CarDetailingChecklistSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", CAR_DETAILING_CHECKLIST_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the car detailing checklist.", { cause: error });
  }
  if (!data) return defaultCarDetailingChecklistSettings;

  try {
    return parseCarDetailingChecklistSettings(data.value);
  } catch (parseError) {
    // Never take the public page down because of bad stored content.
    console.error("Stored car detailing checklist settings are invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultCarDetailingChecklistSettings;
  }
}

export async function getPublicFaqText(): Promise<FaqTextSettings> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", FAQ_TEXT_KEY)
    .maybeSingle();

  if (error) {
    throw new Error("Unable to load the FAQ chatbot text.", { cause: error });
  }
  if (!data) return defaultFaqTextSettings;

  try {
    return parseFaqTextSettings(data.value);
  } catch (parseError) {
    // Never take the chatbot down because of bad stored content.
    console.error("Stored FAQ chatbot text is invalid.", {
      message: parseError instanceof Error ? parseError.message : "Invalid settings",
    });
    return defaultFaqTextSettings;
  }
}
