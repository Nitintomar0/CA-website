"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight, Compass } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import type { Service } from "@/data/site";
import "./RiskAdvisoryServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

const DIAGNOSTIC_QUESTIONS = [
  "Where do manual approvals or undocumented hand-offs slow down key operating decisions?",
  "Which internal controls, inventory movements or cash-cycle bottlenecks deserve closer visibility?",
  "Are standard operating procedures clearly defined, assigned and adhered to across functions?",
];

const ROADMAP_CODES = ["DISCOVER", "ASSESS", "RECOMMEND", "SUPPORT"];

export function RiskAdvisoryServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeRoad, setActiveRoad] = useState(0);

  const [controlsMod, sopMod, fraudMod, processMod, forensicMod] = page.modules;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      const heroTitle = root.querySelector<HTMLElement>(".sp-risk-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (heroTitle) {
        heroSplit = SplitText.create(heroTitle, { type: "words" });
        heroTl.fromTo(
          heroSplit.words,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.74,
            stagger: 0.045,
            clearProps: "transform,opacity",
            onComplete: () => heroSplit?.revert(),
          },
          0.08
        );
      }

      const growthPaths = gsap.utils.toArray<SVGPathElement>(".sp-risk-growth-path", root);
      growthPaths.forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        heroTl.to(
          p,
          { strokeDashoffset: 0, duration: 1.25, ease: "power2.out" },
          0.16 + i * 0.14
        );
      });

      heroTl.fromTo(
        ".sp-risk-hero__chamfer",
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
        {
          clipPath: "polygon(8% 0, 100% 0, 100% 88%, 92% 100%, 0 100%, 0 12%)",
          duration: 1.0,
          ease: "power4.out",
        },
        0.14
      );

      // Pillars bento reveal
      const pillars = gsap.utils.toArray<HTMLElement>(".sp-risk-pillar", root);
      if (pillars.length) {
        const pTl = gsap.timeline({ paused: true });
        pTl.fromTo(
          pillars,
          { y: 24, opacity: 0.22 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.11,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-risk-bento",
          start: "top 90%",
          once: true,
          onEnter: () => pTl.play(0),
        });
      }

      const roadLine = root.querySelector<SVGLineElement>(".sp-risk-road-active");
      const roadSteps = gsap.utils.toArray<HTMLElement>(".sp-risk-road-step", root);
      if (roadSteps.length) {
        const rTl = gsap.timeline({ paused: true });
        if (roadLine) {
          const len = roadLine.getTotalLength();
          gsap.set(roadLine, { strokeDasharray: len, strokeDashoffset: len });
          rTl.to(roadLine, { strokeDashoffset: 0, duration: 1.0, ease: "power2.out" }, 0);
        }
        rTl.fromTo(
          roadSteps,
          { y: 20, opacity: 0.24 },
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
          trigger: ".sp-risk-road-track",
          start: "top 90%",
          once: true,
          onEnter: () => rTl.play(0),
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1025px)", () => {
        gsap.to(".sp-risk-hero__chamfer img", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".sp-risk-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.85,
          },
        });
      });

      const refreshTimer = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(refreshTimer);
    }, root);

    return () => {
      heroSplit?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="sp-risk">
      {/* SECTION 01: STRATEGIC GROWTH ASYMMETRIC HERO */}
      <section className="sp-risk-hero" aria-labelledby="risk-hero-title">
        <svg
          className="sp-risk-hero__vectors"
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="sp-risk-growth-path"
            d="M 80 680 C 420 520 780 340 1360 110"
            stroke="rgba(197, 166, 106, 0.28)"
            strokeWidth="1.5"
          />
          <path
            className="sp-risk-growth-path"
            d="M 220 720 C 580 560 920 390 1400 220"
            stroke="rgba(197, 166, 106, 0.16)"
            strokeWidth="1"
          />
        </svg>

        <div className="sp-risk__wrap sp-risk-hero__grid">
          <div>
            <p className="sp-risk__kicker">
              {service.number} · {page.eyebrow}
            </p>

            <h1 id="risk-hero-title" className="sp-risk-hero__title">
              See Beyond Today.
              <em>Plan for Tomorrow.</em>
            </h1>

            <p className="sp-risk-hero__lead">{page.lead}</p>

            <div className="sp-risk-hero__actions">
              <Link className="sp-risk-hero__cta" href="/contact">
                Discuss Strategic Priorities
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-risk-hero__link" href="#risk-pillars">
                View four advisory pillars
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <div className="sp-risk-hero__media">
            <span className="sp-risk-hero__offset-rule" aria-hidden="true" />
            <div className="sp-risk-hero__chamfer">
              <Image
                src={page.heroImage}
                alt={page.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: BUSINESS CHALLENGES */}
      <section className="sp-risk-challenges" aria-labelledby="risk-challenges-title">
        <div className="sp-risk__wrap sp-risk-challenges__grid">
          <div>
            <p className="sp-risk__kicker" style={{ color: "#9e7937" }}>
              Business Challenges Addressed
            </p>
            <h2 id="risk-challenges-title">
              Proactive questions before small gaps turn costly.
            </h2>

            <ul className="sp-risk-questions">
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => (
                <li key={q}>
                  <span>Q{String(idx + 1).padStart(2, "0")}</span>
                  <div>{q}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="sp-risk-challenges__visual">
            <div className="sp-risk-challenges__photo">
              <Image
                src={page.secondaryImage || "/images/about/vra-advisory-office.webp"}
                alt="Advisers reviewing operational risk and controls around a conference table"
                fill
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
            </div>
            <p className="sp-risk-challenges__thesis">{page.overview}</p>
          </div>
        </div>
      </section>

      {/* SECTION 03: FOUR NON-UNIFORM STRATEGIC PILLARS */}
      <section
        id="risk-pillars"
        className="sp-risk-pillars"
        aria-labelledby="risk-pillars-title"
      >
        <div className="sp-risk__wrap">
          <div className="sp-risk-pillars__head">
            <p className="sp-risk__kicker" style={{ color: "#9e7937" }}>
              Four Interconnected Pillars
            </p>
            <h2 id="risk-pillars-title">
              Built around controls, processes, risk visibility and evidence.
            </h2>
          </div>

          <div className="sp-risk-bento">
            <article className="sp-risk-pillar sp-risk-pillar--banner">
              <div>
                <span className="sp-risk-pillar-num">Pillar 01 · Control Architecture</span>
                <h3>{controlsMod.title}</h3>
                <p>{controlsMod.description}</p>
              </div>
              <div className="sp-risk-pillar__sub">
                <strong>{sopMod.title}:</strong> {sopMod.description}
              </div>
            </article>

            <article className="sp-risk-pillar sp-risk-pillar--radar">
              <div>
                <span className="sp-risk-pillar-num" style={{ color: "#9e7937" }}>
                  Pillar 02 · Risk Visibility
                </span>
                <h3>{fraudMod.title}</h3>
                <p>{fraudMod.description}</p>
              </div>
              <Compass aria-hidden="true" size={28} color="#9e7937" />
            </article>

            <article className="sp-risk-pillar sp-risk-pillar--photo">
              <div className="sp-risk-pillar__thumb">
                <Image
                  src="/images/insights/business-advisory.webp"
                  alt="Ascending stacked brass coins representing working capital and cost structure focus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                />
              </div>
              <div className="sp-risk-pillar__photo-body">
                <span className="sp-risk-pillar-num">Pillar 03 · Operational Efficiency</span>
                <h3>{processMod.title}</h3>
                <p>{processMod.description}</p>
              </div>
            </article>

            <article className="sp-risk-pillar sp-risk-pillar--brief">
              <div>
                <span className="sp-risk-pillar-num" style={{ color: "#9e7937" }}>
                  Pillar 04 · Forensic & Performance Diagnostics
                </span>
                <h3>{forensicMod.title}</h3>
                <p>{forensicMod.description}</p>
              </div>
              <div className="sp-risk-pillar__sub" style={{ borderTopColor: "rgba(16,29,50,0.14)" }}>
                Evidence-led reviews covering transaction tracing, control gaps and
                performance reporting tailored to management terms of reference.
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 04: ADVISORY ROADMAP */}
      <section className="sp-risk-roadmap" aria-labelledby="risk-roadmap-title">
        <div className="sp-risk__wrap">
          <div className="sp-risk-roadmap__head">
            <p className="sp-risk__kicker" style={{ color: "#9e7937" }}>
              Advisory Roadmap
            </p>
            <h2 id="risk-roadmap-title">Discover → Assess → Recommend → Support</h2>
          </div>

          <div className="sp-risk-road-track">
            <svg
              className="sp-risk-road-line"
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
                className="sp-risk-road-active"
                x1="0"
                y1="1"
                x2="1000"
                y2="1"
                stroke="#C5A66A"
                strokeWidth="2"
              />
            </svg>

            {page.process.map((step, idx) => {
              const active = activeRoad === idx;
              return (
                <button
                  key={step.title}
                  type="button"
                  className={`sp-risk-road-step ${active ? "is-active" : ""}`}
                  onClick={() => setActiveRoad(idx)}
                  aria-pressed={active}
                >
                  <span className="sp-risk-road-step__dot">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{ROADMAP_CODES[idx] || "PHASE"}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05: STRATEGIC CONSULTATION CTA WITH ORBIT VECTOR */}
      <section className="sp-risk-cta" aria-label="Risk and business advisory consultation">
        <svg
          className="sp-risk-cta__orbit"
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="210"
            cy="210"
            r="190"
            stroke="rgba(197, 166, 106, 0.25)"
            strokeWidth="1"
          />
          <circle
            cx="210"
            cy="210"
            r="138"
            stroke="rgba(197, 166, 106, 0.42)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path d="M 30 210 H 390 M 210 30 V 390" stroke="rgba(197, 166, 106, 0.15)" />
        </svg>

        <div className="sp-risk__wrap">
          <div className="sp-risk-cta__inner">
            <p className="sp-risk__kicker">Strategic Advisory</p>
            <h2>Turn operational information into sharper leadership decisions.</h2>
            <p>
              Speak with our Risk & Business Advisory practice to define internal
              controls, operating procedures or a targeted performance review.
            </p>
            <Link className="sp-risk-cta__btn" href="/contact">
              Arrange Strategic Consultation
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="ivory" />
    </div>
  );
}
