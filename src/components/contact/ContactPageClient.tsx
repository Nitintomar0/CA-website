"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SplitText } from "gsap/SplitText";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useLayoutEffect, useRef } from "react";
import { ContactHero } from "./ContactHero";
import { EnquiryForm } from "./EnquiryForm";
import { firm, headOffices } from "@/data/site";
import "./ContactPage.css";


// Primary office is explicitly Greater Noida West (Fusion Ufaria Mall).
const PRIMARY_OFFICE =
  headOffices.find((office) =>
    office.label.includes("Greater Noida West")
  ) ?? headOffices[1];

const SECONDARY_OFFICE =
  headOffices.find(
    (office) =>
      office.label.includes("Noida") &&
      !office.label.includes("Greater Noida West")
  ) ?? headOffices[0];

// Existing project commercial architecture asset used purely as neutral illustrative imagery.
const ILLUSTRATIVE_ARCHITECTURE_IMAGE = headOffices[0].image;

const FOLLOW_UP_STEPS = [
  {
    number: "01",
    title: "Share your requirement",
    description:
      "Tell us about the service or business matter you would like to discuss.",
  },
  {
    number: "02",
    title: "Your enquiry is reviewed",
    description:
      "Your information can be directed towards the appropriate area of professional work.",
  },
  {
    number: "03",
    title: "The next conversation begins",
    description:
      "The relevant contact channel can be used to discuss the appropriate next step.",
  },
] as const;

type FirmContactExt = typeof firm & {
  contactEmail?: string;
  email?: string;
};

