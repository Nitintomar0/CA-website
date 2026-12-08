"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight, Calendar, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import type { Service } from "@/data/site";
import "./DirectTaxServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

const PLANNING_PHASES = [
  {
    code: "01 · REVIEW",
    title: "REVIEW",
    detail:
      "Establish taxpayer status, income composition, entity context and prior working records.",
  },
  {
    code: "02 · PLAN",
    title: "PLAN",
    detail:
      "Examine advance-tax requirements, residential positions and cross-border transaction implications early.",
  },
  {
    code: "03 · PREPARE",
    title: "PREPARE",
    detail:
      "Organise computation schedules, withholding records and supporting papers for accuracy.",
  },
  {
    code: "04 · FILE",
    title: "FILE",
    detail:
      "Coordinate individual, corporate, non-resident return filings or Form 15CA/15CB certifications.",
  },
  {
    code: "05 · FOLLOW UP",
    title: "FOLLOW UP",
    detail:
      "Support assessment replies, notice responses and continuity into the next period.",
  },
];

export function DirectTaxServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      const heroTitle = root.querySelector<HTMLElement>(".sp-dtax-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (heroTitle) {
        heroSplit = SplitText.create(heroTitle, { type: "words" });
        heroTl.fromTo(
          heroSplit.words,
          { y: 24, opacity: 0 },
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
        ".sp-dtax-hero__underline",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.75, clearProps: "transform" },
        0.38
      );

      heroTl.fromTo(
        ".sp-dtax-hero__photo",
        { clipPath: "inset(8% 8% 8% 8%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0.14
      );

      const cards = gsap.utils.toArray<HTMLElement>(".sp-dtax-card", root);
      if (cards.length) {
        const cardsTl = gsap.timeline({ paused: true });
        cardsTl.fromTo(
          cards,
          { y: 20, opacity: 0.24 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-dtax-asym-grid",
          start: "top 90%",
          once: true,
          onEnter: () => cardsTl.play(0),
        });
      }

      const phases = gsap.utils.toArray<HTMLElement>(".sp-dtax-phase", root);
      if (phases.length) {
        const pTl = gsap.timeline({ paused: true });
        pTl.fromTo(
          phases,
          { y: 18, opacity: 0.24 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-dtax-cycle__ribbon",
          start: "top 90%",
          once: true,
          onEnter: () => pTl.play(0),
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1025px)", () => {
        gsap.to(".sp-dtax-approach__photo img", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".sp-dtax-approach",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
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
    <div ref={rootRef} className="sp-dtax">
      {/* SECTION 01: EDITORIAL TAX PLANNING HERO */}
      <section className="sp-dtax-hero" aria-labelledby="dtax-hero-title">
        <div className="sp-dtax__wrap sp-dtax-hero__grid">
          <div>
            <p className="sp-dtax__kicker">
              {service.number} · {page.eyebrow}
            </p>

            <h1 id="dtax-hero-title" className="sp-dtax-hero__title">
              A More Thoughtful
              <br />
              <span className="sp-dtax-hero__italic-wrap">
                Approach to Tax.
                <span className="sp-dtax-hero__underline" aria-hidden="true" />
              </span>
            </h1>

            <p className="sp-dtax-hero__lead">{page.lead}</p>

            <div className="sp-dtax-hero__actions">
              <Link className="sp-dtax-hero__btn" href="/contact">
                Discuss Direct Tax Matters
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-dtax-hero__link" href="#dtax-services">
                Review advisory scope
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <div className="sp-dtax-hero__paper-stack">
            <div className="sp-dtax-hero__paper-sheet" aria-hidden="true" />
            <div className="sp-dtax-hero__photo">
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

      {/* SECTION 02: CENTERED TAX ADVISORY APPROACH */}
      <section className="sp-dtax-approach" aria-labelledby="dtax-approach-title">
        <div className="sp-dtax__wrap">
          <div className="sp-dtax-approach__center">
            <p className="sp-dtax__kicker" id="dtax-approach-title">
              Our Tax Advisory Approach
            </p>
            <h2>{page.overview}</h2>
          </div>

          <div className="sp-dtax-approach__showcase">
            <div className="sp-dtax-approach__photo">
              <Image
                src={page.secondaryImage || "/images/insights/regulatory-gavel.webp"}
                alt="Direct tax and statutory working files on an executive walnut desk"
                fill
                sizes="(max-width: 1024px) 100vw, 52vw"
              />
            </div>
            <div className="sp-dtax-approach__thesis">
              <span>Facts Before Filings</span>
              <h3>Documentation & Context First</h3>
              <p>
                Whether evaluating domestic returns, notice replies, or Section
                195 foreign remittance rules, clarity begins by reviewing complete
                source contracts and financial facts before execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: ASYMMETRICAL DIRECT TAX SERVICES */}
      <section
        id="dtax-services"
        className="sp-dtax-services"
        aria-labelledby="dtax-services-title"
      >
        <div className="sp-dtax__wrap">
          <div className="sp-dtax-services__head">
            <div>
              <p className="sp-dtax__kicker">Tax Services Scope</p>
              <h2 id="dtax-services-title">
                Personal, corporate and cross-border support.
              </h2>
            </div>
          </div>

          <div className="sp-dtax-asym-grid">
            {page.modules.map((mod, idx) => {
              const isWide = idx >= 3;
              return (
                <article
                  key={mod.title}
                  className={`sp-dtax-card ${isWide ? "sp-dtax-card--wide" : ""}`}
                >
                  <span className="sp-dtax-card__num">
                    {String(idx + 1).padStart(2, "0")} · DIRECT TAX
                  </span>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: TAX PLANNING CYCLE */}
      <section className="sp-dtax-cycle" aria-labelledby="dtax-cycle-title">
        <div className="sp-dtax__wrap">
          <div className="sp-dtax-cycle__head">
            <div>
              <p className="sp-dtax__kicker">Tax Planning Cycle</p>
              <h2 id="dtax-cycle-title">Review → Plan → Prepare → File → Follow Up</h2>
            </div>
            <Calendar aria-hidden="true" size={26} color="#9e7937" />
          </div>

          <div className="sp-dtax-cycle__ribbon">
            {PLANNING_PHASES.map((phase, idx) => {
              const active = activePhase === idx;
              return (
                <button
                  key={phase.title}
                  type="button"
                  className={`sp-dtax-phase ${active ? "is-active" : ""}`}
                  onClick={() => setActivePhase(idx)}
                  aria-pressed={active}
                >
                  <span>{phase.code}</span>
                  <h3>{phase.title}</h3>
                  <p>{phase.detail}</p>
                </button>
              );
            })}
          </div>

          <div className="sp-dtax-checklist">
            <div>
              <h3>Documentation-led outcomes</h3>
              {page.note ? (
                <p className="sp-dtax-checklist__note">{page.note}</p>
              ) : null}
            </div>
            <ul>
              {page.benefits.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 05: CREAM-TO-NAVY CONSULTATION TRANSITION */}
      <section className="sp-dtax-cta" aria-label="Direct tax consultation">
        <div className="sp-dtax__wrap">
          <div className="sp-dtax-cta__panel">
            <div>
              <p className="sp-dtax__kicker" style={{ color: "#dfbe7b" }}>
                Advisory Consultation
              </p>
              <h2>Review positions clearly before initiation.</h2>
              <p>
                Speak with our Direct Tax advisory team for individual returns,
                business tax planning, notices or Form 15CA/15CB remittance work.
              </p>
            </div>
            <Link className="sp-dtax-cta__btn" href="/contact">
              Schedule a Tax Discussion
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="white" />
    </div>
  );
}
