"use client";

import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  FileText,
  Info,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const DISCIPLINE_OPTIONS = [
  "Accounting & Bookkeeping",
  "Direct Tax Advisory",
  "GST & Indirect Tax",
  "Audit & Assurance",
  "Risk & Business Advisory",
  "Corporate & Secretarial Compliance",
  "Other",
] as const;

export type ApplicationValues = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  area: string;
  qualification: string;
  experience: string;
  linkedin: string;
  introduction: string;
  consent: boolean;
};

type ApplicationErrors = Partial<
  Record<keyof ApplicationValues | "resume", string>
>;

type SubmissionStatus =
  | "idle"
  | "submitting"
  | "success"
  | "not-enabled"
  | "error";

const initialValues: ApplicationValues = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  area: "",
  qualification: "",
  experience: "",
  linkedin: "",
  introduction: "",
  consent: false,
};

function fileError(file: File): string {
  const lower = file.name.toLowerCase();
  const validExt =
    lower.endsWith(".pdf") ||
    lower.endsWith(".doc") ||
    lower.endsWith(".docx");
  if (!ACCEPTED_TYPES.includes(file.type) && !validExt) {
    return "Please choose a PDF, DOC, or DOCX file.";
  }
  if (file.size > MAX_FILE_SIZE) {
    return "Please choose a file smaller than 5 MB.";
  }
  return "";
}

function validate(
  values: ApplicationValues,
  resume: File | null
): ApplicationErrors {
  const errors: ApplicationErrors = {};
  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (
    !values.phone.trim() ||
    !/^\+?[0-9()\s-]{7,20}$/.test(values.phone.trim()) ||
    phoneDigits.length < 7
  ) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.city.trim()) {
    errors.city = "Please enter your current city.";
  }
  if (!values.area) {
    errors.area = "Please select a position or area of interest.";
  }
  if (!values.qualification.trim()) {
    errors.qualification = "Please enter your qualification.";
  }
  if (!values.experience) {
    errors.experience = "Please select your work experience.";
  }
  if (values.linkedin.trim()) {
    try {
      const profile = new URL(values.linkedin.trim());
      if (!/(^|\.)linkedin\.com$/i.test(profile.hostname)) {
        errors.linkedin = "Please enter a valid LinkedIn profile URL.";
      }
    } catch {
      errors.linkedin = "Please enter a valid LinkedIn profile URL.";
    }
  }
  if (!resume) {
    errors.resume = "Please attach your resume or CV.";
  }
  if (!values.introduction.trim()) {
    errors.introduction = "Please add a brief introduction.";
  }
  if (!values.consent) {
    errors.consent = "Please confirm your consent before continuing.";
  }
  return errors;
}

type CareerApplicationFormProps = {
  selectedArea: string;
  selectionVersion: number;
  onAreaSelect: (nextArea: string) => void;
};

