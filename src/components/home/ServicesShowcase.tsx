"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { services, type Service } from "@/data/site";

type TileVariant = "large" | "compact" | "wide";

type ServiceTileProps = {
  service: Service;
  index: number;
  isActive: boolean;
  variant: TileVariant;
  onActivate: (index: number) => void;
};

function ServiceTile({
  service,
  index,
  isActive,
  variant,
  onActivate,
}: ServiceTileProps) {
  const isWide = variant === "wide";
  const isLarge = variant === "large";

  const className = [
    "svc-tile",
    `svc-tile--${variant}`,
    isActive ? "is-active" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      href={`/services/${service.slug}`}
      className={className}
      onMouseEnter={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      aria-label={`${service.number} of 07: ${service.title}. ${service.description} Explore service.`}
      role="listitem"
    >
      {/* Image Container */}
      <div className={isWide ? "svc-tile__img svc-tile__img--wide" : "svc-tile__img"}>
        <Image
          src={service.image}
          alt=""
          fill
          priority={isLarge}
          sizes={
            isLarge
              ? "(max-width: 899px) 100vw, 56vw"
              : isWide
                ? "(max-width: 899px) 96px, 46vw"
                : "(max-width: 899px) 96px, 32vw"
          }
          className="svc-tile__photo"
        />
        <div className="svc-tile__overlay" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="svc-tile__body">
        <div className="svc-tile__main">
          <span className="svc-tile__num">
            {service.number}&thinsp;/&thinsp;07
          </span>

          <h3 className="svc-tile__title">{service.title}</h3>

          <div className="svc-tile__extra">
            <div className="svc-tile__extra-inner">
              <p className="svc-tile__desc">{service.description}</p>
              <span className="svc-tile__explore" aria-hidden="true">
                <span>Explore Service</span>
                <ArrowUpRight size={13} strokeWidth={2.2} />
              </span>
            </div>
          </div>
        </div>

        <span className="svc-tile__arrow" aria-hidden="true">
          <ArrowRight size={14} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}

export function ServicesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── GSAP scroll entrance (desktop & mobile separated, clean cleanup) ── */
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        isDesktop: "(min-width: 900px)",
        isMobile: "(max-width: 899px)",
      },
      (context) => {
        const { motion, isDesktop } = context.conditions ?? {};
        if (!motion) return;

        const headerEl = section.querySelector<HTMLElement>(".svc__header");
        const tileEls = gsap.utils.toArray<HTMLElement>(".svc-tile", section);

        if (headerEl) {
          gsap.fromTo(
            headerEl,
            { autoAlpha: 0, y: isDesktop ? 26 : 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: headerEl,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (tileEls.length > 0) {
          gsap.fromTo(
            tileEls,
            { autoAlpha: 0, y: isDesktop ? 28 : 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: isDesktop ? 0.75 : 0.55,
              stagger: isDesktop ? 0.065 : 0.045,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: ".svc__gallery",
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      }
    );

    return () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      media.revert();
    };
  }, []);

  /* ── Pointer-fine hover + keyboard focus expansion ── */
  const handleActivate = useCallback((index: number) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 899px)").matches
    ) {
      return;
    }
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setActiveIndex(index);
  }, []);

  const handleGalleryLeave = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 899px)").matches
    ) {
      return;
    }
    leaveTimerRef.current = setTimeout(() => {
      setActiveIndex(0);
    }, 100);
  }, []);

  const handleGalleryBlur = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setActiveIndex(0);
      }
    },
    []
  );

  const row1 = services.slice(0, 3);
  const row2 = services.slice(3, 6);
  const row3 = services.slice(6, 7);

  return (
    <section
      className="svc"
      id="services"
      ref={sectionRef}
      aria-labelledby="svc-title"
    >
      {/* Architectural ambient background */}
      <div className="svc__bg" aria-hidden="true">
        <div className="svc__glow" />
        <div className="svc__streaks" />
        <div className="svc__grain" />
      </div>

      {/* Introductory Header */}
      <div className="container svc__header">
        <div className="svc__header-left">
          <p className="svc__eyebrow">
            <span className="svc__eyebrow-line" aria-hidden="true" />
            OUR EXPERTISE&nbsp;/&nbsp;07 DISCIPLINES
          </p>
          <h2 className="svc__heading" id="svc-title">
            Seven disciplines.{" "}
            <br className="svc__heading-break" />
            One vision for{" "}
            <em className="svc__heading-em">your business.</em>
          </h2>
        </div>

        <div className="svc__header-right">
          <p className="svc__sub">
            Accounting, taxation, audit and advisory expertise across your
            business journey, from setup to long-term growth.
          </p>
          <Link href="/services" className="svc__explore-btn">
            <span>Explore All Services</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Asymmetric 7-Service Gallery */}
      <div
        className="container svc__gallery"
        onMouseLeave={handleGalleryLeave}
        onBlur={handleGalleryBlur}
        role="list"
        aria-label="Our seven core disciplines"
      >
        {/* Row 1: 01 featured large + 02 & 03 compact */}
        <div className="svc__row svc__row--1">
          {row1.map((service, offset) => (
            <ServiceTile
              key={service.slug}
              service={service}
              index={offset}
              isActive={activeIndex === offset}
              variant={offset === 0 ? "large" : "compact"}
              onActivate={handleActivate}
            />
          ))}
        </div>

        {/* Row 2: 04, 05, 06 compact */}
        <div className="svc__row svc__row--2">
          {row2.map((service, offset) => {
            const index = offset + 3;
            return (
              <ServiceTile
                key={service.slug}
                service={service}
                index={index}
                isActive={activeIndex === index}
                variant="compact"
                onActivate={handleActivate}
              />
            );
          })}
        </div>

        {/* Row 3: 07 wide horizontal */}
        <div className="svc__row svc__row--3">
          {row3.map((service, offset) => {
            const index = offset + 6;
            return (
              <ServiceTile
                key={service.slug}
                service={service}
                index={index}
                isActive={activeIndex === index}
                variant="wide"
                onActivate={handleActivate}
              />
            );
          })}
        </div>
      </div>

      {/* Mobile bottom discipline indicator strip matching reference */}
      <div className="container svc__mobile-meter" aria-hidden="true">
        {services.map((service, idx) => (
          <span
            key={service.slug}
            className={idx === 0 ? "svc__meter-dot is-active" : "svc__meter-dot"}
          />
        ))}
      </div>
    </section>
  );
}
