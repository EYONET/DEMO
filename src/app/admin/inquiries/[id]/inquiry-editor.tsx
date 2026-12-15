"use client";

import { startTransition, useActionState } from "react";
import type { FormEvent } from "react";
import { deleteInquiry, updateInquiry } from "@/app/admin/actions";
import { ToastResult } from "@/app/admin/cms-feedback";
import type { InquiryActionState } from "@/lib/inquiry-action-state";
import type { Database } from "@/lib/supabase/database.types";

const initialState: InquiryActionState = {};

/**
 * React 19 resets a form after a <form action> finishes, which snaps the
 * Status dropdown back to how it looked when the page loaded. Submitting
 * through onSubmit keeps what the user selected.
 */
function submitWithoutReset(formAction: (formData: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };
}

type InquiryStatus = Database["public"]["Enums"]["inquiry_status"];

export default function InquiryEditor({
  id,
  status,
  staffNotes,
}: {
  id: string;
  status: InquiryStatus;
  staffNotes: string | null;
}) {
  const [state, formAction, isPending] = useActionState(
    updateInquiry,
    initialState,
  );

  return (
    <form className="inquiry-editor" onSubmit={submitWithoutReset(formAction)}>
      <input type="hidden" name="id" value={id} />
      <label>
        Status
        <select name="status" defaultValue={status}>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="quoted">Quoted</option>
          <option value="scheduled">Scheduled</option>
          <option value="closed">Closed</option>
        </select>
      </label>
      <label>
        Staff notes <span className="optional">(visible only to staff)</span>
        <textarea
          name="staff_notes"
          rows={8}
          maxLength={8000}
          defaultValue={staffNotes ?? ""}
        />
      </label>
      <ToastResult state={state} />
      <button className="button button-dark" type="submit" disabled={isPending}>
        {isPending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}

export function InquiryDeleteForm({ id }: { id: string }) {
  const [state, formAction, isPending] = useActionState(
    deleteInquiry,
    initialState,
  );

  return (
    <form
      className="inquiry-delete-form"
      action={formAction}
      onSubmit={(event) => {
        if (
          !window.confirm(
            "Permanently delete this inquiry and its activity history? This cannot be undone.",
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <ToastResult state={state} tone="delete" />
      <button className="button button-danger" type="submit" disabled={isPending}>
        {isPending ? "Deleting…" : "Delete inquiry"}
      </button>
    </form>
  );
}
