"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import { firm, type Service } from "@/data/site";
import "./AccountingServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

const PROCESS_STAGES = [
  { key: "RECORD", tag: "Stage 01 · Capture", barHeight: [28, 44, 34, 62] },
  { key: "ORGANISE", tag: "Stage 02 · Structure", barHeight: [42, 68, 56, 84] },
  { key: "REVIEW", tag: "Stage 03 · Verify", barHeight: [58, 76, 88, 70] },
  { key: "REPORT", tag: "Stage 04 · Deliver", barHeight: [64, 82, 74, 100] },
];

export function AccountingServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  const [outsourcing, virtualCfo, mis] = page.modules;

  const foundations = [
    {
      num: "01",
      title: "Accounting",
      sub: outsourcing.title,
      desc: outsourcing.description,
      bars: [42, 74, 58, 92],
    },
    {
      num: "02",
      title: "Bookkeeping",
      sub: "Structured ledger & reconciliations",
      desc: "Consistent recording of daily entries, bank and vendor reconciliations, and organised source records designed around the rhythm and reporting systems of your organisation.",
      bars: [65, 50, 82, 68],
    },
    {
      num: "03",
      title: "Financial Reporting",
      sub: `${mis.title} · ${virtualCfo.title}`,
      desc: `${mis.description} ${virtualCfo.description}`,
      bars: [38, 60, 78, 100],
    },
  ];

  const workflowSteps = [
    {
      ...PROCESS_STAGES[0],
      title: "RECORD",
      subtitle: page.process[0].title,
      description: page.process[0].description,
    },
    {
      ...PROCESS_STAGES[1],
      title: "ORGANISE",
      subtitle: page.process[1].title,
      description: page.process[1].description,
    },
    {
      ...PROCESS_STAGES[2],
      title: "REVIEW",
      subtitle: page.process[2].title,
      description: page.process[2].description,
    },
    {
      ...PROCESS_STAGES[3],
      title: "REPORT",
      subtitle: "Regular reporting & payroll tracking",
      description:
        "Produce timely management reporting views, variance commentary and coordinated statutory deduction records for leadership review.",
    },
  ];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      // Hero Entrance: Spine draw + SplitText headline + Image mask unroll
      const heroTitle = root.querySelector<HTMLElement>(".sp-acct-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl.fromTo(
        ".sp-acct-hero__spine",
        { scaleY: 0 },
        { scaleY: 1, duration: 0.75, clearProps: "transform" },
        0
      );

      if (heroTitle) {
        heroSplit = SplitText.create(heroTitle, { type: "words" });
        heroTl.fromTo(
          heroSplit.words,
          { y: 26, opacity: 0 },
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
        ".sp-acct-hero__eyebrow-row, .sp-acct-hero__lead, .sp-acct-hero__actions, .sp-acct-hero__ledger-bar",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          clearProps: "transform,opacity",
        },
        0.18
      );

      heroTl.fromTo(
        ".sp-acct-hero__frame-inner",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.95,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0.12
      );

      // Fail-safe scroll reveals (remain visible before trigger, play onEnter)
      const pillarRows = gsap.utils.toArray<HTMLElement>(".sp-acct-pillar", root);
      if (pillarRows.length) {
        const pillarsTl = gsap.timeline({ paused: true });
        pillarsTl.fromTo(
          pillarRows,
          { x: -18, opacity: 0.25 },
          {
            x: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-acct-pillars",
          start: "top 90%",
          once: true,
          onEnter: () => pillarsTl.play(0),
        });
      }

      const connectorPath = root.querySelector<SVGLineElement>(
        ".sp-acct-process__line-active"
      );
      const stepCards = gsap.utils.toArray<HTMLElement>(".sp-acct-process__step", root);
      if (stepCards.length) {
        const procTl = gsap.timeline({ paused: true });
        if (connectorPath) {
          const length = connectorPath.getTotalLength();
          gsap.set(connectorPath, { strokeDasharray: length, strokeDashoffset: length });
          procTl.to(
            connectorPath,
            { strokeDashoffset: 0, duration: 1.05, ease: "power2.out" },
            0
          );
        }
        procTl.fromTo(
          stepCards,
          { y: 22, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.1
        );
        ScrollTrigger.create({
          trigger: ".sp-acct-process",
          start: "top 88%",
          once: true,
          onEnter: () => procTl.play(0),
        });
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1025px)", () => {
        gsap.to(".sp-acct-hero__frame-inner img", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".sp-acct-hero",
            start: "top top",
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
    <div ref={rootRef} className="sp-acct">
      {/* SECTION 01: HERO — THE FINANCIAL EDITORIAL SPLIT */}
      <section className="sp-acct-hero" aria-labelledby="acct-hero-title">
        <div className="sp-acct-hero__ledger-bg" aria-hidden="true" />
        <div className="sp-acct__wrap sp-acct-hero__grid">
          <div className="sp-acct-hero__copy">
            <span className="sp-acct-hero__spine" aria-hidden="true" />
            <div className="sp-acct-hero__eyebrow-row">
              <span className="sp-acct-hero__index">{service.number}</span>
              <span className="sp-acct-hero__eyebrow">{page.eyebrow}</span>
            </div>

            <h1 id="acct-hero-title" className="sp-acct-hero__title">
              Financial Clarity.
              <br />
              Built on <em>Strong Foundations.</em>
            </h1>

            <p className="sp-acct-hero__lead">{page.lead}</p>

            <div className="sp-acct-hero__actions">
              <a className="sp-acct-hero__btn-primary" href="#accounting-foundations">
                Explore Our Services
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
              <Link className="sp-acct-hero__btn-secondary" href="/contact">
                Discuss Your Requirements
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>

            <div className="sp-acct-hero__ledger-bar">
              <span>Bookkeeping</span>
              <i aria-hidden="true" />
              <span>Virtual CFO</span>
              <i aria-hidden="true" />
              <span>MIS Review</span>
              <i aria-hidden="true" />
              <span>Payroll</span>
            </div>
          </div>

          <div className="sp-acct-hero__media">
            <div className="sp-acct-hero__frame-outer">
              <div className="sp-acct-hero__frame-inner">
                <Image
                  src={page.heroImage}
                  alt={page.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />
              </div>
              <div className="sp-acct-hero__folio-tag">
                <span>Series 01 · Financial Editorial</span>
                <span>{service.title}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: FINANCIAL FOUNDATIONS (3 EDITORIAL BANDS) */}
      <section
        id="accounting-foundations"
        className="sp-acct-foundations"
        aria-labelledby="acct-foundations-title"
      >
        <div className="sp-acct__wrap">
          <div className="sp-acct-foundations__header">
            <p className="sp-acct-kicker">Financial Foundations</p>
            <div>
              <h2 id="acct-foundations-title">
                Disciplined records shaped around how your business operates.
              </h2>
              <p className="sp-acct-foundations__overview">{page.overview}</p>
            </div>
          </div>

          <div className="sp-acct-pillars">
            {foundations.map((item) => (
              <article className="sp-acct-pillar" key={item.num}>
                <span className="sp-acct-pillar__num">{item.num}</span>
                <div>
                  <h3 className="sp-acct-pillar__title">{item.title}</h3>
                  <span className="sp-acct-pillar__sub">{item.sub}</span>
                </div>
                <p className="sp-acct-pillar__desc">{item.desc}</p>
                <div className="sp-acct-pillar__bars" aria-hidden="true">
                  {item.bars.map((height, idx) => (
                    <span key={idx} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: OUR FINANCIAL PROCESS (RECORD -> ORGANISE -> REVIEW -> REPORT) */}
      <section className="sp-acct-process" aria-labelledby="acct-process-title">
        <div className="sp-acct__wrap">
          <div className="sp-acct-process__top">
            <div>
              <p className="sp-acct-kicker" style={{ color: "#dfbe7b" }}>
                Our Financial Process
              </p>
              <h2 id="acct-process-title">Record → Organise → Review → Report</h2>
            </div>
            <p className="sp-acct-process__note">
              A sequential finance cadence built around clean hand-offs,
              reconciliation discipline and management visibility.
            </p>
          </div>

          <div className="sp-acct-process__stage-wrap">
            <div className="sp-acct-process__connector">
              <svg
                className="sp-acct-process__line-svg"
                viewBox="0 0 1000 2"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="1"
                  x2="1000"
                  y2="1"
                  stroke="rgba(197, 166, 106, 0.25)"
                  strokeWidth="2"
                />
                <line
                  className="sp-acct-process__line-active"
                  x1="0"
                  y1="1"
                  x2="1000"
                  y2="1"
                  stroke="#c5a66a"
                  strokeWidth="2"
                />
              </svg>

              {workflowSteps.map((step, index) => {
                const isActive = activeStage === index;
                return (
                  <button
                    key={step.key}
                    type="button"
                    className={`sp-acct-process__step ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveStage(index)}
                    aria-pressed={isActive}
                  >
                    <span className="sp-acct-process__badge">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="sp-acct-process__tag">{step.subtitle}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: OUR SERVICES IN DETAIL (ASYMMETRICAL) */}
      <section className="sp-acct-detail" aria-labelledby="acct-detail-title">
        <div className="sp-acct__wrap sp-acct-detail__grid">
          <div className="sp-acct-detail__visual-col">
            <div className="sp-acct-detail__photo-primary">
              <Image
                src={page.secondaryImage || "/images/insights/taxation-itr.webp"}
                alt="Financial compliance sheets, calculator and fountain pen"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
            </div>

            <div className="sp-acct-detail__photo-secondary">
              <Image
                src="/images/services/desk-compliance-topview.webp"
                alt="Top view of accounting workspace, charts and schedules"
                fill
                sizes="(max-width: 1024px) 84vw, 30vw"
              />
            </div>

            <div className="sp-acct-detail__caption">
              <h3>Scoped to your finance function</h3>
              <p>
                Engagements adapt cleanly whether you require end-to-end
                bookkeeping outsourcing, senior Virtual CFO insight, or
                coordinated payroll records.
              </p>
            </div>
          </div>

          <div className="sp-acct-detail__content-col">
            <div className="sp-acct-detail__intro">
              <p className="sp-acct-kicker">Our Services in Detail</p>
              <h2 id="acct-detail-title">
                Practical operational scope across finance and payroll.
              </h2>
            </div>

            <div className="sp-acct-detail__modules">
              {page.modules.map((mod, idx) => (
                <article className="sp-acct-module-card" key={mod.title}>
                  <span>Service Module {String(idx + 1).padStart(2, "0")}</span>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                </article>
              ))}
            </div>

            <div className="sp-acct-payroll-box">
              <h3>What a structured accounting engagement supports</h3>
              <ul className="sp-acct-payroll-list">
                {page.benefits.map((item, idx) => (
                  <li key={item}>
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: DEEP NAVY CONSULTATION PANEL CTA */}
      <section className="sp-acct-cta-band" aria-label="Accounting consultation">
        <div className="sp-acct__wrap">
          <div className="sp-acct-cta-panel">
            <div>
              <p className="sp-acct-kicker" style={{ color: "#dfbe7b" }}>
                Confidential Discussion
              </p>
              <h2>Bring clarity to every reporting cycle.</h2>
              <p>
                Share your current reporting cadence, software environment and
                team structure. We will outline a scope tailored to your
                operational requirements.
              </p>
            </div>

            <div className="sp-acct-cta-actions">
              <Link className="sp-acct-cta-btn" href="/contact">
                Discuss Your Requirements
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-acct-cta-tel" href={`tel:${firm.contactPhone}`}>
                <Phone
                  aria-hidden="true"
                  size={13}
                  style={{ display: "inline", marginRight: 6 }}
                />
                Speak directly: +91 {firm.contactPhone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="ivory" />
    </div>
  );
}
