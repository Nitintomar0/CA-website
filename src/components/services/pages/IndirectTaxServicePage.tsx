"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, ArrowUpRight, Landmark } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ServiceFAQ } from "@/components/services/ServiceFAQ";
import type { ServicePageData } from "@/data/service-pages";
import type { Service } from "@/data/site";
import "./IndirectTaxServicePage.css";

type Props = {
  service: Service;
  page: ServicePageData;
};

const GST_WORKFLOW = [
  {
    code: "INVOICE",
    title: "Transactions & Tax Invoices",
    detail:
      "Review how outward supplies, inward documents and commercial agreements classify transactions under applicable GST provisions.",
  },
  {
    code: "RECONCILIATION",
    title: "Input Tax Credit & Ledger Matching",
    detail:
      "Verify inward supply records and Input Tax Credit eligibility within the agreed working scope.",
  },
  {
    code: "RETURN PREP",
    title: "Structured Return Preparation",
    detail:
      "Organise monthly and periodic schedules clearly ahead of return compilation and statutory submissions.",
  },
  {
    code: "REVIEW",
    title: "Consistency & Exception Review",
    detail:
      "Inspect variances, notice correspondence, or refund documentation before final positions are filed.",
  },
  {
    code: "COMPLIANCE",
    title: "Continuous Process Clarity",
    detail:
      "Surface practical record-keeping improvements and next-cycle priorities for day-to-day finance operations.",
  },
];

