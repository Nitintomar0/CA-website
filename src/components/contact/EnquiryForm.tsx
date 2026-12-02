"use client";

import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  Info,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { firm } from "@/data/site";

export const ENQUIRY_SERVICE_OPTIONS = [
  "Accounting & Bookkeeping",
  "Company Registration",
  "Direct Tax Advisory",
  "GST & Indirect Tax",
  "Audit & Assurance",
  "Risk & Business Advisory",
  "Corporate & Secretarial Services",
  "General Enquiry",
] as const;

type PreferredMethod = "" | "Phone" | "Email";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredMethod: PreferredMethod;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionStatus =
  | "idle"
  | "submitting"
  | "success"
  | "not-configured"
  | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  preferredMethod: "",
};

function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.trim();
  if (!cleaned) return false;
  // Strip visual formatting characters
  const digits = cleaned.replace(/[\s()-]/g, "");
  // Accept +91XXXXXXXXXX, 91XXXXXXXXXX, 0XXXXXXXXXX, or 10-digit Indian mobile starting 6-9,
  // or valid Indian STD landline (0 + 2..4 STD digits + 6..8 subscriber digits -> 10-11 digits).
  const normalizedMobile = digits
    .replace(/^\+91/, "")
    .replace(/^91(?=\d{10}$)/, "")
    .replace(/^0(?=\d{10}$)/, "");
  if (/^[6-9]\d{9}$/.test(normalizedMobile)) return true;
  if (/^0[1-9]\d{8,9}$/.test(digits)) return true;
  return false;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your full name.";
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!isValidIndianPhone(values.phone)) {
    errors.phone =
      "Please enter a valid 10-digit Indian phone number (or +91 format).";
  }
  if (!values.subject) {
    errors.subject = "Please select what you would like help with.";
  }
  if (!values.message.trim()) {
    errors.message = "Please tell us a little about your requirement.";
  }
  return errors;
}

// Adapter separated from UI validation: uses NEXT_PUBLIC_ENQUIRY_ENDPOINT when configured;
// never simulates fake delivery or stores personal data in browser storage.
async function submitEnquiryPayload(
  payload: FormValues
): Promise<{ status: "success" | "not-configured" | "error"; detail?: string }> {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT?.trim();
  if (!endpoint) {
    return {
      status: "not-configured",
      detail: `Online delivery is not connected yet because no submission backend endpoint (NEXT_PUBLIC_ENQUIRY_ENDPOINT) is configured. Your entered details remain intact — please call our team directly on ${firm.contactPhone}.`,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return {
        status: "error",
        detail: `We could not deliver your enquiry right now. Your details remain intact below — please retry or call ${firm.contactPhone}.`,
      };
    }
    return { status: "success" };
  } catch {
    return {
      status: "error",
      detail: `A network issue prevented delivery. Your details remain intact below — please try again shortly or call ${firm.contactPhone}.`,
    };
  }
}

