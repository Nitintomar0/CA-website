"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight, CalendarClock, Check, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import type { Service } from "@/data/site";
import "./CorporateComplianceServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

type ComplianceDomain = "All" | "ROC & Annual" | "Board & Registers" | "Director & Shares" | "FEMA & RBI";

const GOVERNANCE_ITEMS: Array<{
  title: string;
  domain: Exclude<ComplianceDomain, "All">;
  cadence: string;
  summary: string;
}> = [
  {
    title: "Annual ROC Forms & Return Coordination",
    domain: "ROC & Annual",
    cadence: "Annual Cycle",
    summary:
      "Preparation support for ROC filings, annual returns and supporting financial compliance records.",
  },
  {
    title: "Notices, Agendas, Resolutions & Minutes",
    domain: "Board & Registers",
    cadence: "Board & Meeting Trail",
    summary:
      "Drafting and organisation of board meeting notices, agendas, resolutions and formal minutes.",
  },
  {
    title: "Statutory Registers & Governance Books",
    domain: "Board & Registers",
    cadence: "Continuous Record",
    summary:
      "Maintenance of statutory registers and underlying corporate records requiring ongoing attention.",
  },
  {
    title: "Director KYC, DIN & Appointments",
    domain: "Director & Shares",
    cadence: "Annual & Event-Driven",
    summary:
      "Support for Director KYC, DIN compliance, appointments, resignations and statutory disclosures.",
  },
  {
    title: "Share Transactions & Entity Changes",
    domain: "Director & Shares",
    cadence: "Event-Driven",
    summary:
      "Procedural support for share issuances, transfers, structural updates and entity closures.",
  },
  {
    title: "FEMA, FDI, FC-GPR, FC-TRS & RBI Consultations",
    domain: "FEMA & RBI",
    cadence: "Transaction Pre-Review",
    summary:
      "Documentation support for FDI reporting, ECB, foreign-office filings, RBI approvals and compounding applications.",
  },
];

const FILTERS: ComplianceDomain[] = [
  "All",
  "ROC & Annual",
  "Board & Registers",
  "Director & Shares",
  "FEMA & RBI",
];

const LIFECYCLE_LABELS = ["ORGANISE", "MAINTAIN", "REVIEW", "REPORT"];