export function ContactPageClient() {
  const mainRef = useRef<HTMLElement>(null);

  const phoneDigits = firm.contactPhone.replace(/[^\d]/g, "");
  const phoneHref = `tel:+91${phoneDigits}`;

  const firmExt = firm as FirmContactExt;
  const verifiedEmail =
    firmExt.contactEmail?.trim() ||
    firmExt.email?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    null;

  const primaryMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    PRIMARY_OFFICE.address
  )}`;
  const secondaryMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SECONDARY_OFFICE.address
  )}`;

  const scrollToEnquiry = useCallback(() => {
    const studio = document.getElementById("enquiry-studio");
    if (!studio) return;
    studio.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      const nameInput = document.getElementById("vco-name");
      nameInput?.focus({ preventScroll: true });
    }, 520);
  }, []);

  useLayoutEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const hasSplitText = Boolean(SplitText);
    if (hasSplitText) {
      gsap.registerPlugin(ScrollTrigger, SplitText);
    } else {
      gsap.registerPlugin(ScrollTrigger);
    }

    const mm = gsap.matchMedia();
    const createdSplits: SplitText[] = [];

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isDesktop = window.innerWidth >= 900;

        // 1. SplitText headings below the fold
        const splitHeadings = gsap.utils.toArray<HTMLElement>(
          ".vco-split-heading",
          root
        );
        splitHeadings.forEach((heading) => {
          if (hasSplitText) {
            let revealed = false;
            const split = SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              linesClass: "vco-split-line",
              aria: "auto",
              autoSplit: true,
              onSplit(self) {
                if (revealed) return;
                revealed = true;
                gsap.from(self.lines, {
                  yPercent: 104,
                  opacity: 0,
                  duration: 0.72,
                  stagger: 0.08,
                  ease: "power3.out",
                  immediateRender: false,
                  clearProps: "opacity,transform",
                  scrollTrigger: {
                    trigger: heading,
                    start: "top 90%",
                    once: true,
                  },
                });
              },
            });
            createdSplits.push(split);
          } else {
            gsap.from(heading, {
              y: 22,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              immediateRender: false,
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: heading,
                start: "top 90%",
                once: true,
              },
            });
          }
        });

        // 2. Contact-method horizontal / stacked entrance
        const channelCards = gsap.utils.toArray<HTMLElement>(
          ".vco-channel",
          root
        );
        const channelIcons = gsap.utils.toArray<HTMLElement>(
          ".vco-channel__icon",
          root
        );
        if (channelCards.length) {
          gsap.from(channelCards, {
            y: 18,
            opacity: 0,
            duration: 0.56,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".vco-channels__grid",
              start: "top 88%",
              once: true,
            },
          });
        }
        if (channelIcons.length) {
          gsap.from(channelIcons, {
            scale: 0.85,
            duration: 0.62,
            stagger: 0.1,
            ease: "back.out(1.5)",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".vco-channels__grid",
              start: "top 88%",
              once: true,
            },
          });
        }

        // 3. Enquiry form studio entrance (per-group so mobile scroll never fades tall form)
        const studioAside = root.querySelector<HTMLElement>(
          ".vco-studio__aside"
        );
        if (studioAside) {
          gsap.from(studioAside, {
            y: 18,
            opacity: 0,
            duration: 0.62,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: studioAside,
              start: "top 90%",
              once: true,
            },
          });
        }

        const formGroups = gsap.utils.toArray<HTMLElement>(
          ".vco-form__group",
          root
        );
        formGroups.forEach((group) => {
          gsap.from(group, {
            y: 12,
            opacity: 0,
            duration: 0.46,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: group,
              start: "top 95%",
              once: true,
            },
          });
        });

        // 4. Primary Office Spotlight mask & address entrance
        const officeVisual = root.querySelector<HTMLElement>(
          ".vco-office__visual"
        );
        const officeInfo = root.querySelector<HTMLElement>(".vco-office__info");
        const officePin = root.querySelector<HTMLElement>(
          ".vco-office__pin-emblem"
        );

        if (officeVisual) {
          gsap.from(officeVisual, {
            clipPath: isDesktop
              ? "inset(0% 10% 0% 0% round 16px)"
              : "inset(0% 0% 10% 0% round 16px)",
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "clipPath,opacity",
            scrollTrigger: {
              trigger: ".vco-office",
              start: "top 86%",
              once: true,
            },
          });
        }

        if (officeInfo) {
          gsap.from(officeInfo, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".vco-office",
              start: "top 86%",
              once: true,
            },
          });
        }

        if (officePin) {
          gsap.from(officePin, {
            scale: 0.88,
            opacity: 0,
            duration: 0.68,
            delay: 0.16,
            ease: "back.out(1.4)",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".vco-office",
              start: "top 86%",
              once: true,
            },
          });
        }

        // 5. Closing timeline line draw & step reveals
        const timelineTrack = root.querySelector<HTMLElement>(
          ".vco-process__track-fill"
        );
        const processSteps = gsap.utils.toArray<HTMLElement>(
          ".vco-process__step",
          root
        );
        if (processSteps.length) {
          const pTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".vco-process__timeline",
              start: "top 88%",
              once: true,
            },
          });
          if (timelineTrack) {
            pTl.from(timelineTrack, {
              scaleX: isDesktop ? 0 : 1,
              scaleY: isDesktop ? 1 : 0,
              transformOrigin: isDesktop ? "left center" : "top center",
              duration: 0.9,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
            });
          }
          pTl.from(
            processSteps,
            {
              y: isDesktop ? 18 : 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.12,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.08
          );
        }
      });
    }, root);

    return () => {
      createdSplits.forEach((s) => s.revert());
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={mainRef} id="main-content" className="vco-page">
      {/* SECTION 01 — PREMIUM EDITORIAL HERO */}
      <ContactHero onStartEnquiry={scrollToEnquiry} />

      {/* SECTION 02 — CHOOSE HOW TO CONNECT */}
      <section
        id="connect-channels"
        className="vco-channels"
        aria-labelledby="connect-channels-title"
      >
        <div className="container">
          <div className="vco-channels__head">
            <div>
              <p className="vco-eyebrow vco-eyebrow--dark">
                <span className="vco-dash vco-dash--dark" aria-hidden="true" />
                DIRECT ACCESS
              </p>
              <h2
                id="connect-channels-title"
                className="vco-heading vco-heading--dark vco-split-heading"
              >
                Choose your preferred way{" "}
                <em className="vco-em--dark">to connect.</em>
              </h2>
            </div>
            <p className="vco-channels__sub">
              Reach the firm through the channel that works best for your
              requirement.
            </p>
          </div>

          <div className="vco-channels__grid">
            {/* 01 — SPEAK WITH US */}
            <a
              href={phoneHref}
              className="vco-channel"
              aria-label={`Speak with our team by calling +91 ${phoneDigits}`}
            >
              <div className="vco-channel__top">
                <span className="vco-channel__tag">01 · CALL</span>
                <span className="vco-channel__icon" aria-hidden="true">
                  <Phone size={19} strokeWidth={1.7} />
                </span>
              </div>

              <div className="vco-channel__body">
                <h3 className="vco-channel__title">Speak with our team</h3>
                <p className="vco-channel__highlight vco-channel__highlight--tel">
                  {firm.contactPhone}
                </p>
                <p className="vco-channel__meta">
                  Direct telephone consultation line
                </p>
              </div>

              <div className="vco-channel__foot">
                <span>Call +91 {firm.contactPhone}</span>
                <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </div>
            </a>

            {/* 02 — WRITE TO US */}
            {verifiedEmail ? (
              <a
                href={`mailto:${verifiedEmail}?subject=Enquiry%20for%20VRA%20Associates`}
                className="vco-channel"
                aria-label={`Send an enquiry email to ${verifiedEmail}`}
              >
                <div className="vco-channel__top">
                  <span className="vco-channel__tag">02 · EMAIL</span>
                  <span className="vco-channel__icon" aria-hidden="true">
                    <Mail size={19} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="vco-channel__body">
                  <h3 className="vco-channel__title">Send an enquiry</h3>
                  <p className="vco-channel__highlight">{verifiedEmail}</p>
                  <p className="vco-channel__meta">Direct written correspondence</p>
                </div>

                <div className="vco-channel__foot">
                  <span>Write to {verifiedEmail}</span>
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </a>
            ) : (
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="vco-channel vco-channel--button"
                aria-label="Send an enquiry using the Enquiry Studio form (verified email pending setup)"
              >
                <div className="vco-channel__top">
                  <span className="vco-channel__tag">02 · EMAIL</span>
                  <span className="vco-channel__icon" aria-hidden="true">
                    <Mail size={19} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="vco-channel__body">
                  <h3 className="vco-channel__title">Send an enquiry</h3>
                  <p className="vco-channel__highlight vco-channel__highlight--status">
                    Enquiry Studio below
                  </p>
                  <p className="vco-channel__meta">
                    Direct email address pending verification
                  </p>
                </div>

                <div className="vco-channel__foot">
                  <span>Jump to Enquiry Studio</span>
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              </button>
            )}

            {/* 03 — VISIT OUR OFFICE (Primary: Fusion Ufaria Mall) */}
            <a
              href={primaryMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vco-channel vco-channel--primary-office"
              aria-label="Get Google Maps directions to Fusion Ufaria Mall, Greater Noida West primary office"
            >
              <div className="vco-channel__top">
                <span className="vco-channel__tag">03 · VISIT</span>
                <span className="vco-channel__icon" aria-hidden="true">
                  <MapPin size={19} strokeWidth={1.7} />
                </span>
              </div>

              <div className="vco-channel__body">
                <h3 className="vco-channel__title">Meet us at our office</h3>
                <p className="vco-channel__highlight">
                  Fusion Ufaria Mall, Greater Noida West
                </p>
                <p className="vco-channel__meta">
                  11th floor, Office no. 1133, UP 201306
                </p>
              </div>

              <div className="vco-channel__foot">
                <span>Get Directions</span>
                <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 03 — THE ENQUIRY STUDIO */}
      <section
        id="enquiry-studio"
        className="vco-studio"
        aria-labelledby="enquiry-studio-title"
      >
        <div className="container vco-studio__grid">
          <aside className="vco-studio__aside">
            <p className="vco-eyebrow vco-eyebrow--dark">
              <span className="vco-dash vco-dash--dark" aria-hidden="true" />
              LET&apos;S START A CONVERSATION
            </p>

            <h2
              id="enquiry-studio-title"
              className="vco-heading vco-heading--dark vco-split-heading"
            >
              Tell us what you&apos;re{" "}
              <em className="vco-em--dark">working towards.</em>
            </h2>

            <p className="vco-studio__lead">
              Share a little context about your requirement. We&apos;ll use it
              to direct your enquiry to the appropriate team.
            </p>

            <div className="vco-studio__points">
              <div className="vco-studio__point">
                <MessageSquareText
                  size={17}
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <div>
                  <strong>Structured routing</strong>
                  <p>
                    Selecting your service category helps prepare the right
                    practice context ahead of a conversation.
                  </p>
                </div>
              </div>

              <div className="vco-studio__point">
                <ShieldCheck size={17} strokeWidth={1.65} aria-hidden="true" />
                <div>
                  <strong>Confidentiality first</strong>
                  <p>
                    Information shared here is handled solely for initial
                    discussion and client engagement coordination.
                  </p>
                </div>
              </div>
            </div>

            <div className="vco-studio__direct-bar">
              <span>PREFER SPEAKING DIRECTLY?</span>
              <a href={phoneHref}>
                <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{firm.contactPhone}</span>
              </a>
            </div>
          </aside>

          <div className="vco-studio__form-wrap">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* SECTION 04 — PRIMARY OFFICE SPOTLIGHT (FUSION UFARIA MALL) */}
      <section
        id="primary-office"
        className="vco-office"
        aria-labelledby="primary-office-title"
      >
        <svg
          className="vco-office__waves"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 C420,158 950,24 1440,122"
            stroke="rgba(214, 166, 75, 0.24)"
            strokeWidth="1.2"
          />
          <path
            d="M0,74 C450,176 980,52 1440,148"
            stroke="rgba(214, 166, 75, 0.11)"
            strokeWidth="0.95"
          />
        </svg>

        <div className="container">
          <div className="vco-office__spotlight">
            <div className="vco-office__info">
              <p className="vco-eyebrow">
                <span className="vco-dash" aria-hidden="true" />
                OUR PRIMARY OFFICE
              </p>

              <h2
                id="primary-office-title"
                className="vco-heading vco-split-heading"
              >
                A place to meet. A conversation{" "}
                <em className="vco-em">to begin.</em>
              </h2>

              <div className="vco-office__card">
                <div className="vco-office__pin-row">
                  <span className="vco-office__pin-emblem" aria-hidden="true">
                    <MapPin size={22} strokeWidth={1.7} />
                  </span>
                  <span className="vco-office__badge">PRIMARY LOCATION</span>
                </div>

                <h3 className="vco-office__name">{PRIMARY_OFFICE.label}</h3>

                <address className="vco-office__address">
                  {PRIMARY_OFFICE.address}
                </address>

                <div className="vco-office__actions">
                  <a
                    href={primaryMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vco-btn vco-btn--gold"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={phoneHref}
                    className="vco-btn vco-btn--ghost"
                    aria-label={`Call primary office desk on ${firm.contactPhone}`}
                  >
                    <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{firm.contactPhone}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Illustrative Architectural Frame + Geometric Meridian Pin */}
            <div className="vco-office__visual">
              <div className="vco-office__visual-inner">
                <Image
                  src={ILLUSTRATIVE_ARCHITECTURE_IMAGE}
                  alt="Illustrative modern commercial glass building facade representing business architecture"
                  fill
                  sizes="(max-width: 899px) 100vw, 46vw"
                  className="vco-office__photo"
                />
                <div className="vco-office__photo-tint" aria-hidden="true" />

                {/* Architectural Meridian & Pin Graphic Overlay */}
                <svg
                  className="vco-office__meridian-svg"
                  viewBox="0 0 420 420"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="165"
                    stroke="rgba(214, 166, 75, 0.24)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="210"
                    cy="210"
                    r="112"
                    stroke="rgba(232, 191, 117, 0.34)"
                    strokeWidth="1"
                  />
                  <path
                    d="M45,210 L375,210 M210,45 L210,375"
                    stroke="rgba(214, 166, 75, 0.18)"
                    strokeWidth="1"
                  />
                </svg>

                <div className="vco-office__visual-caption">
                  <span>GREATER NOIDA WEST · PRIMARY HUB</span>
                  <strong>Fusion Ufaria Mall · 11th Floor, Office 1133</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary / Additional Office Record */}
          <div className="vco-office__secondary">
            <div className="vco-office__secondary-left">
              <span className="vco-office__secondary-label">
                <Building2 size={15} strokeWidth={1.7} aria-hidden="true" />
                ADDITIONAL OFFICE
              </span>
              <strong>{SECONDARY_OFFICE.label}</strong>
              <p>{SECONDARY_OFFICE.address}</p>
            </div>

            <a
              href={secondaryMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vco-office__secondary-link"
            >
              <span>View Noida location</span>
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>



      {/* SECTION 05 — WHAT HAPPENS AFTER YOU REACH OUT */}
      <section
        id="what-happens-next"
        className="vco-process"
        aria-labelledby="contact-process-title"
      >
        <div className="container">
          <div className="vco-process__head">
            <p className="vco-eyebrow vco-eyebrow--dark">
              <span className="vco-dash vco-dash--dark" aria-hidden="true" />
              A CONSIDERED PROCESS
            </p>
            <h2
              id="contact-process-title"
              className="vco-heading vco-heading--dark vco-split-heading"
            >
              What happens after{" "}
              <em className="vco-em--dark">you reach out?</em>
            </h2>
          </div>

          <div className="vco-process__timeline">
            <div className="vco-process__track" aria-hidden="true">
              <span className="vco-process__track-fill" />
            </div>

            <div className="vco-process__grid">
              {FOLLOW_UP_STEPS.map((step) => (
                <article key={step.number} className="vco-process__step">
                  <div className="vco-process__node" aria-hidden="true">
                    <Compass size={16} strokeWidth={1.7} />
                  </div>
                  <div className="vco-process__step-body">
                    <span className="vco-process__num">STEP {step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
