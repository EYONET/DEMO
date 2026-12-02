"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { ContentActionState } from "@/app/admin/content/actions";
import type { InquiryActionState } from "@/lib/inquiry-action-state";

export type ToastTone = "success" | "delete" | "error";

type Toast = {
  id: number;
  message: string;
  tone: ToastTone;
};

const ToastContext = createContext<(message: string, tone: ToastTone) => void>(
  () => undefined,
);

export function CmsToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const nextId = useRef(0);

  const showToast = useCallback((message: string, tone: ToastTone) => {
    nextId.current += 1;
    setToast({ id: nextId.current, message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 9000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="cms-toast-stack" aria-live="polite" aria-atomic="true">
        {toast && (
          <div
            className={`cms-toast cms-toast-${toast.tone}`}
            key={toast.id}
            role={toast.tone === "error" ? "alert" : "status"}
          >
            <span className="cms-toast-mark" aria-hidden="true">
              {toast.tone === "success" ? "✓" : toast.tone === "delete" ? "−" : "!"}
            </span>
            <span>{toast.message}</span>
            <button
              type="button"
              className="cms-toast-dismiss"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useCmsToast() {
  return useContext(ToastContext);
}

export function ToastResult({
  state,
  tone = "success",
}: {
  state: ContentActionState | InquiryActionState;
  tone?: "success" | "delete";
}) {
  const showToast = useCmsToast();

  useEffect(() => {
    if (state.message) {
      showToast(state.message, state.success ? tone : "error");
    }
  }, [showToast, state, tone]);

  return state.message && !state.success ? (
    <p className="form-status form-error" role="alert">
      {state.message}
    </p>
  ) : null;
}

export function ToastOnMount({
  message,
  tone,
}: {
  message: string;
  tone: ToastTone;
}) {
  const showToast = useCmsToast();

  useEffect(() => {
    showToast(message, tone);
  }, [message, showToast, tone]);

  return null;
}
