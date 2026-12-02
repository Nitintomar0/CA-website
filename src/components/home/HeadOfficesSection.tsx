"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Handshake,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { headOffices } from "@/data/site";

const officeSignatureItems = [
  {
    label: "Strategic Locations",
    Icon: MapPin,
  },
  {
    label: "Professional Workspaces",
    Icon: Building2,
  },
  {
    label: "Focused Client Engagements",
    Icon: Handshake,
  },
] as const;

function getGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function HeadOfficesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const isDesktop = window.innerWidth >= 900;

      const eyebrow = section.querySelector<HTMLElement>(".ho__eyebrow");
      const heading = section.querySelector<HTMLElement>(".ho__heading");
      const sub = section.querySelector<HTMLElement>(".ho__header-right");
      const cards = gsap.utils.toArray<HTMLElement>(".ho-card", section);
      const imgs = gsap.utils.toArray<HTMLElement>(".ho-card__img", section);
      const sigItems = gsap.utils.toArray<HTMLElement>(".ho__sig-item", section);

      const headerItems = [eyebrow, heading, sub].filter(
        (el): el is HTMLElement => Boolean(el)
      );

      if (headerItems.length > 0) {
        gsap.from(headerItems, {
          y: isDesktop ? 22 : 14,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".ho__header",
            start: "top 92%",
            once: true,
          },
        });
      }

      if (cards.length > 0) {
        gsap.from(cards, {
          y: isDesktop ? 26 : 18,
          opacity: 0,
          duration: isDesktop ? 0.78 : 0.6,
          stagger: 0.12,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".ho__grid",
            start: "top 92%",
            once: true,
          },
        });
      }

      if (imgs.length > 0) {
        gsap.from(imgs, {
          scale: 1.06,
          duration: isDesktop ? 1.05 : 0.75,
          stagger: 0.12,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".ho__grid",
            start: "top 92%",
            once: true,
          },
        });
      }

      if (sigItems.length > 0) {
        gsap.from(sigItems, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".ho__signature",
            start: "top 94%",
            once: true,
          },
        });
      }
    });

    return () => {
      media.revert();
    };
  }, []);

  return (
    <section
      className="ho"
      id="offices"
      ref={sectionRef}
      aria-labelledby="offices-title"
    >
      {/* Subtle architectural wave textures on warm ivory */}
      <div className="ho__bg" aria-hidden="true">
        <svg
          className="ho__waves ho__waves--top"
          viewBox="0 0 600 180"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,18 C165,86 380,140 600,72"
            stroke="rgba(201, 154, 67, 0.24)"
            strokeWidth="1.2"
          />
          <path
            d="M25,4 C195,78 405,152 600,95"
            stroke="rgba(201, 154, 67, 0.16)"
            strokeWidth="1"
          />
          <path
            d="M60,0 C225,70 430,164 600,118"
            stroke="rgba(201, 154, 67, 0.11)"
            strokeWidth="1"
          />
        </svg>

        <svg
          className="ho__waves ho__waves--bottom"
          viewBox="0 0 700 160"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,62 C180,12 420,124 700,48"
            stroke="rgba(201, 154, 67, 0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M0,84 C205,28 445,138 700,74"
            stroke="rgba(201, 154, 67, 0.15)"
            strokeWidth="1"
          />
          <path
            d="M0,108 C230,46 470,152 700,98"
            stroke="rgba(201, 154, 67, 0.1)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container ho__container">
        {/* Introductory Header */}
        <header className="ho__header">
          <div className="ho__header-left">
            <p className="ho__eyebrow">
              <span className="ho__eyebrow-line" aria-hidden="true" />
              OUR HEAD OFFICES&nbsp;/&nbsp;02 LOCATIONS
            </p>
            <h2 className="ho__heading" id="offices-title">
              Where conversations
              <br />
              turn into <em className="ho__heading-em">solutions.</em>
            </h2>
          </div>

          <div className="ho__header-right">
            <span className="ho__header-divider" aria-hidden="true" />
            <p className="ho__sub">
              Visit our Noida and Greater Noida West offices for a focused
              conversation about your financial and business needs.
            </p>
          </div>
        </header>

        {/* Two Architectural Office Showcase Cards */}
        <div className="ho__grid">
          {headOffices.map((office, index) => {
            const mapsUrl = getGoogleMapsUrl(office.address);
            const num = `0${index + 1}`;
            const isNoida = index === 0;

            return (
              <article className="ho-card" key={office.label}>
                {/* Upper Architectural Photo with Curved Gold Boundary */}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ho-card__media"
                  aria-label={`Get directions to ${office.label} on Google Maps (opens in new tab)`}
                >
                  <Image
                    src={office.image}
                    alt={
                      isNoida
                        ? `Modern commercial glass facade representing ${office.label}`
                        : `Modern executive office interior representing ${office.label}`
                    }
                    fill
                    sizes="(max-width: 899px) 100vw, 48vw"
                    className={`ho-card__img ${isNoida ? "ho-card__img--noida" : "ho-card__img--gnw"}`}
                  />

                  <div className="ho-card__scrim" aria-hidden="true" />

                  <div className="ho-card__top">
                    <div className="ho-card__top-left">
                      <span className="ho-card__num">{num}</span>
                      <span className="ho-card__top-dash" aria-hidden="true" />
                      <span className="ho-card__label">{office.label}</span>
                    </div>
                    <span className="ho-card__top-arrow" aria-hidden="true">
                      <ArrowUpRight size={19} strokeWidth={1.7} />
                    </span>
                  </div>

                  {/* Graceful curved ivory transition & champagne gold rim */}
                  <svg
                    className="ho-card__wave"
                    viewBox="0 0 600 56"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id={`hoGoldArc-${index}`}
                        x1="0%"
                        y1="100%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="rgba(201, 154, 67, 0.25)" />
                        <stop offset="52%" stopColor="#C99A43" />
                        <stop offset="86%" stopColor="#E0B760" />
                        <stop offset="100%" stopColor="rgba(201, 154, 67, 0.35)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,48 Q330,40 600,5 L600,56 L0,56 Z"
                      fill="#FFFCF6"
                    />
                    <path
                      className="ho-card__wave-stroke"
                      d="M0,48 Q330,40 600,5"
                      fill="none"
                      stroke={`url(#hoGoldArc-${index})`}
                      strokeWidth="1.7"
                    />
                  </svg>
                </a>

                {/* Lower Address & Get Directions Footer */}
                <div className="ho-card__body">
                  <div className="ho-card__address-wrap">
                    <MapPin
                      size={18}
                      strokeWidth={1.7}
                      className="ho-card__pin"
                      aria-hidden="true"
                    />
                    <address className="ho-card__address">
                      {office.address}
                    </address>
                  </div>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ho-card__cta"
                    aria-label={`Get directions to ${office.label} (${office.address}) on Google Maps`}
                  >
                    <span className="ho-card__cta-text">
                      Get Directions
                    </span>
                    <span className="ho-card__cta-circle" aria-hidden="true">
                      <ArrowRight size={15} strokeWidth={1.9} />
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Signature Strip */}
        <ul className="ho__signature" aria-label="Office highlights">
          {officeSignatureItems.map(({ label, Icon }) => (
            <li className="ho__sig-item" key={label}>
              <Icon
                size={21}
                strokeWidth={1.55}
                className="ho__sig-icon"
                aria-hidden="true"
              />
              <span className="ho__sig-label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
