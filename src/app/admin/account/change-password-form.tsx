"use client";

import { useActionState } from "react";
import { changePassword } from "./actions";
import type { ChangePasswordState } from "./actions";

const initialState: ChangePasswordState = { message: "" };

export default function ChangePasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initialState);

  return (
    <form className="cms-form" action={action}>
      <label>
        Current password
        <input
          type="password"
          name="current_password"
          autoComplete="current-password"
          required
        />
      </label>
      <label>
        New password <span className="optional">(at least 10 characters)</span>
        <input
          type="password"
          name="new_password"
          autoComplete="new-password"
          minLength={10}
          maxLength={72}
          required
        />
      </label>
      <label>
        Confirm new password
        <input
          type="password"
          name="confirm_password"
          autoComplete="new-password"
          minLength={10}
          maxLength={72}
          required
        />
      </label>
      {state.message && (
        <p
          className={`form-status ${state.success ? "form-success" : "form-error"}`}
          role={state.success ? "status" : "alert"}
        >
          {state.message}
        </p>
      )}
      <button className="button button-small button-dark" disabled={pending}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
