"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Calendar, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export type HomeFeaturedInsight = {
  badge: string;
  title: string;
  description: string;
  date: string;
  dateIso: string;
  category: string;
  image: string;
  imageAlt: string;
  href: string;
};

export type LatestInsightCard = {
  id: string;
  category: string;
  title: string;
  image: string;
  imageAlt: string;
  href: string;
};

const FALLBACK_FEATURED_INSIGHT: HomeFeaturedInsight = {
  badge: "FEATURED INSIGHT",
  title: "India’s GST Revenue Climbs 27.2% Year-on-Year to ₹2.16 Lakh Crore in November 2026",
  description:
    "Provisional Ministry of Finance figures show domestic and import collections accelerating alongside exporter refunds.",
  date: "1 Dec 2026",
  dateIso: "2026-12-01",
  category: "GST & Indirect Tax",
  image: "/images/insights/featured-tax.webp",
  imageAlt: "Golden-hour architectural glass building representing regulatory perspectives",
  href: "/news",
};

const FALLBACK_LATEST_INSIGHTS: LatestInsightCard[] = [
  {
    id: "gst-dec-2026",
    category: "GST & INDIRECT TAX",
    title: "December 2026 GST Compliance Shift: Automated Cancellation & RFD-01",
    image: "/images/insights/business-advisory.webp",
    imageAlt: "Ascending stacks of gold coins with a green sprout",
    href: "/news",
  },
  {
    id: "rcm-einvoice",
    category: "REGULATORY",
    title: "Mandatory E-Invoicing for RCM Self-Invoices From Jan 1, 2027",
    image: "/images/insights/regulatory-gavel.webp",
    imageAlt: "Wooden legal gavel on slate desk",
    href: "/news",
  },
  {
    id: "icai-guides",
    category: "ICAI UPDATES",
    title: "ICAI Technical Guides for GSTR-9 & GSTR-9C and GSTR-3B Feedback",
    image: "/images/insights/taxation-itr.webp",
    imageAlt: "Tax compliance documents with fountain pen and calculator",
    href: "/news",
  },
];

interface NewsInsightsSectionProps {
  featuredInsight?: HomeFeaturedInsight | null;
  latestInsights?: LatestInsightCard[];
}

