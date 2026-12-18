"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { getStaffSession } from "@/lib/staff-auth";

export type ChangePasswordState = { success?: boolean; message: string };

const passwordSchema = z
  .object({
    current: z.string().min(1, "Enter your current password."),
    next: z
      .string()
      .min(10, "The new password must be at least 10 characters.")
      .max(72, "The new password must be 72 characters or fewer."),
    confirm: z.string(),
  })
  .refine((value) => value.next === value.confirm, {
    path: ["confirm"],
    message: "The new password and its confirmation do not match.",
  })
  .refine((value) => value.next !== value.current, {
    path: ["next"],
    message: "Choose a new password that is different from the current one.",
  });

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function changePassword(
  _previous: ChangePasswordState,
  formData: FormData,
): Promise<ChangePasswordState> {
  const { supabase, user, role } = await getStaffSession();
  if (!user || !role) redirect("/admin/login");
  if (!user.email) return { message: "This account has no email address, so its password cannot be changed here." };

  const parsed = passwordSchema.safeParse({
    current: field(formData, "current_password"),
    next: field(formData, "new_password"),
    confirm: field(formData, "confirm_password"),
  });
  if (!parsed.success) {
    return { message: parsed.error.issues[0]?.message ?? "Review the password fields." };
  }

  // Confirm the person at the keyboard knows the current password.
  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: parsed.data.current,
  });
  if (verifyError) {
    return { message: "The current password is not correct." };
  }

  const { error: updateError } = await supabase.auth.updateUser({
    password: parsed.data.next,
  });
  if (updateError) {
    console.error("Unable to change a staff password.", { code: updateError.code });
    if (updateError.code === "weak_password") {
      return { message: "That password is too easy to guess. Choose a longer or less common one." };
    }
    if (updateError.code === "same_password") {
      return { message: "Choose a new password that is different from the current one." };
    }
    return { message: "Unable to change the password. Please try again." };
  }

  return { success: true, message: "Your password has been changed." };
}
