"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BarChart2,
  Handshake,
  Layers,
  Lightbulb,
  Search,
  Settings,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

/* ─── data ───────────────────────────────────────────────────────────────── */

const principles = [
  {
    id: "01",
    eyebrow: "01 / UNDERSTANDING",
    heading: "Start with the bigger picture.",
    description:
      "We take time to understand your business, priorities and financial responsibilities.",
    Icon: BarChart2,
    href: "/about",
    highlight: false,
  },
  {
    id: "02",
    eyebrow: "02 / PRECISION",
    heading: "Every detail has a purpose.",
    description:
      "We approach accounting, taxation and assurance with discipline and care.",
    Icon: Layers,
    href: "/services",
    highlight: true,
  },
  {
    id: "03",
    eyebrow: "03 / CLARITY",
    heading: "Make complexity understandable.",
    description:
      "We explain important matters in straightforward language and outline practical next steps.",
    Icon: Target,
    href: "/contact",
    highlight: false,
  },
] as const;

const methodology = [
  { step: "01", label: "Understand", sub: "Your business and goals", Icon: Search },
  { step: "02", label: "Examine", sub: "The details with care", Icon: Settings },
  { step: "03", label: "Explain", sub: "Complex matters clearly", Icon: Lightbulb },
  { step: "04", label: "Support", sub: "You at every stage", Icon: Handshake },
] as const;

/* ─── component ──────────────────────────────────────────────────────────── */

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const introHeadRef = useRef<HTMLHeadingElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const methodologyRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      /* Gold accent line reveal */
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* Heading lines reveal */
      if (introHeadRef.current) {
        const lines =
          introHeadRef.current.querySelectorAll(".wcu-heading__clip");
        gsap.fromTo(
          lines,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.78,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: introHeadRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* Image mask reveal */
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: "inset(0 100% 0 0)", autoAlpha: 0 },
          {
            clipPath: "inset(0 0% 0 0)",
            autoAlpha: 1,
            duration: 1.05,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* Principle panels stagger */
      if (panelsRef.current) {
        const cards = panelsRef.current.querySelectorAll(".wcu-panel");
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.13,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panelsRef.current,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* Methodology steps stagger */
      if (methodologyRef.current) {
        const steps =
          methodologyRef.current.querySelectorAll(".wcu-method__step");
        gsap.fromTo(
          steps,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.11,
            ease: "power2.out",
            scrollTrigger: {
              trigger: methodologyRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="wcu"
      ref={sectionRef}
      aria-labelledby="wcu-title"
      id="why-choose-us"
    >
      {/* Subtle decorative concentric arcs in top-right */}
      <svg
        className="wcu__bg-arcs"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="380" cy="40" r="120" stroke="#B69A65" strokeWidth="1" />
        <circle cx="380" cy="40" r="168" stroke="#B69A65" strokeWidth="1" />
        <circle cx="380" cy="40" r="216" stroke="#B69A65" strokeWidth="1" />
        <circle cx="380" cy="40" r="264" stroke="#B69A65" strokeWidth="1" />
        <circle cx="380" cy="40" r="312" stroke="#B69A65" strokeWidth="1" />
      </svg>

      {/* ── A. Editorial Intro ─────────────────────────────────────────── */}
      <div className="container wcu__intro">
        <div className="wcu__intro-left">
          <p className="wcu__eyebrow">
            <span
              ref={lineRef}
              className="wcu__eyebrow-line"
              aria-hidden="true"
            />
            WHY CHOOSE US
          </p>

          <h2 id="wcu-title" className="wcu__heading" ref={introHeadRef}>
            <span className="wcu-heading__clip-wrap">
              <span className="wcu-heading__clip">Financial clarity</span>
            </span>
            <span className="wcu-heading__clip-wrap">
              <span className="wcu-heading__clip">starts with</span>
            </span>
            <span className="wcu-heading__clip-wrap">
              <span className="wcu-heading__clip">understanding</span>
            </span>
            <span className="wcu-heading__clip-wrap">
              <span className="wcu-heading__clip wcu__heading-gold">
                <em>the bigger picture.</em>
              </span>
            </span>
          </h2>
        </div>

        <div className="wcu__intro-right">
          <p className="wcu__intro-copy">
            Every business carries different priorities, obligations and
            ambitions. We look beyond individual transactions to understand the
            context, examine the details and make complex financial matters
            easier to navigate.
          </p>
          <Link href="/about" className="wcu__cta">
            <span>Discover Our Approach</span>
            <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* ── B. Main Area: Image + Three Principle Panels ──────────────── */}
      <div className="container wcu__body">
        <div className="wcu__image-frame">
          <span className="wcu__image-curve" aria-hidden="true" />
          <div className="wcu__image-wrap" ref={imageRef}>
            <Image
              src="/image copy 10.png"
              alt="Chartered Accountant reviewing financial documents during a client consultation"
              fill
              sizes="(max-width: 899px) 100vw, 44vw"
              className="wcu__image"
            />
          </div>
        </div>

        <div className="wcu__panels" ref={panelsRef}>
          {principles.map((p) => (
            <Link
              key={p.id}
              href={p.href}
              className={`wcu-panel ${
                p.highlight ? "wcu-panel--highlight" : ""
              }`}
            >
              <div className="wcu-panel__left">
                <span className="wcu-panel__icon-wrap" aria-hidden="true">
                  <p.Icon size={20} strokeWidth={1.55} />
                </span>
              </div>

              <div className="wcu-panel__body">
                <p className="wcu-panel__eyebrow">{p.eyebrow}</p>
                <h3 className="wcu-panel__heading">{p.heading}</h3>
                <p className="wcu-panel__description">{p.description}</p>
              </div>

              <div className="wcu-panel__right">
                <span className="wcu-panel__arrow" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={1.8} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── C. Bottom Methodology Strip ───────────────────────────────── */}
      <div className="wcu__method" ref={methodologyRef}>
        <div className="container wcu__method-inner">
          <p className="wcu__method-label">OUR WORKING APPROACH</p>

          <div className="wcu__method-steps">
            {methodology.map((m, index) => (
              <div key={m.step} className="wcu-method__step">
                <span className="wcu-method__icon-wrap" aria-hidden="true">
                  <m.Icon size={23} strokeWidth={1.4} />
                </span>

                <div className="wcu-method__text">
                  <span className="wcu-method__name">{m.label}</span>
                  <span className="wcu-method__sub">{m.sub}</span>
                </div>

                {index < methodology.length - 1 && (
                  <span className="wcu-method__arrow" aria-hidden="true">
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