export function CorporateComplianceServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedDomain, setSelectedDomain] = useState<ComplianceDomain>("All");

  const visibleCells =
    selectedDomain === "All"
      ? GOVERNANCE_ITEMS
      : GOVERNANCE_ITEMS.filter((item) => item.domain === selectedDomain);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      const heroTitle = root.querySelector<HTMLElement>(".sp-corp-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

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
        ".sp-corp-hero__photo",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.95,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0.12
      );

      const binders = gsap.utils.toArray<HTMLElement>(".sp-corp-binder", root);
      if (binders.length) {
        const bTl = gsap.timeline({ paused: true });
        bTl.fromTo(
          binders,
          { y: 18, opacity: 0.24 },
          {
            y: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-corp-binders",
          start: "top 90%",
          once: true,
          onEnter: () => bTl.play(0),
        });
      }

      const cycleSteps = gsap.utils.toArray<HTMLElement>(".sp-corp-cycle-step", root);
      if (cycleSteps.length) {
        const cTl = gsap.timeline({ paused: true });
        cTl.fromTo(
          cycleSteps,
          { y: 18, opacity: 0.24 },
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
          trigger: ".sp-corp-cycle-grid",
          start: "top 90%",
          once: true,
          onEnter: () => cTl.play(0),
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

  const handleDomainSelect = (domain: ComplianceDomain) => {
    setSelectedDomain(domain);
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => {
      const cells = root.querySelectorAll<HTMLElement>(".sp-corp-cell");
      gsap.fromTo(
        cells,
        { y: 10, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    });
  };

  return (
    <div ref={rootRef} className="sp-corp">
      {/* SECTION 01: GOVERNANCE ARCHITECTURE SPLIT HERO */}
      <section className="sp-corp-hero" aria-labelledby="corp-hero-title">
        <div className="sp-corp__wrap sp-corp-hero__grid">
          <div>
            <p className="sp-corp__kicker">
              {service.number} · {page.eyebrow}
            </p>

            <h1 id="corp-hero-title" className="sp-corp-hero__title">
              Stay Prepared.
              <em>Stay Compliant.</em>
            </h1>

            <p className="sp-corp-hero__lead">{page.lead}</p>

            <div className="sp-corp-hero__actions">
              <Link className="sp-corp-hero__btn" href="/contact">
                Discuss Secretarial Scope
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-corp-hero__link" href="#corp-calendar">
                Explore governance matrix
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <div className="sp-corp-hero__media">
            <div className="sp-corp-hero__photo">
              <Image
                src={page.heroImage}
                alt={page.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </div>
            <div className="sp-corp-hero__index-bar">
              <span>ROC · Secretarial · FEMA</span>
              <span>Governance System</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: COMPLIANCE FRAMEWORK */}
      <section className="sp-corp-framework" aria-labelledby="corp-framework-title">
        <div className="sp-corp__wrap">
          <div className="sp-corp-framework__head">
            <div>
              <p className="sp-corp__kicker">Compliance Framework</p>
              <h2 id="corp-framework-title">
                Secretarial records, ROC filings and FEMA workflows.
              </h2>
            </div>
            <p className="sp-corp-framework__overview">{page.overview}</p>
          </div>

          <div className="sp-corp-binders">
            {page.modules.map((mod, idx) => {
              const isWide = idx >= 3;
              return (
                <article
                  key={mod.title}
                  className={`sp-corp-binder ${isWide ? "sp-corp-binder--wide" : ""}`}
                >
                  <div className="sp-corp-binder__top">
                    <span>DOSSIER / 0{idx + 1}</span>
                    <FileText aria-hidden="true" size={18} />
                  </div>
                  <h3>{mod.title}</h3>
                  <p>{mod.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: INTERACTIVE GOVERNANCE & FILING EXPLORER */}
      <section
        id="corp-calendar"
        className="sp-corp-calendar"
        aria-labelledby="corp-calendar-title"
      >
        <div className="sp-corp__wrap">
          <div className="sp-corp-calendar__top">
            <div>
              <p className="sp-corp__kicker" style={{ color: "#dfbe7b" }}>
                Governance & Compliance Cadence
              </p>
              <h2 id="corp-calendar-title">Filter compliance tracks by domain.</h2>
            </div>

            <div className="sp-corp-filters" role="tablist" aria-label="Filter governance domains">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selectedDomain === filter}
                  className={`sp-corp-filter-btn ${selectedDomain === filter ? "is-active" : ""}`}
                  onClick={() => handleDomainSelect(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="sp-corp-matrix">
            {visibleCells.map((cell) => (
              <article className="sp-corp-cell" key={cell.title}>
                <div className="sp-corp-cell__meta">
                  <span className="sp-corp-cell__cadence">
                    <CalendarClock
                      aria-hidden="true"
                      size={11}
                      style={{ display: "inline", marginRight: 5 }}
                    />
                    {cell.cadence}
                  </span>
                  <span className="sp-corp-cell__cat">{cell.domain}</span>
                </div>
                <h3>{cell.title}</h3>
                <p>{cell.summary}</p>
              </article>
            ))}
          </div>

          {page.note ? (
            <p className="sp-corp-calendar__note">{page.note}</p>
          ) : null}
        </div>
      </section>

      {/* SECTION 04: CORPORATE LIFECYCLE */}
      <section className="sp-corp-lifecycle" aria-labelledby="corp-lifecycle-title">
        <div className="sp-corp__wrap">
          <div className="sp-corp-lifecycle__head">
            <p className="sp-corp__kicker">Corporate Lifecycle</p>
            <h2 id="corp-lifecycle-title">Organise → Maintain → Review → Report</h2>
          </div>

          <div className="sp-corp-cycle-grid">
            {page.process.map((step, idx) => (
              <article className="sp-corp-cycle-step" key={step.title}>
                <span>
                  {String(idx + 1).padStart(2, "0")} · {LIFECYCLE_LABELS[idx] || "STAGE"}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <div className="sp-corp-records-strip">
            {page.benefits.map((item) => (
              <div className="sp-corp-record-point" key={item}>
                <Check aria-hidden="true" size={16} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: WARM IVORY HOSTING NAVY PANEL CTA */}
      <section className="sp-corp-cta" aria-label="Corporate compliance consultation">
        <div className="sp-corp__wrap">
          <div className="sp-corp-cta__panel">
            <div>
              <p className="sp-corp__kicker" style={{ color: "#dfbe7b" }}>
                Governance Advisory
              </p>
              <h2>Keep statutory records structured year-round.</h2>
              <p>
                Discuss ongoing ROC compliance, director changes, share transactions
                or FEMA/FDI advisory requirements with our corporate secretarial desk.
              </p>
            </div>
            <Link className="sp-corp-cta__btn" href="/contact">
              Schedule Compliance Review
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="ivory" />
    </div>
  );
}
