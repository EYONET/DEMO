"use client";

import Script from "next/script";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitInquiry } from "@/app/actions";
import type { InquiryActionState } from "@/lib/inquiry-action-state";
import type { PublishedService } from "@/lib/services";

const initialState: InquiryActionState = {};
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type TurnstileOptions = {
  sitekey: string;
  action: "inquiry";
  size: "flexible";
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

type InquiryFormValues = {
  customer_name: string;
  email: string;
  phone: string;
  city: string;
  postal_code: string;
  property_type: string;
  size_or_room_count: string;
  move_cleaning_type: string;
  service_id: string;
  message: string;
  website: string;
};

const initialValues: InquiryFormValues = {
  customer_name: "",
  email: "",
  phone: "",
  city: "",
  postal_code: "",
  property_type: "",
  size_or_room_count: "",
  move_cleaning_type: "",
  service_id: "",
  message: "",
  website: "",
};

type InquiryFormProps = {
  services: PublishedService[];
  defaultServiceId?: string;
  moveDetails?: boolean;
};

export default function InquiryForm({
  services,
  defaultServiceId = "",
  moveDetails = false,
}: InquiryFormProps) {
  const [values, setValues] = useState(() => ({
    ...initialValues,
    service_id: defaultServiceId,
  }));
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    initialState,
  );
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileMessage, setTurnstileMessage] = useState("");
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const wasPending = useRef(false);

  useEffect(() => {
    const turnstile = window.turnstile;
    const container = turnstileContainer.current;
    if (
      !turnstileReady ||
      !turnstileSiteKey ||
      !turnstile ||
      !container ||
      turnstileWidgetId.current
    ) {
      return;
    }

    try {
      turnstileWidgetId.current = turnstile.render(container, {
        sitekey: turnstileSiteKey,
        action: "inquiry",
        size: "flexible",
        callback: (token) => {
          setTurnstileToken(token);
          setTurnstileMessage("");
        },
        "error-callback": () => {
          setTurnstileToken("");
          setTurnstileMessage(
            "The security check could not be completed. Please try again.",
          );
        },
        "expired-callback": () => {
          setTurnstileToken("");
          setTurnstileMessage("The security check expired. Please try again.");
        },
      });
    } catch {
      setTurnstileToken("");
      setTurnstileMessage(
        "The security check could not be loaded. Please try again later.",
      );
    }

    return () => {
      const widgetId = turnstileWidgetId.current;
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
        turnstileWidgetId.current = null;
      }
    };
  }, [turnstileReady]);

  useEffect(() => {
    if (wasPending.current && !isPending) {
      setTurnstileToken("");
      setTurnstileMessage("");
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId.current);
      }
    }
    wasPending.current = isPending;
  }, [isPending]);

  function updateField<Field extends keyof InquiryFormValues>(
    field: Field,
    value: InquiryFormValues[Field],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  if (state.success) {
    return (
      <div className="quote-form" aria-labelledby="estimate-heading">
        <div className="form-heading">
          <h3 id="estimate-heading">Request received</h3>
        </div>
        <p className="form-status" role="status">
          {state.message}
        </p>
      </div>
    );
  }

  const fieldError = (name: keyof NonNullable<InquiryActionState["fieldErrors"]>) =>
    state.fieldErrors?.[name]?.[0];
  const postalCodeField = (
    <label>
      ZIP code <span className="required-mark" aria-hidden="true">*</span>
      <input
        autoComplete="postal-code"
        inputMode="numeric"
        name="postal_code"
        required
        pattern="[0-9]{5}(-[0-9]{4})?"
        maxLength={10}
        value={values.postal_code}
        onChange={(event) =>
          updateField("postal_code", event.currentTarget.value)
        }
        aria-invalid={Boolean(fieldError("postal_code"))}
        aria-describedby={
          fieldError("postal_code") ? "postal-code-error" : undefined
        }
      />
      {fieldError("postal_code") && (
        <span className="field-error" id="postal-code-error">
          {fieldError("postal_code")}
        </span>
      )}
    </label>
  );

  return (
    <div className="quote-form" aria-labelledby="estimate-heading">
      <div className="form-heading">
        <h3 id="estimate-heading">Request an estimate</h3>
        <span>We’ll follow up to discuss details</span>
      </div>
      <form action={formAction} noValidate>
        <div className="form-row">
          <label>
            Your name <span className="required-mark" aria-hidden="true">*</span>
            <input
              autoComplete="name"
              name="customer_name"
              required
              maxLength={160}
              value={values.customer_name}
              onChange={(event) =>
                updateField("customer_name", event.currentTarget.value)
              }
              aria-invalid={Boolean(fieldError("customer_name"))}
              aria-describedby={
                fieldError("customer_name") ? "customer-name-error" : undefined
              }
            />
            {fieldError("customer_name") && (
              <span className="field-error" id="customer-name-error">
                {fieldError("customer_name")}
              </span>
            )}
          </label>
          <label>
            Email address <span className="required-mark" aria-hidden="true">*</span>
            <input
              autoComplete="email"
              type="email"
              name="email"
              required
              maxLength={320}
              value={values.email}
              onChange={(event) => updateField("email", event.currentTarget.value)}
              aria-invalid={Boolean(fieldError("email"))}
              aria-describedby={fieldError("email") ? "email-error" : undefined}
            />
            {fieldError("email") && (
              <span className="field-error" id="email-error">
                {fieldError("email")}
              </span>
            )}
          </label>
        </div>
        <div className={`form-row${moveDetails ? "" : " form-row-single"}`}>
          {postalCodeField}
          {moveDetails && (
            <label>
              Square footage <span className="optional">(optional)</span>
              <input
                inputMode="numeric"
                type="number"
                min={1}
                max={99999999}
                name="size_or_room_count"
                value={values.size_or_room_count}
                onChange={(event) =>
                  updateField("size_or_room_count", event.currentTarget.value)
                }
                aria-invalid={Boolean(fieldError("size_or_room_count"))}
                aria-describedby={
                  fieldError("size_or_room_count")
                    ? "size-error"
                    : undefined
                }
              />
              {fieldError("size_or_room_count") && (
                <span className="field-error" id="size-error">
                  {fieldError("size_or_room_count")}
                </span>
              )}
            </label>
          )}
        </div>
        {moveDetails && (
          <>
            <div className="form-row">
              <label>
                Property type <span className="optional">(optional)</span>
                <select
                  name="property_type"
                  value={values.property_type}
                  onChange={(event) =>
                    updateField("property_type", event.currentTarget.value)
                  }
                  aria-invalid={Boolean(fieldError("property_type"))}
                  aria-describedby={
                    fieldError("property_type")
                      ? "property-type-error"
                      : undefined
                  }
                >
                  <option value="">Choose a property type</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="condo">Condo</option>
                  <option value="other">Other</option>
                </select>
                {fieldError("property_type") && (
                  <span className="field-error" id="property-type-error">
                    {fieldError("property_type")}
                  </span>
                )}
              </label>
              <label>
                Cleaning type <span className="required-mark" aria-hidden="true">*</span>
                <select
                  name="move_cleaning_type"
                  required
                  value={values.move_cleaning_type}
                  onChange={(event) =>
                    updateField("move_cleaning_type", event.currentTarget.value)
                  }
                  aria-invalid={Boolean(fieldError("move_cleaning_type"))}
                  aria-describedby={
                    fieldError("move_cleaning_type")
                      ? "cleaning-type-error"
                      : undefined
                  }
                >
                  <option value="">Choose a cleaning type</option>
                  <option value="move_out">Move-out</option>
                  <option value="move_in">Move-in</option>
                  <option value="both">Move-in and move-out</option>
                </select>
                {fieldError("move_cleaning_type") && (
                  <span className="field-error" id="cleaning-type-error">
                    {fieldError("move_cleaning_type")}
                  </span>
                )}
              </label>
            </div>
          </>
        )}
        <div className={`form-row${moveDetails ? " form-row-single" : ""}`}>
          <label>
            Phone <span className="optional">(optional)</span>
            <input
              autoComplete="tel"
              type="tel"
              name="phone"
              maxLength={40}
              value={values.phone}
              onChange={(event) => updateField("phone", event.currentTarget.value)}
              aria-invalid={Boolean(fieldError("phone"))}
              aria-describedby={fieldError("phone") ? "phone-error" : undefined}
            />
            {fieldError("phone") && (
              <span className="field-error" id="phone-error">
                {fieldError("phone")}
              </span>
            )}
          </label>
          {!moveDetails && (
            <label>
              City <span className="optional">(optional)</span>
              <input
                autoComplete="address-level2"
                name="city"
                maxLength={120}
                value={values.city}
                onChange={(event) => updateField("city", event.currentTarget.value)}
                aria-invalid={Boolean(fieldError("city"))}
                aria-describedby={fieldError("city") ? "city-error" : undefined}
              />
              {fieldError("city") && (
                <span className="field-error" id="city-error">
                  {fieldError("city")}
                </span>
              )}
            </label>
          )}
        </div>
        {moveDetails ? (
          <input type="hidden" name="service_id" value={values.service_id} />
        ) : (
          <label>
            Service <span className="optional">(optional)</span>
            <select
              name="service_id"
              value={values.service_id}
              onChange={(event) =>
                updateField("service_id", event.currentTarget.value)
              }
              aria-invalid={Boolean(fieldError("service_id"))}
              aria-describedby={
                fieldError("service_id") ? "service-error" : undefined
              }
            >
              <option value="">Choose a service (optional)</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title}
                </option>
              ))}
            </select>
            {fieldError("service_id") && (
              <span className="field-error" id="service-error">
                {fieldError("service_id")}
              </span>
            )}
          </label>
        )}
        <label>
          What would you like us to know?{" "}
          <span className="optional">(optional)</span>
          <textarea
            name="message"
            rows={4}
            maxLength={4000}
            value={values.message}
            onChange={(event) => updateField("message", event.currentTarget.value)}
            aria-invalid={Boolean(fieldError("message"))}
            aria-describedby={
              fieldError("message") ? "message-error" : undefined
            }
          />
          {fieldError("message") && (
            <span className="field-error" id="message-error">
              {fieldError("message")}
            </span>
          )}
        </label>
        <p className="required-note">
          <span className="required-mark" aria-hidden="true">*</span> Required
        </p>
        <label className="honeypot" aria-hidden="true">
          Leave this field blank
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => updateField("website", event.currentTarget.value)}
          />
        </label>
        <input
          type="hidden"
          name="turnstile_token"
          value={turnstileToken}
        />
        <div className="turnstile-field">
          <div
            ref={turnstileContainer}
            className="turnstile-widget"
            data-action="inquiry"
          />
          {!turnstileSiteKey ? (
            <p className="form-status form-error" role="alert">
              The security check is unavailable. Please try again later.
            </p>
          ) : turnstileMessage ? (
            <p className="form-status form-error" role="alert">
              {turnstileMessage}
            </p>
          ) : !turnstileToken ? (
            <p className="form-status" role="status">
              Complete the security check to send your request.
            </p>
          ) : null}
        </div>
        {turnstileSiteKey && (
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setTurnstileReady(true)}
            onError={() => {
              setTurnstileToken("");
              setTurnstileMessage(
                "The security check could not be loaded. Please try again later.",
              );
            }}
          />
        )}
        <button
          className="button button-dark submit-button"
          type="submit"
          disabled={isPending || !turnstileToken || !turnstileSiteKey}
        >
          {isPending ? "Sending request…" : "Send estimate request"}
          {!isPending && <span aria-hidden="true"> ↗</span>}
        </button>
        {state.message && (
          <p
            className="form-status form-error"
            role="alert"
            aria-live="assertive"
          >
            {state.message}
          </p>
        )}
      </form>
      <p className="form-privacy">
        We use these details to respond to your request. Your submission is
        visible to authorized staff; please don’t include sensitive
        information.
      </p>
    </div>
  );
}
