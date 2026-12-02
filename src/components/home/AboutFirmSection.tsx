"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Award,
  Layers,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useLayoutEffect, useRef } from "react";

const firmValues = [
  {
    label: "Trusted Advisory",
    Icon: Award,
  },
  {
    label: "Integrated Service Approach",
    Icon: Layers,
  },
  {
    label: "Business Focused",
    Icon: TrendingUp,
  },
  {
    label: "Long-Term Partnerships",
    Icon: Users,
  },
] as const;

export function AboutFirmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tickerTrackRef = useRef<HTMLDivElement>(null);
  const tickerTweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = tickerTrackRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const isDesktop = window.innerWidth >= 900;

      const eyebrow = section.querySelector<HTMLElement>(".abf__eyebrow");
      const headingLines = gsap.utils.toArray<HTMLElement>(
        ".abf__heading-line",
        section
      );
      const mediaEl = section.querySelector<HTMLElement>(".abf__media");
      const imgEl = section.querySelector<HTMLElement>(".abf__img");
      const copyEl = section.querySelector<HTMLElement>(".abf__header-right");
      const cardEl = section.querySelector<HTMLElement>(".abf__card");
      const ctaEl = section.querySelector<HTMLElement>(".abf__cta");

      /* 1–6: Ordered editorial reveal sequence (never leaves content hidden if un-triggered) */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 86%",
          once: true,
        },
      });

      if (eyebrow) {
        tl.from(eyebrow, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
        });
      }

      if (headingLines.length > 0) {
        tl.from(
          headingLines,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.35"
        );
      }

      if (mediaEl) {
        tl.from(
          mediaEl,
          {
            clipPath: isDesktop
              ? "inset(0 100% 0 0 round 18px)"
              : "inset(0 0 100% 0 round 14px)",
            duration: 0.9,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "clipPath",
          },
          "-=0.45"
        );
      }

      if (imgEl) {
        tl.from(
          imgEl,
          {
            scale: 1.07,
            duration: 1.05,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
          },
          "<"
        );
      }

      if (copyEl) {
        tl.from(
          copyEl,
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.7"
        );
      }

      if (cardEl) {
        tl.from(
          cardEl,
          {
            x: isDesktop ? 26 : 0,
            y: isDesktop ? 10 : 18,
            opacity: 0,
            duration: 0.72,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.55"
        );
      }

      if (ctaEl) {
        tl.from(
          ctaEl,
          {
            y: 10,
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.35"
        );
      }

      /* 7: Seamless continuous GSAP values marquee */
      if (track) {
        tickerTweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: isDesktop ? 28 : 22,
          ease: "none",
          repeat: -1,
        });
      }
    });

    return () => {
      tickerTweenRef.current?.kill();
      tickerTweenRef.current = null;
      media.revert();
    };
  }, []);

  const handleTickerEnter = useCallback(() => {
    if (
      !tickerTweenRef.current ||
      (typeof window !== "undefined" &&
        window.matchMedia("(max-width: 899px)").matches)
    ) {
      return;
    }
    gsap.to(tickerTweenRef.current, {
      timeScale: 0.14,
      duration: 0.55,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, []);

  const handleTickerLeave = useCallback(() => {
    if (!tickerTweenRef.current) return;
    gsap.to(tickerTweenRef.current, {
      timeScale: 1,
      duration: 0.65,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, []);

  return (
    <section
      className="abf"
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
    >
      {/* Subtle architectural wave textures on warm ivory */}
      <div className="abf__bg" aria-hidden="true">
        <svg
          className="abf__waves abf__waves--top"
          viewBox="0 0 640 180"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,16 C175,92 390,148 640,74"
            stroke="rgba(185, 135, 50, 0.24)"
            strokeWidth="1.2"
          />
          <path
            d="M35,0 C205,84 420,162 640,98"
            stroke="rgba(185, 135, 50, 0.16)"
            strokeWidth="1"
          />
          <path
            d="M75,0 C240,76 450,174 640,122"
            stroke="rgba(185, 135, 50, 0.1)"
            strokeWidth="1"
          />
        </svg>

        <svg
          className="abf__waves abf__waves--bottom"
          viewBox="0 0 720 150"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,62 C195,12 430,118 720,44"
            stroke="rgba(185, 135, 50, 0.2)"
            strokeWidth="1.2"
          />
          <path
            d="M0,86 C225,28 455,132 720,72"
            stroke="rgba(185, 135, 50, 0.14)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container abf__container">
        {/* Top Editorial Introduction */}
        <header className="abf__header">
          <div className="abf__header-left">
            <p className="abf__eyebrow">
              <span className="abf__eyebrow-line" aria-hidden="true" />
              ABOUT THE FIRM&nbsp;/&nbsp;WHO WE ARE
            </p>

            <h2 className="abf__heading" id="about-title">
              <span className="abf__heading-line">Beyond the numbers,</span>
              <span className="abf__heading-line">
                there&rsquo;s a{" "}
                <em className="abf__heading-em">bigger picture.</em>
              </span>
            </h2>
          </div>

          <div className="abf__header-right">
            <span className="abf__header-divider" aria-hidden="true" />
            <p className="abf__sub">
              A Chartered Accountancy firm that goes beyond compliance &mdash;
              offering clarity, strategic insight and practical solutions for
              long-term business growth.
            </p>
          </div>
        </header>

        {/* Layered Architectural Image + Overlapping Perspective Feature */}
        <div className="abf__stage">
          <div className="abf__media">
            <Image
              src="/images/about/vra-advisory-office.webp"
              alt="VRA Associates advisory team collaborating in the firm conference room"
              fill
              priority
              sizes="(max-width: 899px) 100vw, 68vw"
              className="abf__img"
            />
            <div className="abf__media-tone" aria-hidden="true" />

            {/* Graceful warm ivory wave and gold hairline along bottom corner */}
            <svg
              className="abf__media-wave"
              viewBox="0 0 800 90"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="abfGoldCurve"
                  x1="0%"
                  y1="100%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="rgba(185, 135, 50, 0.16)" />
                  <stop offset="48%" stopColor="#C99A43" />
                  <stop offset="85%" stopColor="#E0B760" />
                  <stop offset="100%" stopColor="rgba(201, 154, 67, 0.28)" />
                </linearGradient>
              </defs>
              <path
                d="M0,84 Q420,66 800,8 L800,90 L0,90 Z"
                fill="#F5F1E9"
              />
              <path
                d="M0,84 Q420,66 800,8"
                fill="none"
                stroke="url(#abfGoldCurve)"
                strokeWidth="1.8"
              />
            </svg>
          </div>

          <aside
            className="abf__card"
            aria-label="Our Perspective — VRA Associates"
          >
            {/* Architectural golden wave corner inside card */}
            <svg
              className="abf__card-waves"
              viewBox="0 0 280 120"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,115 C95,95 165,42 280,12"
                stroke="rgba(214, 166, 75, 0.34)"
                strokeWidth="1.1"
              />
              <path
                d="M30,120 C120,102 185,54 280,28"
                stroke="rgba(214, 166, 75, 0.24)"
                strokeWidth="1"
              />
              <path
                d="M65,120 C148,106 205,66 280,44"
                stroke="rgba(214, 166, 75, 0.16)"
                strokeWidth="0.9"
              />
            </svg>

            <p className="abf__card-eyebrow">
              <span className="abf__card-dash" aria-hidden="true" />
              OUR PERSPECTIVE
            </p>

            <h3 className="abf__card-title">
              Clarity is more than a number.
            </h3>

            <p className="abf__card-copy">
              It is understanding the context behind every important business
              decision.
            </p>

            <Link href="/about" className="abf__cta">
              <span>DISCOVER OUR FIRM</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>

      {/* Continuous GSAP Editorial Values Marquee Ticker */}
      <div
        className="container abf__ticker-wrap"
        onMouseEnter={handleTickerEnter}
        onMouseLeave={handleTickerLeave}
      >
        <div
          className="abf__ticker"
          role="region"
          aria-label="VRA Associates core values"
        >
          <div className="abf__ticker-track" ref={tickerTrackRef}>
            {/* Primary track group (screen-reader accessible) */}
            <ul className="abf__ticker-group">
              {firmValues.map(({ label, Icon }) => (
                <li className="abf__ticker-item" key={`primary-${label}`}>
                  <span className="abf__ticker-star" aria-hidden="true">
                    ✦
                  </span>
                  <Icon
                    size={19}
                    strokeWidth={1.6}
                    className="abf__ticker-icon"
                    aria-hidden="true"
                  />
                  <span className="abf__ticker-label">{label}</span>
                  <span className="abf__ticker-sep" aria-hidden="true" />
                </li>
              ))}
            </ul>

            {/* Seamless duplicate track group for zero-jump infinite GSAP loop */}
            <ul className="abf__ticker-group" aria-hidden="true">
              {firmValues.map(({ label, Icon }) => (
                <li className="abf__ticker-item" key={`dup-${label}`}>
                  <span className="abf__ticker-star">✦</span>
                  <Icon
                    size={19}
                    strokeWidth={1.6}
                    className="abf__ticker-icon"
                  />
                  <span className="abf__ticker-label">{label}</span>
                  <span className="abf__ticker-sep" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
