"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { partners } from "@/data/site";

const signaturePillars = [
  {
    label: "Shared Vision",
    Icon: Handshake,
  },
  {
    label: "Complementary Expertise",
    Icon: BarChart3,
  },
  {
    label: "Client-First Approach",
    Icon: ShieldCheck,
  },
] as const;

function formatExperience(exp: string): string {
  return exp.replace(/\byears\b/i, "Years Experience");
}

export function FoundingPartnersSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const isDesktop = window.innerWidth >= 900;
      const header = section.querySelector<HTMLElement>(".fp__header");
      const cards = gsap.utils.toArray<HTMLElement>(".fp-card", section);
      const imgs = gsap.utils.toArray<HTMLElement>(".fp-card__img", section);
      const signature = section.querySelector<HTMLElement>(".fp__signature");

      if (header) {
        gsap.fromTo(
          header,
          { autoAlpha: 0, y: isDesktop ? 26 : 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: header,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: isDesktop ? 32 : 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: isDesktop ? 0.8 : 0.6,
            stagger: isDesktop ? 0.11 : 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".fp__grid",
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (imgs.length > 0) {
        gsap.fromTo(
          imgs,
          { scale: 1.07 },
          {
            scale: 1,
            duration: isDesktop ? 1.05 : 0.75,
            stagger: isDesktop ? 0.11 : 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".fp__grid",
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (signature) {
        gsap.fromTo(
          signature,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: signature,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    });

    return () => {
      media.revert();
    };
  }, []);

  return (
    <section
      className="fp"
      id="partners"
      ref={sectionRef}
      aria-labelledby="team-title"
    >
      {/* Subtle architectural navy & gold lighting */}
      <div className="fp__bg" aria-hidden="true">
        <div className="fp__glow" />
        <div className="fp__streaks" />
        <div className="fp__grain" />
      </div>

      <div className="container fp__container">
        {/* Introductory Header */}
        <header className="fp__header">
          <div className="fp__header-left">
            <p className="fp__eyebrow">
              <span className="fp__eyebrow-line" aria-hidden="true" />
              OUR FOUNDING PARTNERS&nbsp;/&nbsp;03
            </p>
            <h2 className="fp__heading" id="team-title">
              The people behind
              <br />
              the <em className="fp__heading-em">perspective.</em>
            </h2>
          </div>

          <div className="fp__header-right">
            <span className="fp__header-divider" aria-hidden="true" />
            <p className="fp__sub">
              A leadership team with shared values, complementary expertise and
              a clear focus on delivering lasting value for our clients.
            </p>
          </div>
        </header>

        {/* Three Founding Partner Cards */}
        <div className="fp__grid">
          {partners.map((partner, index) => {
            const isPortrait = index === 0;
            return (
              <article
                className={`fp-card ${isPortrait ? "fp-card--featured" : "fp-card--monogram"}`}
                key={partner.name}
              >
                {/* Visual Panel (Portrait or Custom Monogram Artwork) */}
                <div className="fp-card__media">
                  <Image
                    src={partner.image}
                    alt={
                      isPortrait
                        ? `Studio portrait of ${partner.name}, ${partner.role}`
                        : `Architectural ${partner.initials} monogram emblem representing ${partner.name}`
                    }
                    fill
                    sizes="(max-width: 899px) 120px, 32vw"
                    className={`fp-card__img ${isPortrait ? "fp-card__img--portrait" : "fp-card__img--monogram"}`}
                  />

                  <div className="fp-card__media-fade" aria-hidden="true" />

                  {/* Desktop diagonal luminous gold sweep separating media and body */}
                  <svg
                    className="fp-card__wave"
                    viewBox="0 0 400 72"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id={`fpWaveGold-${index}`}
                        x1="0%"
                        y1="100%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="rgba(214, 166, 75, 0.12)" />
                        <stop offset="55%" stopColor="#D6A64B" />
                        <stop offset="85%" stopColor="#F0C36A" />
                        <stop offset="100%" stopColor="rgba(214, 166, 75, 0.25)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,66 Q210,50 400,6 L400,72 L0,72 Z"
                      fill="#0B1B2D"
                    />
                    <path
                      className="fp-card__wave-stroke"
                      d="M0,66 Q210,50 400,6"
                      fill="none"
                      stroke={`url(#fpWaveGold-${index})`}
                      strokeWidth="1.6"
                    />
                  </svg>
                </div>

                {/* Profile Content */}
                <div className="fp-card__body">
                  <h3 className="fp-card__name">{partner.name}</h3>
                  <p className="fp-card__quals">
                    {partner.qualifications.join(" · ")}
                  </p>

                  <span className="fp-card__rule" aria-hidden="true" />

                  <p className="fp-card__role">{partner.role}</p>

                  <div className="fp-card__foot">
                    <span className="fp-card__exp">
                      <Briefcase size={15} strokeWidth={1.7} aria-hidden="true" />
                      <span>{formatExperience(partner.experience)}</span>
                    </span>

                    <Link
                      href="/about"
                      className="fp-card__arrow"
                      aria-label={`Learn more about ${partner.name} and the firm`}
                    >
                      <ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Signature Strip */}
        <ul className="fp__signature" aria-label="Leadership principles">
          {signaturePillars.map(({ label, Icon }) => (
            <li className="fp__sig-item" key={label}>
              <Icon
                size={19}
                strokeWidth={1.55}
                className="fp__sig-icon"
                aria-hidden="true"
              />
              <span className="fp__sig-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