export function CareerApplicationForm({
  selectedArea,
  selectionVersion,
  onAreaSelect,
}: CareerApplicationFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<ApplicationValues>(initialValues);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [resume, setResume] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorDetail, setErrorDetail] = useState("");
  const [hasValidatedError, setHasValidatedError] = useState(false);

  // Sync area of interest cleanly only when user picks a discipline tile.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (selectionVersion === 0 || !selectedArea) return;
    setValues((current) => ({ ...current, area: selectedArea }));
    setErrors((current) => ({ ...current, area: undefined }));
    setStatus((currentStatus) =>
      currentStatus === "success" ? "idle" : currentStatus
    );
  }, [selectedArea, selectionVersion]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const updateValue = <Key extends keyof ApplicationValues>(
    key: Key,
    value: ApplicationValues[Key]
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (key === "area" && typeof value === "string") {
      onAreaSelect(value);
    }
    if (status === "not-enabled" || status === "error") {
      setStatus("idle");
      setErrorDetail("");
    }
  };

  const chooseFile = (file: File | undefined) => {
    if (!file) return;
    const nextError = fileError(file);
    if (nextError) {
      setResume(null);
      setErrors((current) => ({ ...current, resume: nextError }));
      return;
    }
    setResume(file);
    setErrors((current) => ({ ...current, resume: undefined }));
    if (status === "not-enabled" || status === "error") {
      setStatus("idle");
      setErrorDetail("");
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    chooseFile(event.target.files?.[0]);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    chooseFile(event.dataTransfer.files?.[0]);
  };

  const removeResume = () => {
    setResume(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setErrors((current) => ({ ...current, resume: undefined }));
    if (status === "not-enabled" || status === "error") {
      setStatus("idle");
      setErrorDetail("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values, resume);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setHasValidatedError(true);
      setTimeout(() => setHasValidatedError(false), 600);
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CAREERS_ENDPOINT?.trim();
    if (!endpoint) {
      // Honest disclosure: no live backend endpoint is configured in this project yet.
      setStatus("not-enabled");
      setErrorDetail(
        "Your details and CV have been validated, but online application delivery is not connected to a backend workflow yet (`NEXT_PUBLIC_CAREERS_ENDPOINT`). No data was transmitted or stored — your entries remain intact below."
      );
      return;
    }

    try {
      setStatus("submitting");
      setErrorDetail("");

      const payload = new FormData();
      payload.append("fullName", values.fullName.trim());
      payload.append("email", values.email.trim());
      payload.append("phone", values.phone.trim());
      payload.append("city", values.city.trim());
      payload.append("area", values.area);
      payload.append("qualification", values.qualification.trim());
      payload.append("experience", values.experience);
      if (values.linkedin.trim()) {
        payload.append("linkedin", values.linkedin.trim());
      }
      if (resume) {
        payload.append("resume", resume);
      }
      payload.append("introduction", values.introduction.trim());
      payload.append("consent", String(values.consent));

      const response = await fetch(endpoint, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        setStatus("error");
        setErrorDetail(
          "We could not complete your submission right now. Your entered details remain preserved — please try again shortly or reach out via our Contact page."
        );
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorDetail(
        "A network error prevented delivery. Your entered details remain preserved below — please retry when ready."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        className="vcr-form vcr-form--success"
        role="status"
        aria-live="polite"
      >
        <div className="vcr-success-check" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <circle
              className="vcr-success-check__ring"
              cx="32"
              cy="32"
              r="28"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              className="vcr-success-check__mark"
              d="M20 33L28 41L45 24"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="vcr-eyebrow vcr-eyebrow--dark">APPLICATION RECEIVED</p>
        <h3 className="vcr-success-title">
          Thank you, {values.fullName.trim()}.
        </h3>
        <p className="vcr-success-copy">
          Your expression of interest regarding{" "}
          <strong>{values.area || "VRA Associates"}</strong> has been submitted
          and will be reviewed by our team.
        </p>

        <button
          type="button"
          className="vcr-btn vcr-btn--outline-dark"
          onClick={() => {
            setValues(initialValues);
            setResume(null);
            setErrors({});
            setStatus("idle");
            setErrorDetail("");
            if (fileInputRef.current) fileInputRef.current.value = "";
          }}
        >
          Prepare another submission
        </button>
      </div>
    );
  }

  return (
    <form
      className={`vcr-form ${hasValidatedError ? "has-validation-note" : ""}`}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="vcr-form__head">
        <span className="vcr-form__tag">CONFIDENTIAL APPLICATION FORM</span>
        <h3>Share your background</h3>
        <p>
          Complete your profile and attach your CV to prepare an expression of
          interest for VRA Associates.
        </p>
      </div>

      {/* Group 01 — Personal Information */}
      <fieldset className="vcr-form__group">
        <legend className="vcr-form__legend">
          <span className="vcr-form__legend-num">01</span>
          Personal Information
        </legend>

        <div className="vcr-form__grid">
          <Field
            id="career-name"
            label="Full Name"
            required
            error={errors.fullName}
          >
            <input
              ref={nameInputRef}
              id="career-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              value={values.fullName}
              onChange={(event) => updateValue("fullName", event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "career-name-error" : undefined
              }
            />
          </Field>

          <Field
            id="career-email"
            label="Email Address"
            required
            error={errors.email}
          >
            <input
              id="career-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(event) => updateValue("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "career-email-error" : undefined}
            />
          </Field>

          <Field
            id="career-phone"
            label="Phone Number"
            required
            error={errors.phone}
          >
            <input
              id="career-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              value={values.phone}
              onChange={(event) => updateValue("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "career-phone-error" : undefined}
            />
          </Field>

          <Field
            id="career-city"
            label="Current City"
            required
            error={errors.city}
          >
            <input
              id="career-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              placeholder="City of residence"
              value={values.city}
              onChange={(event) => updateValue("city", event.target.value)}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? "career-city-error" : undefined}
            />
          </Field>
        </div>
      </fieldset>

      {/* Group 02 — Professional Information */}
      <fieldset className="vcr-form__group">
        <legend className="vcr-form__legend">
          <span className="vcr-form__legend-num">02</span>
          Professional Information
        </legend>

        <div className="vcr-form__grid">
          <Field
            id="career-area"
            label="Position / Area of Interest"
            required
            error={errors.area}
          >
            <div className="vcr-select-wrap">
              <select
                id="career-area"
                name="area"
                value={values.area}
                onChange={(event) => updateValue("area", event.target.value)}
                aria-invalid={Boolean(errors.area)}
                aria-describedby={errors.area ? "career-area-error" : undefined}
              >
                <option value="">Select a discipline</option>
                {DISCIPLINE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span className="vcr-select-caret" aria-hidden="true">
                <ChevronDown size={15} strokeWidth={1.85} />
              </span>
            </div>
          </Field>

          <Field
            id="career-qualification"
            label="Qualification"
            required
            error={errors.qualification}
          >
            <input
              id="career-qualification"
              name="qualification"
              type="text"
              placeholder="e.g., CA, CA Finalist, B.Com (Hons.)"
              value={values.qualification}
              onChange={(event) =>
                updateValue("qualification", event.target.value)
              }
              aria-invalid={Boolean(errors.qualification)}
              aria-describedby={
                errors.qualification ? "career-qualification-error" : undefined
              }
            />
          </Field>

          <Field
            id="career-experience"
            label="Work Experience"
            required
            error={errors.experience}
          >
            <div className="vcr-select-wrap">
              <select
                id="career-experience"
                name="experience"
                value={values.experience}
                onChange={(event) =>
                  updateValue("experience", event.target.value)
                }
                aria-invalid={Boolean(errors.experience)}
                aria-describedby={
                  errors.experience ? "career-experience-error" : undefined
                }
              >
                <option value="">Select experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0–2 Years">0–2 Years</option>
                <option value="2–5 Years">2–5 Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>
              <span className="vcr-select-caret" aria-hidden="true">
                <ChevronDown size={15} strokeWidth={1.85} />
              </span>
            </div>
          </Field>

          <Field
            id="career-linkedin"
            label="LinkedIn Profile"
            error={errors.linkedin}
          >
            <input
              id="career-linkedin"
              name="linkedin"
              type="url"
              inputMode="url"
              placeholder="https://www.linkedin.com/in/your-name"
              value={values.linkedin}
              onChange={(event) => updateValue("linkedin", event.target.value)}
              aria-invalid={Boolean(errors.linkedin)}
              aria-describedby={
                errors.linkedin ? "career-linkedin-error" : undefined
              }
            />
          </Field>
        </div>
      </fieldset>

      {/* Group 03 — Resume / CV & Introduction */}
      <fieldset className="vcr-form__group">
        <legend className="vcr-form__legend">
          <span className="vcr-form__legend-num">03</span>
          Credentials &amp; Statement
        </legend>

        <div className="vcr-field vcr-field--full">
          <label className="vcr-field__label" htmlFor="career-resume">
            <span>Resume / CV</span>
            <em className="vcr-badge-req">Required</em>
          </label>

          <div
            className={`vcr-upload ${isDragging ? "is-dragging" : ""} ${
              errors.resume ? "has-error" : ""
            } ${resume ? "has-file" : ""}`}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              id="career-resume"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              aria-invalid={Boolean(errors.resume)}
              aria-describedby={
                errors.resume ? "career-resume-error" : undefined
              }
            />

            {resume ? (
              <div className="vcr-upload__file">
                <span className="vcr-upload__icon" aria-hidden="true">
                  <FileText size={20} strokeWidth={1.7} />
                </span>
                <div className="vcr-upload__meta">
                  <strong>{resume.name}</strong>
                  <span>
                    {(resume.size / 1024 / 1024).toFixed(2)} MB · Ready for
                    submission
                  </span>
                </div>
                <button
                  type="button"
                  onClick={removeResume}
                  className="vcr-upload__remove"
                  aria-label="Remove selected resume"
                >
                  <X size={16} strokeWidth={1.85} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="vcr-upload__prompt">
                <span className="vcr-upload__icon" aria-hidden="true">
                  <Upload size={20} strokeWidth={1.7} />
                </span>
                <div className="vcr-upload__text">
                  <strong>
                    Drag your resume here, or{" "}
                    <button
                      type="button"
                      className="vcr-upload__browse"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      browse your device
                    </button>
                  </strong>
                  <span>PDF, DOC or DOCX · maximum 5 MB</span>
                </div>
              </div>
            )}
          </div>

          {errors.resume && (
            <p id="career-resume-error" className="vcr-field__err" role="alert">
              {errors.resume}
            </p>
          )}
        </div>

        <div className="vcr-field vcr-field--full">
          <label className="vcr-field__label" htmlFor="career-introduction">
            <span>Tell us about yourself</span>
            <em className="vcr-badge-req">Required</em>
          </label>
          <textarea
            id="career-introduction"
            name="introduction"
            rows={5}
            placeholder="Share your academic background, articleship or work experience, and the areas of practice that interest you..."
            value={values.introduction}
            onChange={(event) =>
              updateValue("introduction", event.target.value)
            }
            aria-invalid={Boolean(errors.introduction)}
            aria-describedby={
              errors.introduction ? "career-introduction-error" : undefined
            }
          />
          {errors.introduction && (
            <p
              id="career-introduction-error"
              className="vcr-field__err"
              role="alert"
            >
              {errors.introduction}
            </p>
          )}
        </div>
      </fieldset>

      {/* Consent & Submission */}
      <div className="vcr-form__footer">
        <label
          className={`vcr-consent ${errors.consent ? "has-error" : ""}`}
          htmlFor="career-consent"
        >
          <input
            id="career-consent"
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(event) => updateValue("consent", event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "career-consent-error" : undefined
            }
          />
          <span>
            I consent to the handling of the information in this form for
            recruitment-related enquiries, subject to the firm&apos;s applicable
            privacy practices.
          </span>
        </label>
        {errors.consent && (
          <p id="career-consent-error" className="vcr-field__err" role="alert">
            {errors.consent}
          </p>
        )}

        {(status === "not-enabled" || status === "error") && (
          <div
            className={`vcr-form__notice ${
              status === "error" ? "vcr-form__notice--error" : ""
            }`}
            role="alert"
            aria-live="polite"
          >
            {status === "error" ? (
              <AlertCircle size={17} strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Info size={17} strokeWidth={1.85} aria-hidden="true" />
            )}
            <div className="vcr-form__notice-copy">
              <p>{errorDetail}</p>
              <Link href="/contact" className="vcr-form__notice-link">
                Contact VRA Associates directly{" "}
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        <div className="vcr-form__actions">
          <button
            className="vcr-submit"
            type="submit"
            disabled={status === "submitting"}
          >
            <span>
              {status === "submitting"
                ? "Submitting Expression of Interest..."
                : status === "error" || status === "not-enabled"
                  ? "Retry Submission Check"
                  : "Prepare Application"}
            </span>
            <ArrowRight size={17} strokeWidth={1.85} aria-hidden="true" />
          </button>

          <p className="vcr-form__disclosure" aria-live="polite">
            <ShieldCheck size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>
              This form validates locally and does not transmit or store your
              data until an approved backend endpoint is connected.
            </span>
          </p>
        </div>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required = false,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="vcr-field">
      <label className="vcr-field__label" htmlFor={id}>
        <span>{label}</span>
        {required ? (
          <em className="vcr-badge-req">Required</em>
        ) : (
          <em className="vcr-badge-opt">Optional</em>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="vcr-field__err" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
