"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import type { Service } from "@/data/site";
import "./AuditServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

const METHODOLOGY_CODES = [
  "01 — UNDERSTAND",
  "02 — EXAMINE",
  "03 — EVALUATE",
  "04 — REPORT",
];

export function AuditServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      const heroTitle = root.querySelector<HTMLElement>(".sp-audit-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl.fromTo(
        ".sp-audit-hero__mask",
        { clipPath: "inset(0 18% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.25,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0
      );

      if (heroTitle) {
        heroSplit = SplitText.create(heroTitle, { type: "words" });
        heroTl.fromTo(
          heroSplit.words,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.05,
            clearProps: "transform,opacity",
            onComplete: () => heroSplit?.revert(),
          },
          0.12
        );
      }

      heroTl.fromTo(
        ".sp-audit-hero__kicker, .sp-audit-hero__lead, .sp-audit-hero__actions",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          clearProps: "transform,opacity",
        },
        0.2
      );

      // Single restrained light sweep along hero horizon line
      heroTl.fromTo(
        ".sp-audit-hero__scan",
        { x: "-100%" },
        { x: "380%", duration: 1.6, ease: "power2.inOut" },
        0.35
      );

      // Alternating methodology chapter rule + content reveals
      const stageCards = gsap.utils.toArray<HTMLElement>(".sp-audit-stage", root);
      stageCards.forEach((card) => {
        const rule = card.querySelector<HTMLElement>(".sp-audit-stage__rule");
        const stageTl = gsap.timeline({ paused: true });
        if (rule) {
          stageTl.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.75, ease: "power2.out", clearProps: "transform" },
            0
          );
        }
        stageTl.fromTo(
          card,
          { y: 20, opacity: 0.24 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );
        ScrollTrigger.create({
          trigger: card,
          start: "top 90%",
          once: true,
          onEnter: () => stageTl.play(0),
        });
      });

      const binders = gsap.utils.toArray<HTMLElement>(".sp-audit-binder", root);
      if (binders.length) {
        const bTl = gsap.timeline({ paused: true });
        bTl.fromTo(
          binders,
          { x: 18, opacity: 0.25 },
          {
            x: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-audit-binders",
          start: "top 90%",
          once: true,
          onEnter: () => bTl.play(0),
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1025px)", () => {
        gsap.to(".sp-audit-hero__mask img", {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: ".sp-audit-hero",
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
    <div ref={rootRef} className="sp-audit">
      {/* SECTION 01: DARK CINEMATIC ASSURANCE HERO */}
      <section className="sp-audit-hero" aria-labelledby="audit-hero-title">
        <div className="sp-audit-hero__backdrop" aria-hidden="true">
          <div className="sp-audit-hero__mask">
            <Image
              src={page.heroImage}
              alt={page.imageAlt}
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="sp-audit-hero__scrim" />
        </div>

        <div className="sp-audit__wrap">
          <div className="sp-audit-hero__content">
            <p className="sp-audit__kicker sp-audit-hero__kicker">
              {service.number} · {page.eyebrow}
            </p>

            <h1 id="audit-hero-title" className="sp-audit-hero__title">
              Confidence Starts
              <em>With Clarity.</em>
            </h1>

            <div className="sp-audit-hero__horizon" aria-hidden="true">
              <span className="sp-audit-hero__scan" />
            </div>

            <p className="sp-audit-hero__lead">{page.lead}</p>

            <div className="sp-audit-hero__actions">
              <Link className="sp-audit-hero__cta" href="/contact">
                Discuss Audit Requirements
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-audit-hero__link" href="#audit-methodology">
                Inspect methodology
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE VALUE OF ASSURANCE */}
      <section className="sp-audit-value" aria-labelledby="audit-value-title">
        <div className="sp-audit__wrap">
          <div className="sp-audit-value__grid">
            <p className="sp-audit__kicker">
              The Value of Assurance
            </p>
            <h2 id="audit-value-title" className="sp-audit-value__statement">{page.overview}</h2>
          </div>

          <div className="sp-audit-value__photo">
            <Image
              src={page.heroImage}
              alt="Chartered Accountant reviewing financial schedules in an executive study"
              fill
              sizes="(max-width: 1024px) 100vw, 90vw"
            />
          </div>

          <div className="sp-audit-value__pillars">
            {page.benefits.map((item, idx) => (
              <div className="sp-audit-pillar" key={item}>
                <span>PRINCIPLE {String(idx + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: AUDIT METHODOLOGY (4 DISTINCT ALTERNATING STAGES) */}
      <section
        id="audit-methodology"
        className="sp-audit-method"
        aria-labelledby="audit-method-title"
      >
        <div className="sp-audit__wrap">
          <div className="sp-audit-method__head">
            <p className="sp-audit__kicker">Audit Methodology</p>
            <h2 id="audit-method-title">
              Evidence-led verification in four disciplined chapters.
            </h2>
          </div>

          <div className="sp-audit-stages">
            {page.process.map((step, idx) => {
              const isAlt = idx % 2 === 1;
              return (
                <article
                  key={step.title}
                  className={`sp-audit-stage ${isAlt ? "sp-audit-stage--alt" : ""}`}
                >
                  <div className="sp-audit-stage__left">
                    <span className="sp-audit-stage__code">
                      {METHODOLOGY_CODES[idx] || `0${idx + 1} — STAGE`}
                    </span>
                    <h3>{step.title}</h3>
                  </div>

                  <div className="sp-audit-stage__right">
                    <div className="sp-audit-stage__rule" aria-hidden="true" />
                    <p className="sp-audit-stage__sub">Assurance Protocol</p>
                    <p className="sp-audit-stage__desc">{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: ENGAGEMENT DOSSIERS & SCOPE */}
      <section className="sp-audit-scope" aria-labelledby="audit-scope-title">
        <div className="sp-audit__wrap sp-audit-scope__grid">
          <div className="sp-audit-scope__sticky">
            <p className="sp-audit__kicker">Assurance Scope</p>
            <h2 id="audit-scope-title">
              Review engagements shaped for their regulatory purpose.
            </h2>

            <div className="sp-audit-scope__photo">
              <Image
                src={page.secondaryImage || "/images/insights/regulatory-gavel.webp"}
                alt="Walnut desk with brass compliance balance gavel and leather working folio"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
              />
            </div>
          </div>

          <div className="sp-audit-binders">
            {page.modules.map((mod, idx) => (
              <article className="sp-audit-binder" key={mod.title}>
                <span>0{idx + 1}</span>
                <div>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: DARK-TO-WARM-IVORY TRANSITION CTA */}
      <section className="sp-audit-transition" aria-label="Audit consultation">
        <div className="sp-audit__wrap">
          <div className="sp-audit-cta-card">
            <div>
              <p className="sp-audit__kicker" style={{ color: "#9e7937" }}>
                Assurance Discussion
              </p>
              <h2>Establish clear terms before the review begins.</h2>
              <p>
                Discuss your statutory, tax, internal or special-purpose review
                mandate with our partners to confirm scope and documentation needs.
              </p>
            </div>
            <Link className="sp-audit-cta-btn" href="/contact">
              Discuss Audit Scope
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="ivory" />
    </div>
  );
}
