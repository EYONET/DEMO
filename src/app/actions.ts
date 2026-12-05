"use server";

import { z } from "zod";
import type { InquiryActionState } from "@/lib/inquiry-action-state";
import {
  inquirySchema,
  moveCleaningInquiryDetailsSchema,
} from "@/lib/inquiry-validation";
import { createClient } from "@/lib/supabase/server";
import { checkInquiryProtection } from "@/lib/turnstile";
import { sendInquiryNotification } from "@/lib/inquiry-notification";

function getTextField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function submitInquiry(
  _previousState: InquiryActionState,
  formData: FormData,
): Promise<InquiryActionState> {
  const protection = await checkInquiryProtection(formData);
  if (protection === "honeypot") {
    return {
      message: "We couldn't submit your request. Please refresh the page and try again.",
    };
  }

  if (protection === "captcha") {
    return {
      message: "Please complete the security check and try again.",
    };
  }

  const result = inquirySchema.safeParse({
    customer_name: getTextField(formData, "customer_name"),
    email: getTextField(formData, "email"),
    phone: getTextField(formData, "phone"),
    city: getTextField(formData, "city"),
    postal_code: getTextField(formData, "postal_code"),
    property_type: getTextField(formData, "property_type"),
    size_or_room_count: getTextField(formData, "size_or_room_count"),
    move_cleaning_type: getTextField(formData, "move_cleaning_type"),
    service_id: getTextField(formData, "service_id"),
    message: getTextField(formData, "message"),
  });

  if (!result.success) {
    return {
      fieldErrors: z.flattenError(result.error).fieldErrors,
      message: "Please check the highlighted fields and try again.",
    };
  }

  const supabase = await createClient();
  const serviceId = result.data.service_id || null;
  let serviceSlug: string | null = null;
  let serviceName = "Not specified";

  if (serviceId) {
    const { data: service, error: serviceError } = await supabase
      .from("services")
      .select("id, slug, title")
      .eq("id", serviceId)
      .eq("status", "published")
      .maybeSingle();

    if (serviceError) {
      console.error("Unable to verify the selected inquiry service.", {
        code: serviceError.code,
      });
      return {
        message: "We couldn't verify the selected service. Please try again.",
      };
    }

    if (!service) {
      return {
        fieldErrors: {
          service_id: ["Choose a currently available service."],
        },
        message: "Please check the highlighted fields and try again.",
      };
    }

    serviceSlug = service.slug;
    serviceName = service.title;
  }

  if (serviceSlug === "move-in-move-out-cleaning") {
    const details = moveCleaningInquiryDetailsSchema.safeParse({
      property_type: result.data.property_type,
      size_or_room_count: result.data.size_or_room_count,
      move_cleaning_type: result.data.move_cleaning_type,
    });

    if (!details.success) {
      return {
        fieldErrors: z.flattenError(details.error).fieldErrors,
        message: "Please check the highlighted fields and try again.",
      };
    }
  }

  const { error } = await supabase.from("inquiries").insert({
    customer_name: result.data.customer_name,
    email: result.data.email,
    phone: result.data.phone || null,
    city: result.data.city || null,
    postal_code: result.data.postal_code,
    property_type:
      serviceSlug === "move-in-move-out-cleaning"
        ? result.data.property_type || null
        : null,
    size_or_room_count:
      serviceSlug === "move-in-move-out-cleaning"
        ? result.data.size_or_room_count || null
        : null,
    move_cleaning_type:
      serviceSlug === "move-in-move-out-cleaning"
        ? result.data.move_cleaning_type || null
        : null,
    service_id: serviceId,
    message: result.data.message || null,
    privacy_notice_version: "inquiry-notice-2026-10-15-v1",
  });

  if (error) {
    if (error.code === "P0001" && error.message === "recent_inquiry_duplicate") {
      return {
        message:
          "We recently received a request from this email address. Please wait 10 minutes before sending another.",
      };
    }

    console.error("Unable to save an inquiry.", { code: error.code });
    return {
      message:
        "We couldn't save your request right now. Please try again later.",
    };
  }

  await sendInquiryNotification({
    status: "saved",
    inquiry: {
      createdAt: new Date().toISOString(),
      customerName: result.data.customer_name,
      serviceName,
      postalCode: result.data.postal_code,
    },
  });

  return {
    success: true,
    message:
      "Your request was received. The team will follow up to discuss your needs and confirm availability. This is not a confirmed appointment.",
  };
}
