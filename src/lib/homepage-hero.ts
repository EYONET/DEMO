import { z } from "zod";
import type { Json } from "@/lib/supabase/database.types";

export const DEFAULT_HOMEPAGE_HERO_IMAGE_URL =
  "https://static.vecteezy.com/system/resources/thumbnails/027/484/635/small_2x/man-cleaning-and-detailing-luxury-car-with-microfiber-cloth-car-wash-service-man-hand-holding-blue-microfiber-cloth-polish-red-car-after-cleaning-auto-care-service-business-concept-generative-ai-photo.jpg";

export const DEFAULT_HOMEPAGE_HERO_IMAGE_ALT =
  "Licensed illustrative stock image of a person polishing a car; not a Crown Cleaning Solutions project";

export const defaultHomepageHeroSettings = {
  imagePath: null,
  imageAlt: DEFAULT_HOMEPAGE_HERO_IMAGE_ALT,
  isProjectPhoto: false,
};

const homepageHeroSettingsSchema = z.object({
  image_path: z
    .string()
    .regex(
      /^homepage\/hero\/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.(?:jpg|png|webp|avif)$/i,
    )
    .nullable(),
  image_alt: z.string().trim().min(1).max(300),
  is_project_photo: z.boolean(),
}).strict();

export type HomepageHeroSettings = {
  imagePath: string | null;
  imageAlt: string;
  isProjectPhoto: boolean;
};

export function parseHomepageHeroSettings(value: Json): HomepageHeroSettings {
  const parsed = homepageHeroSettingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored homepage hero settings are invalid.", {
      cause: parsed.error,
    });
  }

  return {
    imagePath: parsed.data.image_path,
    imageAlt: parsed.data.image_alt,
    isProjectPhoto: parsed.data.is_project_photo,
  };
}