export function NewsInsightsSection({
  featuredInsight,
  latestInsights,
}: NewsInsightsSectionProps = {}) {
  const featuredData = featuredInsight ?? FALLBACK_FEATURED_INSIGHT;
  const latestCards =
    latestInsights && latestInsights.length > 0
      ? latestInsights
      : FALLBACK_LATEST_INSIGHTS;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const virtualIndexRef = useRef(0);
  const isPausedRef = useRef(false);
  const autoTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const draggedRef = useRef(false);

  const [activeSlide, setActiveSlide] = useState(0);

  const count = latestCards.length;

  const getStepWidth = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 320;
    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;
    if (first && second) {
      return second.offsetLeft - first.offsetLeft;
    }
    return first ? first.offsetWidth + 20 : 320;
  }, []);

  const animateTrackTo = useCallback(
    (targetVirtual: number, instant = false) => {
      const track = trackRef.current;
      if (!track) return;

      const step = getStepWidth();
      const targetX = -targetVirtual * step;

      gsap.killTweensOf(track);

      if (instant) {
        gsap.set(track, { x: targetX });
        return;
      }

      gsap.to(track, {
        x: targetX,
        duration: 0.85,
        ease: "power3.inOut",
        overwrite: "auto",
        onComplete: () => {
          if (targetVirtual >= count) {
            virtualIndexRef.current = targetVirtual % count;
            gsap.set(track, { x: -virtualIndexRef.current * getStepWidth() });
          }
        },
      });
    },
    [count, getStepWidth]
  );

  const stepSlide = useCallback(
    (delta: 1 | -1) => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const next = (virtualIndexRef.current + delta + count) % count;
        virtualIndexRef.current = next;
        setActiveSlide(next);
        animateTrackTo(next, true);
        return;
      }

      if (delta === 1) {
        const next = virtualIndexRef.current + 1;
        virtualIndexRef.current = next;
        setActiveSlide(next % count);
        animateTrackTo(next);
      } else {
        if (virtualIndexRef.current <= 0) {
          animateTrackTo(count, true);
          virtualIndexRef.current = count - 1;
          setActiveSlide(count - 1);
          animateTrackTo(count - 1);
        } else {
          const next = virtualIndexRef.current - 1;
          virtualIndexRef.current = next;
          setActiveSlide(next % count);
          animateTrackTo(next);
        }
      }
    },
    [animateTrackTo, count]
  );

  const restartAutoTimer = useCallback(() => {
    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    autoTimerRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        stepSlide(1);
      }
    }, 4500);
  }, [stepSlide]);

  const handleManualStep = useCallback(
    (delta: 1 | -1) => {
      restartAutoTimer();
      stepSlide(delta);
    },
    [restartAutoTimer, stepSlide]
  );

  const jumpToSlide = useCallback(
    (targetIndex: number) => {
      restartAutoTimer();
      const normalized = ((targetIndex % count) + count) % count;
      virtualIndexRef.current = normalized;
      setActiveSlide(normalized);
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      animateTrackTo(normalized, reduced);
    },
    [animateTrackTo, count, restartAutoTimer]
  );

  /* Keep carousel translation synced cleanly when viewport resizes */
  useEffect(() => {
    const onResize = () => {
      animateTrackTo(virtualIndexRef.current % count, true);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [animateTrackTo, count]);

  /* Auto-advance smooth editorial carousel (respects hover pause & reduced motion) */
  useEffect(() => {
    restartAutoTimer();
    return () => {
      if (autoTimerRef.current) clearInterval(autoTimerRef.current);
    };
  }, [restartAutoTimer]);

  /* Window-level swipe release fallback so drags ending outside viewport still trigger */
  useEffect(() => {
    const onWindowPointerUp = (e: PointerEvent) => {
      const start = pointerStartRef.current;
      if (!start) return;
      pointerStartRef.current = null;
      isPausedRef.current = false;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
        draggedRef.current = true;
        handleManualStep(dx < 0 ? 1 : -1);
      }
    };
    window.addEventListener("pointerup", onWindowPointerUp);
    return () => window.removeEventListener("pointerup", onWindowPointerUp);
  }, [handleManualStep]);

  /* Progressive GSAP ScrollTrigger reveal + featured parallax + gentle ambient curves */
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const isDesktop = window.innerWidth >= 900;

      const eyebrow = section.querySelector<HTMLElement>(".ni__eyebrow");
      const titleLines = gsap.utils.toArray<HTMLElement>(
        ".ni__title-line",
        section
      );
      const subAndBtn = gsap.utils.toArray<HTMLElement>(
        ".ni__intro-follow",
        section
      );
      const featuredMain = section.querySelector<HTMLElement>(
        ".ni-featured__main"
      );
      const featuredStacks = gsap.utils.toArray<HTMLElement>(
        ".ni-featured__stack",
        section
      );
      const latestHead = section.querySelector<HTMLElement>(".ni__latest-label");
      const firstRowCards = gsap.utils
        .toArray<HTMLElement>(".ni-card", section)
        .slice(0, count);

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
          duration: 0.5,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
        });
      }

      if (titleLines.length) {
        tl.from(
          titleLines,
          {
            y: 22,
            opacity: 0,
            duration: 0.62,
            stagger: 0.09,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.3"
        );
      }

      if (subAndBtn.length) {
        tl.from(
          subAndBtn,
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.35"
        );
      }

      if (featuredMain) {
        tl.from(
          featuredMain,
          {
            clipPath: isDesktop
              ? "inset(0 100% 0 0 round 26px)"
              : "inset(0 0 100% 0 round 16px)",
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "clipPath,opacity",
          },
          "-=0.45"
        );
      }

      if (featuredStacks.length && isDesktop) {
        tl.from(
          featuredStacks,
          {
            x: -24,
            opacity: 0,
            duration: 0.72,
            stagger: 0.12,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.55"
        );
      }

      if (latestHead) {
        tl.from(
          latestHead,
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.4"
        );
      }

      if (firstRowCards.length) {
        tl.from(
          firstRowCards,
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
          },
          "-=0.35"
        );
      }

      /* Subtle desktop parallax on featured image */
      const featuredPhoto = section.querySelector<HTMLElement>(
        ".ni-featured__photo"
      );
      if (isDesktop && featuredPhoto) {
        gsap.fromTo(
          featuredPhoto,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      /* Slow decorative golden curve breathing */
      const topWave = section.querySelector<HTMLElement>(".ni__waves-top");
      if (topWave) {
        gsap.to(topWave, {
          x: -14,
          y: 6,
          duration: 8.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    return () => {
      media.revert();
    };
  }, [count]);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    pointerStartRef.current = { x: touch.clientX, y: touch.clientY };
    draggedRef.current = false;
    isPausedRef.current = true;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = pointerStartRef.current;
      const touch = e.changedTouches[0];
      pointerStartRef.current = null;
      isPausedRef.current = false;
      if (!start || !touch) return;

      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
        draggedRef.current = true;
        handleManualStep(dx < 0 ? 1 : -1);
      }
    },
    [handleManualStep]
  );

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    draggedRef.current = false;
    isPausedRef.current = true;
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "touch") return;
      const start = pointerStartRef.current;
      pointerStartRef.current = null;
      isPausedRef.current = false;
      if (!start) return;

      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
        draggedRef.current = true;
        handleManualStep(dx < 0 ? 1 : -1);
      }
    },
    [handleManualStep]
  );

  const handleCardClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (draggedRef.current) {
      e.preventDefault();
      draggedRef.current = false;
    }
  }, []);

  const duplicatedCards = [...latestCards, ...latestCards];

  return (
    <section
      className="ni"
      id="insights"
      ref={sectionRef}
      aria-labelledby="insights-title"
    >
      {/* Decorative upper champagne-gold architectural waves */}
      <div className="ni__bg" aria-hidden="true">
        <svg
          className="ni__waves-top"
          viewBox="0 0 1100 180"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,18 C280,104 620,164 1100,48"
            stroke="rgba(201, 154, 67, 0.28)"
            strokeWidth="1.2"
          />
          <path
            d="M60,0 C340,94 670,178 1100,72"
            stroke="rgba(201, 154, 67, 0.19)"
            strokeWidth="1"
          />
          <path
            d="M140,0 C410,84 720,192 1100,98"
            stroke="rgba(201, 154, 67, 0.12)"
            strokeWidth="1"
          />
        </svg>

        {/* Soft mid-band flowing lines behind Latest Insights carousel */}
        <svg
          className="ni__waves-mid"
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-60,124 C290,26 680,198 1110,82 C1280,38 1390,52 1500,92"
            stroke="rgba(201, 154, 67, 0.25)"
            strokeWidth="1.2"
          />
          <path
            d="M-60,152 C320,46 710,218 1140,104 C1310,60 1410,76 1500,118"
            stroke="rgba(201, 154, 67, 0.16)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container ni__container">
        {/* Top Row: Left Editorial Intro + Right Featured Insight with Layered Stacked Cards */}
        <div className="ni__hero">
          <div className="ni__intro">
            <p className="ni__eyebrow">
              <span className="ni__eyebrow-line" aria-hidden="true" />
              NEWS &amp; INSIGHTS
            </p>

            <h2 className="ni__heading" id="insights-title">
              <span className="ni__title-line">Ideas, updates and</span>
              <span className="ni__title-line">perspectives that</span>
              <span className="ni__title-line">
                <em className="ni__heading-em">matter.</em>
              </span>
            </h2>

            <p className="ni__sub ni__intro-follow">
              Thought leadership, regulatory updates and practical insights from
              the VRA Associates team.
            </p>

            <Link
              href="/news"
              className="ni__all-btn ni__desktop-cta ni__intro-follow"
            >
              <span>View All Insights</span>
              <span className="ni__all-btn-circle" aria-hidden="true">
                <ArrowRight size={15} strokeWidth={1.9} />
              </span>
            </Link>
          </div>

          {/* Right Dominant Featured Card + Stacked Behind Layers */}
          <div className="ni-featured">
            {/* Decorative outer gold accent curve behind top-left */}
            <div className="ni-featured__outline" aria-hidden="true" />

            {/* Stacked Editorial Card Layer 2 (Taxation Preview Edge) */}
            <div
              className="ni-featured__stack ni-featured__stack--2"
              aria-hidden="true"
            >
              <Image
                src="/images/insights/taxation-itr.webp"
                alt=""
                fill
                sizes="30vw"
                className="ni-featured__stack-img"
              />
            </div>

            {/* Stacked Editorial Card Layer 1 (Regulatory Preview Edge) */}
            <div
              className="ni-featured__stack ni-featured__stack--1"
              aria-hidden="true"
            >
              <Image
                src="/images/insights/regulatory-gavel.webp"
                alt=""
                fill
                sizes="32vw"
                className="ni-featured__stack-img"
              />
            </div>

            {/* Primary Featured Article Card */}
            <Link
              href={featuredData.href}
              className="ni-featured__main"
              aria-label={`Featured Insight: ${featuredData.title}`}
            >
              <div className="ni-featured__media" aria-hidden="true">
                <Image
                  src={featuredData.image}
                  alt={featuredData.imageAlt}
                  fill
                  priority
                  unoptimized={featuredData.image.startsWith("/api/uploads/")}
                  sizes="(max-width: 899px) 100vw, 48vw"
                  className="ni-featured__photo"
                />
                <div className="ni-featured__scrim" />
                <div className="ni-featured__gold-rim" />
              </div>

              <div className="ni-featured__content">
                <span className="ni-featured__badge">
                  <Star size={10} fill="currentColor" aria-hidden="true" />
                  <span>{featuredData.badge}</span>
                </span>

                <h3 className="ni-featured__title">
                  {featuredData.title}
                </h3>

                <p className="ni-featured__desc">
                  {featuredData.description}
                </p>

                <div className="ni-featured__foot">
                  <div className="ni-featured__meta">
                    <span className="ni-featured__date">
                      <Calendar size={14} strokeWidth={1.7} aria-hidden="true" />
                      <time dateTime={featuredData.dateIso}>{featuredData.date}</time>
                    </span>
                    <span className="ni-featured__meta-sep" aria-hidden="true" />
                    <span className="ni-featured__cat">
                      {featuredData.category}
                    </span>
                  </div>

                  <span className="ni-featured__arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={1.85} />
                  </span>
                </div>
              </div>
            </Link>

            {/* Mobile Featured Indicator Strip (matches phone reference) */}
            <div className="ni__mobile-featured-dots" aria-hidden="true">
              <span className="ni__dot is-active" />
              <span className="ni__dot" />
              <span className="ni__dot" />
            </div>
          </div>
        </div>

        {/* Lower Band: LATEST INSIGHTS Movable Editorial Carousel */}
        <div
          className="ni__latest"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
        >
          <div className="ni__latest-head">
            <div className="ni__latest-label">
              <span className="ni__latest-line" aria-hidden="true" />
              <h3 className="ni__latest-heading">
                LATEST <br className="ni__latest-br" />
                INSIGHTS
              </h3>
            </div>

            <div className="ni__mobile-arrows" aria-label="Latest insights carousel controls">
              <button
                type="button"
                className="ni__ctrl-btn ni__ctrl-btn--mobile"
                onClick={() => handleManualStep(-1)}
                aria-label="Previous insight card"
              >
                <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="ni__ctrl-btn ni__ctrl-btn--mobile"
                onClick={() => handleManualStep(1)}
                aria-label="Next insight card"
              >
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="ni-carousel__viewport"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onDragStart={(e) => e.preventDefault()}
            onPointerCancel={() => {
              pointerStartRef.current = null;
              isPausedRef.current = false;
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Latest insights articles"
          >
            <div className="ni-carousel__track" ref={trackRef}>
              {duplicatedCards.map((item, idx) => {
                const isClone = idx >= count;
                return (
                  <Link
                    key={`${item.id}-${idx}`}
                    href={item.href}
                    className="ni-card"
                    draggable={false}
                    tabIndex={isClone ? -1 : undefined}
                    aria-hidden={isClone || undefined}
                    aria-label={
                      isClone ? undefined : `${item.category}: ${item.title}`
                    }
                    onClick={handleCardClick}
                  >
                    <div className="ni-card__inner">
                      <div className="ni-card__thumb">
                        <Image
                          src={item.image}
                          alt={isClone ? "" : item.imageAlt}
                          fill
                          unoptimized={item.image.startsWith("/api/uploads/")}
                          draggable={false}
                          sizes="(max-width: 899px) 92px, 110px"
                          className="ni-card__photo"
                        />
                      </div>

                      <div className="ni-card__body">
                        <span className="ni-card__cat">{item.category}</span>
                        <h4 className="ni-card__title">{item.title}</h4>
                        <span className="ni-card__arrow" aria-hidden="true">
                          <ArrowRight size={14} strokeWidth={1.85} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Pagination Dots */}
        <div
          className="ni__pagination"
          role="tablist"
          aria-label="Insights slides"
        >
          {latestCards.map((item, idx) => {
            const active = activeSlide === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show insight ${idx + 1}: ${item.title}`}
                className={`ni__dot-btn ${active ? "is-active" : ""}`}
                onClick={() => jumpToSlide(idx)}
              />
            );
          })}
        </div>

        {/* Mobile Bottom View All Insights Button (exact mobile reference) */}
        <Link href="/news" className="ni__all-btn ni__mobile-cta">
          <span>View All Insights</span>
          <span className="ni__all-btn-circle" aria-hidden="true">
            <ArrowRight size={15} strokeWidth={1.9} />
          </span>
        </Link>
      </div>

      {/* Desktop Bottom Curved Midnight-Navy Transition + Prev/Next Controls */}
      <div className="ni__bottom-band">
        <svg
          className="ni__bottom-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="niBottomGoldRim"
              x1="0%"
              y1="50%"
              x2="100%"
              y2="50%"
            >
              <stop offset="0%" stopColor="rgba(214, 166, 75, 0.35)" />
              <stop offset="48%" stopColor="#E0B760" />
              <stop offset="78%" stopColor="#F5D384" />
              <stop offset="100%" stopColor="rgba(214, 166, 75, 0.35)" />
            </linearGradient>
          </defs>
          <path
            d="M0,18 C320,96 710,118 1060,44 C1230,10 1355,6 1440,22 L1440,120 L0,120 Z"
            fill="#0A1A2E"
          />
          <path
            d="M0,18 C320,96 710,118 1060,44 C1230,10 1355,6 1440,22"
            fill="none"
            stroke="url(#niBottomGoldRim)"
            strokeWidth="1.8"
          />
        </svg>

        <div className="container ni__bottom-controls-wrap">
          <div
            className="ni__desktop-arrows"
            aria-label="Latest insights carousel navigation"
          >
            <button
              type="button"
              className="ni__ctrl-btn"
              onClick={() => handleManualStep(-1)}
              aria-label="Previous insight card"
            >
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="ni__ctrl-btn"
              onClick={() => handleManualStep(1)}
              aria-label="Next insight card"
            >
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
