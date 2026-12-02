import { z } from "zod";

export const postalCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{5}(?:-\d{4})?$/, "Enter a valid ZIP code.");

export const inquirySchema = z.object({
  customer_name: z.string().trim().min(1, "Enter your name.").max(160, "Name must be 160 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address.").max(320, "Email must be 320 characters or fewer.")),
  phone: z.string().trim().max(40, "Phone must be 40 characters or fewer."),
  city: z.string().trim().max(120, "City must be 120 characters or fewer."),
  postal_code: postalCodeSchema,
  property_type: z.string().trim().max(80, "Property type must be 80 characters or fewer."),
  size_or_room_count: z.string().trim().max(80, "Size must be 80 characters or fewer."),
  move_cleaning_type: z.enum(["", "move_in", "move_out", "both"]),
  service_id: z.union([z.literal(""), z.uuid("Choose a listed service.")]),
  message: z.string().trim().max(4000, "Message must be 4,000 characters or fewer."),
});

export const moveCleaningInquiryDetailsSchema = z.object({
  property_type: z.enum(["", "house", "apartment", "condo", "other"]),
  size_or_room_count: z
    .string()
    .trim()
    .regex(/^(?:[1-9]\d{0,7})?$/, "Enter square footage as a whole number."),
  move_cleaning_type: z.enum(["move_in", "move_out", "both"]),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