export function EnquiryForm() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorDetail, setErrorDetail] = useState("");
  const [hasSubmittedInvalid, setHasSubmittedInvalid] = useState(false);

  const updateValue = <Key extends keyof FormValues>(
    field: Key,
    value: FormValues[Key]
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === "not-configured" || status === "error") {
      setStatus("idle");
      setErrorDetail("");
    }
  };

  const focusFirstInvalid = (nextErrors: FormErrors) => {
    if (nextErrors.name) nameRef.current?.focus();
    else if (nextErrors.email) emailRef.current?.focus();
    else if (nextErrors.phone) phoneRef.current?.focus();
    else if (nextErrors.subject) subjectRef.current?.focus();
    else if (nextErrors.message) messageRef.current?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setHasSubmittedInvalid(true);
      setStatus("idle");
      focusFirstInvalid(nextErrors);
      return;
    }

    setHasSubmittedInvalid(false);
    setStatus("submitting");
    setErrorDetail("");

    const result = await submitEnquiryPayload(values);
    setStatus(result.status);
    if (result.detail) setErrorDetail(result.detail);
  };

  const errorList = Object.entries(errors).filter(
    ([, msg]) => Boolean(msg)
  ) as [keyof FormValues, string][];

  if (status === "success") {
    return (
      <div
        className="vco-form vco-form--success"
        role="status"
        aria-live="polite"
      >
        <div className="vco-success-check" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <circle
              className="vco-success-check__ring"
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              className="vco-success-check__mark"
              d="M20 33L28 41L45 24"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="vco-form__success-eyebrow">ENQUIRY SUBMITTED</p>
        <h3 className="vco-form__success-title">
          Thank you, {values.name.trim()}.
        </h3>
        <p className="vco-form__success-copy">
          Your enquiry regarding <strong>{values.subject}</strong> has been
          received and will be routed to the appropriate team at VRA Associates.
        </p>

        <button
          type="button"
          className="vco-btn vco-btn--outline-dark"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setStatus("idle");
            setErrorDetail("");
            setHasSubmittedInvalid(false);
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="vco-form" noValidate onSubmit={handleSubmit}>
      {hasSubmittedInvalid && errorList.length > 0 && (
        <div
          className="vco-form__error-summary"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle size={17} strokeWidth={1.85} aria-hidden="true" />
          <div>
            <strong>Please review the highlighted fields below:</strong>
            <ul>
              {errorList.map(([field, msg]) => (
                <li key={field}>{msg}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Group 01 — Personal Information */}
      <fieldset className="vco-form__group">
        <legend className="vco-form__legend">
          <span className="vco-form__legend-num">01</span>
          Personal Information
        </legend>

        <div className="vco-form__grid">
          <div className="vco-field vco-field--full">
            <label className="vco-field__label" htmlFor="vco-name">
              <span>Full Name</span>
              <em className="vco-req">Required</em>
            </label>
            <input
              ref={nameRef}
              id="vco-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              required
              value={values.name}
              onChange={(event) => updateValue("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "vco-name-error" : undefined}
            />
            {errors.name && (
              <p id="vco-name-error" className="vco-field__err" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="vco-field">
            <label className="vco-field__label" htmlFor="vco-email">
              <span>Email Address</span>
              <em className="vco-req">Required</em>
            </label>
            <input
              ref={emailRef}
              id="vco-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={values.email}
              onChange={(event) => updateValue("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "vco-email-error" : undefined}
            />
            {errors.email && (
              <p id="vco-email-error" className="vco-field__err" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="vco-field">
            <label className="vco-field__label" htmlFor="vco-phone">
              <span>Phone Number</span>
              <em className="vco-req">Required</em>
            </label>
            <input
              ref={phoneRef}
              id="vco-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              required
              value={values.phone}
              onChange={(event) => updateValue("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "vco-phone-error" : undefined}
            />
            {errors.phone && (
              <p id="vco-phone-error" className="vco-field__err" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Group 02 — Your Requirement */}
      <fieldset className="vco-form__group">
        <legend className="vco-form__legend">
          <span className="vco-form__legend-num">02</span>
          Your Requirement
        </legend>

        <div className="vco-field vco-field--full">
          <label className="vco-field__label" htmlFor="vco-subject">
            <span>What would you like help with?</span>
            <em className="vco-req">Required</em>
          </label>
          <div className="vco-select-wrap">
            <select
              ref={subjectRef}
              id="vco-subject"
              name="subject"
              required
              value={values.subject}
              onChange={(event) => updateValue("subject", event.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? "vco-subject-error" : undefined
              }
            >
              <option value="">Select a service category</option>
              {ENQUIRY_SERVICE_OPTIONS.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>
            <span className="vco-select-caret" aria-hidden="true">
              <ChevronDown size={15} strokeWidth={1.85} />
            </span>
          </div>
          {errors.subject && (
            <p id="vco-subject-error" className="vco-field__err" role="alert">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="vco-field vco-field--full">
          <label className="vco-field__label" htmlFor="vco-message">
            <span>Tell us about your requirement</span>
            <em className="vco-req">Required</em>
          </label>
          <textarea
            ref={messageRef}
            id="vco-message"
            name="message"
            rows={5}
            required
            placeholder="Share an outline of the matter, timeline context or questions you would like to discuss..."
            value={values.message}
            onChange={(event) => updateValue("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "vco-message-error" : undefined
            }
          />
          {errors.message && (
            <p id="vco-message-error" className="vco-field__err" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        {/* Optional Preferred Contact Method */}
        <div className="vco-field vco-field--full">
          <div className="vco-field__label">
            <span>Preferred contact method</span>
            <em className="vco-opt">Optional</em>
          </div>
          <div
            className="vco-method-group"
            role="group"
            aria-label="Preferred contact method"
          >
            <button
              type="button"
              aria-pressed={values.preferredMethod === "Phone"}
              className={`vco-method-pill ${
                values.preferredMethod === "Phone" ? "is-active" : ""
              }`}
              onClick={() =>
                updateValue(
                  "preferredMethod",
                  values.preferredMethod === "Phone" ? "" : "Phone"
                )
              }
            >
              <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Phone</span>
            </button>

            <button
              type="button"
              aria-pressed={values.preferredMethod === "Email"}
              className={`vco-method-pill ${
                values.preferredMethod === "Email" ? "is-active" : ""
              }`}
              onClick={() =>
                updateValue(
                  "preferredMethod",
                  values.preferredMethod === "Email" ? "" : "Email"
                )
              }
            >
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Email</span>
            </button>
          </div>
        </div>
      </fieldset>

      {/* Honest Delivery / Error State */}
      {(status === "not-configured" || status === "error") && (
        <div
          className={`vco-form__notice ${
            status === "error" ? "vco-form__notice--error" : ""
          }`}
          role="alert"
          aria-live="polite"
        >
          {status === "error" ? (
            <AlertCircle size={17} strokeWidth={1.85} aria-hidden="true" />
          ) : (
            <Info size={17} strokeWidth={1.85} aria-hidden="true" />
          )}
          <div className="vco-form__notice-copy">
            <p>{errorDetail}</p>
            <a
              href={`tel:+91${firm.contactPhone.replace(/[^\d]/g, "")}`}
              className="vco-form__notice-tel"
            >
              Call {firm.contactPhone} directly{" "}
              <ArrowRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Submit Action & Care Note */}
      <div className="vco-form__actions">
        <button
          className="vco-submit"
          type="submit"
          disabled={status === "submitting"}
        >
          <span>
            {status === "submitting"
              ? "Sending Enquiry..."
              : status === "error" || status === "not-configured"
                ? "Retry Sending Enquiry"
                : "Send Enquiry"}
          </span>
          <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
        </button>

        <p className="vco-form__care">
          <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Your information will be treated with care.</span>
        </p>
      </div>
    </form>
  );
}
