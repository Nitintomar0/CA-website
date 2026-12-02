"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FormEvent, useCallback, useLayoutEffect, useRef, useState } from "react";
import { firm, services } from "@/data/site";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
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
};

const OFFICE_BG_IMAGE =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1500&q=86";

async function submitEnquiry(
  payload: FormValues
): Promise<{ status: "success" | "not-configured" | "error"; detail?: string }> {
  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT?.trim();
  if (!endpoint) {
    return { status: "not-configured" };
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
        detail: "Unable to complete delivery right now. Please try again or call us directly.",
      };
    }

    return { status: "success" };
  } catch {
    return {
      status: "error",
      detail: "A network error occurred while sending your enquiry. Your details are preserved below.",
    };
  }
}

export function HomeContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorDetail, setErrorDetail] = useState<string>("");

  /* ── GSAP Controlled Entrance + Subtle Desktop Parallax ── */
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const isDesktop = window.innerWidth >= 900;

      const shell = section.querySelector<HTMLElement>(".hc__shell");
      const eyebrow = section.querySelector<HTMLElement>(".hc__eyebrow");
      const titleLines = gsap.utils.toArray<HTMLElement>(
        ".hc__title-line",
        section
      );
      const sub = section.querySelector<HTMLElement>(".hc__sub");
      const rows = gsap.utils.toArray<HTMLElement>(".hc-row", section);
      const formCard = formCardRef.current;
      const waves = gsap.utils.toArray<HTMLElement>(".hc__waves-svg", section);
      const bgImg = section.querySelector<HTMLElement>(".hc__bg-photo");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 92%",
          once: true,
        },
      });

      if (shell && isDesktop) {
        tl.from(shell, {
          clipPath: "inset(2% 0% 2% 0% round 22px)",
          duration: 0.65,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "clipPath",
        });
      }

      if (eyebrow) {
        tl.from(
          eyebrow,
          {
            y: 12,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          isDesktop ? "-=0.45" : 0
        );
      }

      if (titleLines.length) {
        tl.from(
          titleLines,
          {
            y: 18,
            opacity: 0,
            duration: 0.48,
            stagger: 0.06,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.28"
        );
      }

      if (sub) {
        tl.from(
          sub,
          {
            y: 12,
            opacity: 0,
            duration: 0.42,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.3"
        );
      }

      if (rows.length) {
        tl.from(
          rows,
          {
            x: isDesktop ? -14 : 0,
            y: isDesktop ? 0 : 10,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.28"
        );
      }

      if (formCard) {
        tl.from(
          formCard,
          {
            y: isDesktop ? 22 : 16,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.42"
        );
      }

      if (isDesktop && bgImg) {
        gsap.fromTo(
          bgImg,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.02,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      if (isDesktop && waves.length) {
        gsap.to(waves, {
          x: -10,
          duration: 9,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    return () => {
      media.revert();
    };
  }, []);

  const focusEnquiryForm = useCallback(() => {
    const target = nameInputRef.current;
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => target.focus(), 220);
  }, []);

  const validate = useCallback((): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const phoneDigits = values.phone.replace(/\D/g, "");
    if (
      values.phone.trim() &&
      (phoneDigits.length < 7 || phoneDigits.length > 15)
    ) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!values.message.trim()) {
      nextErrors.message = "Please add a brief note about your requirements.";
    }
    return nextErrors;
  }, [values]);

  const updateValue = useCallback(
    (field: keyof FormValues, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
      if (status === "not-configured" || status === "error") {
        setStatus("idle");
        setErrorDetail("");
      }
    },
    [status]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    setErrorDetail("");
    const result = await submitEnquiry(values);
    setStatus(result.status);
    if (result.detail) setErrorDetail(result.detail);
  };

  const phoneHref = `tel:${firm.contactPhone.replace(/[^\d+]/g, "")}`;

  return (
    <section
      className="hc"
      id="contact"
      ref={sectionRef}
      aria-labelledby="hc-title"
    >
      <div className="container hc__outer">
        <div className="hc__shell">
          {/* Background Office Visual + Curved Dark Navy Transition + Subtle Gold Waves */}
          <div className="hc__backdrop" aria-hidden="true">
            <div className="hc__bg-media">
              <Image
                src={OFFICE_BG_IMAGE}
                alt=""
                fill
                sizes="(max-width: 899px) 100vw, 1320px"
                className="hc__bg-photo"
              />
              <div className="hc__bg-tint" />
            </div>

            {/* Curved diagonal dark navy canopy & glowing gold contour sweeping into lower photo */}
            <svg
              className="hc__canopy-desktop"
              viewBox="0 0 1320 720"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id="hcCanopyNavy"
                  x1="0%"
                  y1="0%"
                  x2="90%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#071629" />
                  <stop offset="65%" stopColor="#0A1D34" />
                  <stop offset="100%" stopColor="#07172A" />
                </linearGradient>
                <linearGradient
                  id="hcGoldArc"
                  x1="0%"
                  y1="100%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="rgba(214, 166, 75, 0.25)" />
                  <stop offset="48%" stopColor="#E0B760" />
                  <stop offset="82%" stopColor="#F4D285" />
                  <stop offset="100%" stopColor="rgba(214, 166, 75, 0.2)" />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L1320,0 L1320,400 C1020,400 710,435 450,515 C240,580 100,655 0,720 Z"
                fill="url(#hcCanopyNavy)"
              />
              <path
                d="M0,720 C100,655 240,580 450,515 C710,435 1020,400 1320,400"
                fill="none"
                stroke="url(#hcGoldArc)"
                strokeWidth="2"
              />
            </svg>

            {/* Subtle watermark numeral "01" & flowing golden waves */}
            <span className="hc__watermark">01</span>

            <svg
              className="hc__waves-svg hc__waves-svg--top"
              viewBox="0 0 560 180"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,18 C170,104 360,154 560,64"
                stroke="rgba(214, 166, 75, 0.28)"
                strokeWidth="1.2"
              />
              <path
                d="M45,0 C215,96 390,166 560,92"
                stroke="rgba(214, 166, 75, 0.18)"
                strokeWidth="1"
              />
              <path
                d="M100,0 C260,86 420,178 560,118"
                stroke="rgba(214, 166, 75, 0.11)"
                strokeWidth="1"
              />
            </svg>

            <svg
              className="hc__waves-svg hc__waves-svg--bottom"
              viewBox="0 0 700 130"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,112 C210,72 450,24 700,82"
                stroke="rgba(214, 166, 75, 0.36)"
                strokeWidth="1.3"
              />
              <path
                d="M40,126 C240,86 470,40 700,98"
                stroke="rgba(214, 166, 75, 0.2)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Main Grid: Left Info + Right Warm Cream Form Card */}
          <div className="hc__grid">
            {/* Left Editorial Content + Three Direct Contact Rows */}
            <div className="hc__left">
              <p className="hc__eyebrow">
                <span className="hc__eyebrow-line" aria-hidden="true" />
                CONTACT VRA ASSOCIATES
              </p>

              <h2 className="hc__heading" id="hc-title">
                <span className="hc__title-line">Your next business</span>
                <span className="hc__title-line">decision deserves a</span>
                <span className="hc__title-line">
                  <em className="hc__heading-em">clear conversation.</em>
                </span>
              </h2>

              <p className="hc__sub">
                Tell us what you&apos;re working towards. Our team is here to
                understand your requirements and help you take the next step.
              </p>

              <div className="hc__rows">
                <a
                  href={phoneHref}
                  className="hc-row"
                  aria-label={`Call VRA Associates on ${firm.contactPhone}`}
                >
                  <span className="hc-row__icon" aria-hidden="true">
                    <Phone size={19} strokeWidth={1.65} />
                  </span>
                  <span className="hc-row__text">
                    <small>CALL</small>
                    <strong>Speak with our team</strong>
                  </span>
                  <span className="hc-row__arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={1.7} />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={focusEnquiryForm}
                  className="hc-row"
                >
                  <span className="hc-row__icon" aria-hidden="true">
                    <Mail size={19} strokeWidth={1.65} />
                  </span>
                  <span className="hc-row__text">
                    <small>EMAIL</small>
                    <strong>Send an enquiry</strong>
                  </span>
                  <span className="hc-row__arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={1.7} />
                  </span>
                </button>

                <Link href="/contact" className="hc-row">
                  <span className="hc-row__icon" aria-hidden="true">
                    <MapPin size={19} strokeWidth={1.65} />
                  </span>
                  <span className="hc-row__text">
                    <small>OFFICES</small>
                    <strong>Visit our offices</strong>
                  </span>
                  <span className="hc-row__arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={1.7} />
                  </span>
                </Link>
              </div>
            </div>

            {/* Mobile Curved Office Visual Transition Strip (matches phone reference) */}
            <div className="hc__mobile-visual" aria-hidden="true">
              <Image
                src={OFFICE_BG_IMAGE}
                alt=""
                fill
                sizes="100vw"
                className="hc__mobile-photo"
              />
              <div className="hc__bg-tint" />
              <svg
                className="hc__mobile-arc"
                viewBox="0 0 400 64"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,56 Q175,4 400,26 L400,0 L0,0 Z"
                  fill="#08182C"
                />
                <path
                  d="M0,56 Q175,4 400,26"
                  fill="none"
                  stroke="#E0B760"
                  strokeWidth="1.8"
                />
              </svg>
            </div>

            {/* Right Column: Elevated Warm Cream Contact Form */}
            <div className="hc__right">
              <div className="hc-form-card" id="contact-form" ref={formCardRef}>
                <div className="hc-form-card__head">
                  <p className="hc-form-card__eyebrow">
                    <span className="hc-form-card__dash" aria-hidden="true" />
                    LET&apos;S START A CONVERSATION
                  </p>
                  <h3 className="hc-form-card__title">How can we help?</h3>
                </div>

                {status === "success" ? (
                  <div
                    className="hc-form__success"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="hc-form__success-badge" aria-hidden="true">
                      <CheckCircle2 size={28} strokeWidth={1.8} />
                    </span>
                    <h4>Enquiry received</h4>
                    <p>
                      Thank you, {values.name}. Your message has been sent and a
                      member of the VRA Associates team will respond shortly.
                    </p>
                    <button
                      type="button"
                      className="hc-form__reset"
                      onClick={() => {
                        setValues(initialValues);
                        setErrors({});
                        setStatus("idle");
                      }}
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    className="hc-form"
                    noValidate
                    onSubmit={handleSubmit}
                  >
                    <div className="hc-form__row">
                      <div className="hc-field">
                        <label htmlFor="hc-name">Your name</label>
                        <input
                          ref={nameInputRef}
                          id="hc-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your name"
                          required
                          value={values.name}
                          onChange={(e) => updateValue("name", e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "hc-name-error" : undefined
                          }
                        />
                        {errors.name && (
                          <p id="hc-name-error" className="hc-field__err">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="hc-field">
                        <label htmlFor="hc-email">Email address</label>
                        <input
                          id="hc-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="Enter your email"
                          required
                          value={values.email}
                          onChange={(e) => updateValue("email", e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "hc-email-error" : undefined
                          }
                        />
                        {errors.email && (
                          <p id="hc-email-error" className="hc-field__err">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="hc-form__row">
                      <div className="hc-field">
                        <label htmlFor="hc-phone">Phone number</label>
                        <input
                          id="hc-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="Enter your phone number"
                          value={values.phone}
                          onChange={(e) => updateValue("phone", e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "hc-phone-error" : undefined
                          }
                        />
                        {errors.phone && (
                          <p id="hc-phone-error" className="hc-field__err">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="hc-field">
                        <label htmlFor="hc-subject">
                          What would you like help with?
                        </label>
                        <div className="hc-select-wrap">
                          <select
                            id="hc-subject"
                            name="subject"
                            value={values.subject}
                            onChange={(e) =>
                              updateValue("subject", e.target.value)
                            }
                          >
                            <option value="">Select a service</option>
                            {services.map((service) => (
                              <option value={service.title} key={service.slug}>
                                {service.title}
                              </option>
                            ))}
                            <option value="General enquiry">
                              General enquiry
                            </option>
                          </select>
                          <span className="hc-select-caret" aria-hidden="true">
                            <ChevronDown size={15} strokeWidth={1.85} />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="hc-field">
                      <label htmlFor="hc-message">
                        Tell us a little about your requirements
                      </label>
                      <textarea
                        id="hc-message"
                        name="message"
                        rows={4}
                        placeholder="Share your requirements, goals or queries..."
                        required
                        value={values.message}
                        onChange={(e) => updateValue("message", e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "hc-message-error" : undefined
                        }
                      />
                      {errors.message && (
                        <p id="hc-message-error" className="hc-field__err">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {(status === "not-configured" || status === "error") && (
                      <div
                        className="hc-form__alert"
                        role="alert"
                        aria-live="polite"
                      >
                        <AlertCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                        <span>
                          {errorDetail ||
                            `Secure form delivery is not connected yet — your enquiry was not sent. Your details remain intact, and you can reach our team directly at ${firm.contactPhone}.`}
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="hc-form__submit"
                      disabled={status === "submitting"}
                    >
                      <span>
                        {status === "submitting"
                          ? "Sending Enquiry..."
                          : status === "error" || status === "not-configured"
                            ? "Retry Sending Enquiry"
                            : "Send Enquiry"}
                      </span>
                      <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
                    </button>

                    <p className="hc-form__shield">
                      <ShieldCheck size={16} strokeWidth={1.7} aria-hidden="true" />
                      <span>Your information will be treated with care.</span>
                    </p>
                  </form>
                )}
              </div>

              <p className="hc__signature-note" aria-hidden="true">
                <span className="hc__signature-dash" />
                A MORE CONSIDERED WAY FORWARD
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
