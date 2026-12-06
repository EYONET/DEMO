import { z } from "zod";
import type { Json } from "@/lib/supabase/database.types";

export const DEFAULT_HOMEPAGE_ABOUT_IMAGE_URL =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80";

export const DEFAULT_HOMEPAGE_ABOUT_IMAGE_ALT =
  "Illustrative stock photograph of a clean, bright living room";

export const defaultHomepageAboutSettings = {
  eyebrow: "About Crown",
  headline: "Cleaning that starts with a conversation.",
  body: [
    "Crown Cleaning Solutions serves Denver and the surrounding metro area, with coverage confirmed by ZIP code. Our listed services include Commercial Cleaning, Carpet Cleaning, Upholstery Cleaning, Move-in / Move-out Cleaning, Residential Deep Cleaning, Post-Construction Cleaning, and Car Detailing.",
    "Every request starts with a direct conversation rather than an automated booking. A team member follows up to review your space, confirm service-area coverage and scope, and coordinate availability with you.",
  ].join("\n\n"),
  imagePath: null,
  imageAlt: DEFAULT_HOMEPAGE_ABOUT_IMAGE_ALT,
  isProjectPhoto: false,
};

const homepageAboutSettingsSchema = z.object({
  eyebrow: z.string().trim().min(1).max(120),
  headline: z.string().trim().min(1).max(240),
  body: z.string().trim().min(1).max(2000),
  image_path: z
    .string()
    .regex(
      /^homepage\/about\/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.(?:jpg|png|webp|avif)$/i,
    )
    .nullable(),
  image_alt: z.string().trim().min(1).max(300),
  is_project_photo: z.boolean(),
}).strict();

export type HomepageAboutSettings = {
  eyebrow: string;
  headline: string;
  body: string;
  imagePath: string | null;
  imageAlt: string;
  isProjectPhoto: boolean;
};

export function parseHomepageAboutSettings(value: Json): HomepageAboutSettings {
  const parsed = homepageAboutSettingsSchema.safeParse(value);
  if (!parsed.success) {
    throw new Error("Stored homepage about settings are invalid.", {
      cause: parsed.error,
    });
  }

  return {
    eyebrow: parsed.data.eyebrow,
    headline: parsed.data.headline,
    body: parsed.data.body,
    imagePath: parsed.data.image_path,
    imageAlt: parsed.data.image_alt,
    isProjectPhoto: parsed.data.is_project_photo,
  };
}

export function splitAboutParagraphs(body: string): string[] {
  return body
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