export function IndirectTaxServicePage({ service, page }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState(0);

  const selectedStage = GST_WORKFLOW[activeNode];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let heroSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      const heroTitle = root.querySelector<HTMLElement>(".sp-gst-hero__title");
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (heroTitle) {
        heroSplit = SplitText.create(heroTitle, { type: "words" });
        heroTl.fromTo(
          heroSplit.words,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.045,
            clearProps: "transform,opacity",
            onComplete: () => heroSplit?.revert(),
          },
          0.08
        );
      }

      heroTl.fromTo(
        ".sp-gst-hero__pill, .sp-gst-hero__lead, .sp-gst-hero__actions",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.08,
          clearProps: "transform,opacity",
        },
        0.16
      );

      heroTl.fromTo(
        ".sp-gst-hero__media",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.95,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0.14
      );

      // Signal pulse travelling along ambient SVG data curve
      const heroSignal = root.querySelector<SVGCircleElement>(".sp-gst-hero__signal");
      if (heroSignal) {
        const proxy = { t: 0 };
        gsap.to(proxy, {
          t: 1,
          duration: 5.5,
          repeat: -1,
          ease: "sine.inOut",
          onUpdate: () => {
            const t = proxy.t;
            const u = 1 - t;
            const cx = u * u * 120 + 2 * u * t * 720 + t * t * 1360;
            const cy = u * u * 540 + 2 * u * t * 180 + t * t * 320;
            heroSignal.setAttribute("cx", cx.toFixed(1));
            heroSignal.setAttribute("cy", cy.toFixed(1));
          },
        });
      }

      // Workflow conduit draw
      const conduit = root.querySelector<SVGLineElement>(".sp-gst-nodes-active-line");
      const nodes = gsap.utils.toArray<HTMLElement>(".sp-gst-node", root);
      if (nodes.length) {
        const flowTl = gsap.timeline({ paused: true });
        if (conduit) {
          const len = conduit.getTotalLength();
          gsap.set(conduit, { strokeDasharray: len, strokeDashoffset: len });
          flowTl.to(conduit, { strokeDashoffset: 0, duration: 1.0, ease: "power2.out" }, 0);
        }
        flowTl.fromTo(
          nodes,
          { y: 18, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.1
        );
        ScrollTrigger.create({
          trigger: ".sp-gst-flow",
          start: "top 88%",
          once: true,
          onEnter: () => flowTl.play(0),
        });
      }

      const boards = gsap.utils.toArray<HTMLElement>(".sp-gst-panel", root);
      if (boards.length) {
        const boardTl = gsap.timeline({ paused: true });
        boardTl.fromTo(
          boards,
          { y: 20, opacity: 0.22 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
        ScrollTrigger.create({
          trigger: ".sp-gst-services__grid",
          start: "top 90%",
          once: true,
          onEnter: () => boardTl.play(0),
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
    <div ref={rootRef} className="sp-gst">
      {/* SECTION 01: HERO — GST ECOSYSTEM */}
      <section className="sp-gst-hero" aria-labelledby="gst-hero-title">
        <svg
          className="sp-gst-hero__flow-svg"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 120 540 Q 720 180 1360 320"
            stroke="rgba(197, 166, 106, 0.25)"
            strokeWidth="1.2"
          />
          <circle className="sp-gst-hero__signal" cx="120" cy="540" r="4" fill="#DFBE7B" />
        </svg>

        <div className="sp-gst__wrap sp-gst-hero__grid">
          <div>
            <div className="sp-gst-hero__pill">
              <span className="sp-gst-hero__dot" aria-hidden="true" />
              <span>
                {service.number} · {page.eyebrow}
              </span>
            </div>

            <h1 id="gst-hero-title" className="sp-gst-hero__title">
              GST Compliance.
              <em>Without the Complexity.</em>
            </h1>

            <p className="sp-gst-hero__lead">{page.lead}</p>

            <div className="sp-gst-hero__actions">
              <Link className="sp-gst-hero__cta" href="/contact">
                Discuss Your GST Requirements
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="sp-gst-hero__link" href="#gst-workflow">
                Inspect GST workflow
                <ArrowDownRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <div className="sp-gst-hero__media">
            <div className="sp-gst-hero__photo">
              <Image
                src={page.heroImage}
                alt={page.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </div>

            <div className="sp-gst-hero__telemetry-strip">
              <div className="sp-gst-hero__node">
                <span>Layer 01</span>
                <strong>Registration & Returns</strong>
              </div>
              <div className="sp-gst-hero__node">
                <span>Layer 02</span>
                <strong>ITC Reconciliation</strong>
              </div>
              <div className="sp-gst-hero__node">
                <span>Layer 03</span>
                <strong>Advisory & Notices</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: INTERACTIVE GST WORKFLOW */}
      <section
        id="gst-workflow"
        className="sp-gst-flow"
        aria-labelledby="gst-flow-title"
      >
        <div className="sp-gst__wrap">
          <div className="sp-gst-flow__head">
            <div>
              <p className="sp-gst__kicker">Connected GST Workflow</p>
              <h2 id="gst-flow-title">
                Invoice → Reconciliation → Return → Review → Compliance
              </h2>
            </div>
            <p className="sp-gst-flow__overview">{page.overview}</p>
          </div>

          <div className="sp-gst-nodes-wrap">
            <svg
              className="sp-gst-nodes-svg"
              viewBox="0 0 1000 2"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="1"
                x2="1000"
                y2="1"
                stroke="rgba(245, 241, 232, 0.16)"
                strokeWidth="2"
              />
              <line
                className="sp-gst-nodes-active-line"
                x1="0"
                y1="1"
                x2="1000"
                y2="1"
                stroke="#C5A66A"
                strokeWidth="2"
              />
            </svg>

            <div className="sp-gst-nodes">
              {GST_WORKFLOW.map((item, idx) => {
                const isActive = activeNode === idx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    className={`sp-gst-node ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveNode(idx)}
                    aria-pressed={isActive}
                  >
                    <span className="sp-gst-node__chip">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3>{item.code}</h3>
                    <p>{item.title}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sp-gst-inspector" aria-live="polite">
            <span className="sp-gst-inspector__stage">
              {selectedStage.code} Focus
            </span>
            <div>
              <h4>{selectedStage.title}</h4>
              <p>{selectedStage.detail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: GST SERVICES (APPROVED MODULES) */}
      <section className="sp-gst-services" aria-labelledby="gst-services-title">
        <div className="sp-gst__wrap">
          <div className="sp-gst-services__head">
            <p className="sp-gst__kicker" style={{ color: "#9e7937" }}>
              Practice Modules
            </p>
            <h2 id="gst-services-title">
              Structured GST consultancy across advisory, filings and representation.
            </h2>
          </div>

          <div className="sp-gst-services__grid">
            {page.modules.map((mod, idx) => (
              <article className="sp-gst-panel" key={mod.title}>
                <div className="sp-gst-panel__top">
                  <span>GST Module {String(idx + 1).padStart(2, "0")}</span>
                  <Landmark aria-hidden="true" size={20} />
                </div>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: COMPLIANCE MANAGEMENT & WORKING RECORDS */}
      <section className="sp-gst-records" aria-labelledby="gst-records-title">
        <div className="sp-gst__wrap sp-gst-records__grid">
          <div>
            <div className="sp-gst-records__photo">
              <Image
                src={page.secondaryImage || "/images/services/desk-compliance-topview.webp"}
                alt="Top view of GST and compliance filing checklists beside analytical dashboards"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <p className="sp-gst-records__disclaimer">
              Return schedules, reconciliations and GST positions depend on the
              taxpayer category, supply classification and the supporting records
              reviewed for each period.
            </p>
          </div>

          <div className="sp-gst-records__content">
            <p className="sp-gst__kicker">Compliance & Record Management</p>
            <h2 id="gst-records-title">
              Documentation aligned before every filing or review.
            </h2>

            <ul className="sp-gst-records__list">
              {page.benefits.map((item, idx) => (
                <li className="sp-gst-record-item" key={item}>
                  <span className="sp-gst-record-item__idx">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 05: IVORY FINAL ASSISTANCE CTA */}
      <section className="sp-gst-cta" aria-label="GST consultation">
        <div className="sp-gst__wrap">
          <div className="sp-gst-cta__box">
            <div>
              <p className="sp-gst__kicker" style={{ color: "#9e7937" }}>
                Professional GST Assistance
              </p>
              <h2>Clarity across transactions, credits and returns.</h2>
              <p>
                Speak with our Indirect Tax practice to review proposed
                arrangements, reconciliations, notices, or periodic GST compliance.
              </p>
            </div>
            <Link className="sp-gst-cta__btn" href="/contact">
              Schedule a GST Review
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ServiceFAQ items={page.faq} theme="white" />
    </div>
  );
}
