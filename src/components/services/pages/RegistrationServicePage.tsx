"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight, CheckCircle2, FileCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import type { Service } from "@/data/site";
import "./RegistrationServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

const ENTITY_META = [
  {
    focus: "Separate legal entity",
    ownership: "Defined shareholding",
    governance: "Formal board framework",
  },
  {
    focus: "Partnership-led form",
    ownership: "Partner capital structure",
    governance: "Operational flexibility",
  },
  {
    focus: "Eligible sole founder",
    ownership: "Single member structure",
    governance: "Corporate legal form",
  },
  {
    focus: "Broader shareholding",
    ownership: "Public capital framework",
    governance: "Distinct governance rules",
  },
  {
    focus: "Not-for-profit objects",
    ownership: "Charitable / social mandate",
    governance: "Subject to regulatory approvals",
  },
];

export function RegistrationServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedEntity, setSelectedEntity] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const currentModule = page.modules[selectedEntity] || page.modules[0];
  const currentMeta = ENTITY_META[selectedEntity] || ENTITY_META[0];
  const currentProcess = page.process[activeStep] || page.process[0];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      const heroTitle = root.querySelector<HTMLElement>(".sp-reg-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (heroTitle) {
        heroSplit = SplitText.create(heroTitle, { type: "words" });
        heroTl.fromTo(
          heroSplit.words,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.045,
            clearProps: "transform,opacity",
            onComplete: () => heroSplit?.revert(),
          },
          0.08
        );
      }

      heroTl.fromTo(
        ".sp-reg-hero__meta, .sp-reg-hero__lead, .sp-reg-hero__actions",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          clearProps: "transform,opacity",
        },
        0.16
      );

      heroTl.fromTo(
        ".sp-reg-hero__arch",
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 0.95,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0.14
      );

      heroTl.fromTo(
        ".sp-reg-hero__stamp",
        { scale: 0.78, rotation: -22, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "opacity",
        },
        0.38
      );

      // Slow continuous seal turn
      gsap.to(".sp-reg-hero__stamp-ring", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 28,
        repeat: -1,
        ease: "none",
      });

      // Timeline path draw + milestones reveal
      const trackLine = root.querySelector<SVGLineElement>(".sp-reg-track__active-line");
      const stepNodes = gsap.utils.toArray<HTMLElement>(".sp-reg-step", root);
      if (stepNodes.length) {
        const trackTl = gsap.timeline({ paused: true });
        if (trackLine) {
          const len = trackLine.getTotalLength();
          gsap.set(trackLine, { strokeDasharray: len, strokeDashoffset: len });
          trackTl.to(
            trackLine,
            { strokeDashoffset: 0, duration: 1.0, ease: "power2.out" },
            0
          );
        }
        trackTl.fromTo(
          stepNodes,
          { y: 20, opacity: 0.22 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.1
        );
        ScrollTrigger.create({
          trigger: ".sp-reg-track",
          start: "top 90%",
          once: true,
          onEnter: () => trackTl.play(0),
        });
      }

      // Paper stack checklists
      const docCards = gsap.utils.toArray<HTMLElement>(".sp-reg-doc-card", root);
      if (docCards.length) {
        const docsTl = gsap.timeline({ paused: true });
        docsTl.fromTo(
          docCards,
          { y: 18, opacity: 0.22 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-reg-docs__list",
          start: "top 90%",
          once: true,
          onEnter: () => docsTl.play(0),
        });
      }

      const refreshTimer = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(refreshTimer);
    }, root);

    return () => {
      heroSplit?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="sp-reg">
      {/* SECTION 01: HERO — CORPORATE FORMATION */}
      <section className="sp-reg-hero" aria-labelledby="reg-hero-title">
        <div className="sp-reg__wrap sp-reg-hero__grid">
          <div>
            <div className="sp-reg-hero__meta">
              <span className="sp-reg-hero__badge">
                {service.number} · {page.eyebrow}
              </span>
            </div>

            <h1 id="reg-hero-title" className="sp-reg-hero__title">
              Build Your Business
              <em>on the Right Foundation.</em>
            </h1>

            <p className="sp-reg-hero__lead">{page.lead}</p>

            <div className="sp-reg-hero__actions">
              <Link className="sp-reg-hero__btn-gold" href="/contact">
                Discuss Entity Setup
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-reg-hero__btn-link" href="#registration-journey">
                Explore the registration journey
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <div className="sp-reg-hero__media">
            <div className="sp-reg-hero__arch">
              <Image
                src={page.heroImage}
                alt={page.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </div>

            <div className="sp-reg-hero__stamp" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <g className="sp-reg-hero__stamp-ring">
                  <defs>
                    <path
                      id="reg-seal-path"
                      d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="rgba(197,166,106,0.45)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <text
                    fill="#DFBE7B"
                    fontSize="7.5"
                    fontWeight="700"
                    letterSpacing="2.4"
                  >
                    <textPath href="#reg-seal-path">
                      COMPANY FORMATION · GOVERNANCE · STRUCTURE ·
                    </textPath>
                  </text>
                </g>
                <text
                  x="60"
                  y="64"
                  textAnchor="middle"
                  fill="#F5F1E8"
                  fontSize="14"
                  fontFamily="serif"
                >
                  02
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE REGISTRATION JOURNEY (HORIZONTAL TIMELINE) */}
      <section
        id="registration-journey"
        className="sp-reg-journey"
        aria-labelledby="reg-journey-title"
      >
        <div className="sp-reg__wrap">
          <div className="sp-reg-journey__head">
            <div>
              <p className="sp-reg__kicker">The Registration Journey</p>
              <h2 id="reg-journey-title">
                Five structured stages from choice of entity to readiness.
              </h2>
            </div>
            <p className="sp-reg-journey__overview">{page.overview}</p>
          </div>

          <div className="sp-reg-track">
            <svg
              className="sp-reg-track__svg"
              viewBox="0 0 1000 2"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="1"
                x2="1000"
                y2="1"
                stroke="rgba(16, 29, 50, 0.16)"
                strokeWidth="2"
              />
              <line
                className="sp-reg-track__active-line"
                x1="0"
                y1="1"
                x2="1000"
                y2="1"
                stroke="#C5A66A"
                strokeWidth="2"
              />
            </svg>

            <div className="sp-reg-track__steps">
              {page.process.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.title}
                    type="button"
                    className={`sp-reg-step ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                  >
                    <span className="sp-reg-step__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sp-reg-spotlight" aria-live="polite">
            <span className="sp-reg-spotlight__tag">
              Stage {String(activeStep + 1).padStart(2, "0")} In View
            </span>
            <div>
              <h4>{currentProcess.title}</h4>
              <p>{currentProcess.description}</p>
            </div>
            <FileCheck
              className="sp-reg-spotlight__icon"
              aria-hidden="true"
              size={28}
            />
          </div>
        </div>
      </section>

      {/* SECTION 03: CHOOSING YOUR BUSINESS STRUCTURE */}
      <section className="sp-reg-compare" aria-labelledby="reg-compare-title">
        <div className="sp-reg__wrap">
          <div className="sp-reg-compare__head">
            <p className="sp-reg__kicker">Choosing Your Structure</p>
            <h2 id="reg-compare-title">
              Evaluate the corporate structures we help incorporate.
            </h2>
          </div>

          <div className="sp-reg-compare__board">
            <div className="sp-reg-entity-nav" role="tablist" aria-label="Business entity options">
              {page.modules.map((mod, idx) => {
                const selected = idx === selectedEntity;
                return (
                  <button
                    key={mod.title}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`sp-reg-entity-tab ${selected ? "is-selected" : ""}`}
                    onClick={() => setSelectedEntity(idx)}
                  >
                    <span>{mod.title}</span>
                    <span className="sp-reg-entity-tab__idx">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="sp-reg-entity-detail" role="tabpanel">
              <div>
                <span className="sp-reg-entity-detail__eyebrow">
                  Structure Overview · 0{selectedEntity + 1}
                </span>
                <h3>{currentModule.title}</h3>
                <p className="sp-reg-entity-detail__desc">
                  {currentModule.description}
                </p>
              </div>

              <div className="sp-reg-entity-facts">
                <div className="sp-reg-entity-fact">
                  <span>Form</span>
                  <strong>{currentMeta.focus}</strong>
                </div>
                <div className="sp-reg-entity-fact">
                  <span>Ownership</span>
                  <strong>{currentMeta.ownership}</strong>
                </div>
                <div className="sp-reg-entity-fact">
                  <span>Governance</span>
                  <strong>{currentMeta.governance}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: DOCUMENTATION DOSSIER GALLERY & CHECKLIST */}
      <section className="sp-reg-docs" aria-labelledby="reg-docs-title">
        <div className="sp-reg__wrap sp-reg-docs__grid">
          <div className="sp-reg-docs__gallery">
            <div className="sp-reg-docs__photo">
              <Image
                src={page.secondaryImage || "/about/story-hero.webp"}
                alt="Modern glass commercial pavilion representing corporate setup"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            {page.note ? <p className="sp-reg-docs__note">{page.note}</p> : null}
          </div>

          <div className="sp-reg-docs__content">
            <p className="sp-reg__kicker">Documentation & Filing Scope</p>
            <h2 id="reg-docs-title">
              Core formation filings coordinated cleanly in sequence.
            </h2>

            <ul className="sp-reg-docs__list">
              {page.benefits.map((item, idx) => (
                <li className="sp-reg-doc-card" key={item}>
                  <span className="sp-reg-doc-card__num">
                    DOC / {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                  <CheckCircle2 aria-hidden="true" size={18} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 05: REGISTRATION SUPPORT */}
      <section className="sp-reg-cta" aria-label="Company registration support">
        <div className="sp-reg__wrap">
          <div className="sp-reg-cta__panel">
            <div>
              <p className="sp-reg__kicker">Registration Support</p>
              <h2>Start your incorporation conversation.</h2>
              <p>
                Discuss your proposed ownership, business activity and founders
                with our team before preparing your MCA application.
              </p>
            </div>
            <Link className="sp-reg-cta__btn" href="/contact">
              Begin Company Setup
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="white" />
    </div>
  );
}
