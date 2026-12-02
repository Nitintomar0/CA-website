"use client";

import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type ComponentType, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { aboutLinks, firm, headOffices, services } from "@/data/site";

type AccordionGroupId = "explore" | "firm" | "expertise" | "locations";

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

type SocialItem = {
  id: "linkedin" | "youtube" | "instagram";
  label: string;
  href: string | null;
  Icon: ComponentType;
};

// Reuses the existing approved glass corporate architecture asset from headOffices[0].
const ARCHITECTURAL_BG_IMAGE = headOffices[0].image;

// Exact DOWN -> CENTER MorphSVG path specs from reference animation.
const MORPH_DOWN_PATH =
  "M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3V683H0V-0.3z";
const MORPH_CENTER_PATH =
  "M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3V683H0V-0.3z";

const MORPH_CREST_DOWN = "M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3";
const MORPH_CREST_CENTER = "M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "News & Insights", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

const socialAccounts: SocialItem[] = [
  {
    id: "linkedin",
    label: "VRA Associates on LinkedIn",
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || null,
    Icon: LinkedInIcon,
  },
  {
    id: "youtube",
    label: "VRA Associates on YouTube",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() || null,
    Icon: YouTubeIcon,
  },
  {
    id: "instagram",
    label: "VRA Associates on Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || null,
    Icon: InstagramIcon,
  },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const morphSvgRef = useRef<SVGSVGElement>(null);
  const morphPathRef = useRef<SVGPathElement>(null);
  const morphCrestRef = useRef<SVGPathElement>(null);

  const [openGroups, setOpenGroups] = useState<Record<AccordionGroupId, boolean>>({
    explore: false,
    firm: false,
    expertise: false,
    locations: false,
  });

  const currentYear = 2026;

  const toggleGroup = useCallback((groupId: AccordionGroupId) => {
    setOpenGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  }, []);

  const handleBackToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    const morphSvg = morphSvgRef.current;
    const morphPath = morphPathRef.current;
    const morphCrest = morphCrestRef.current;
    if (!footer) return;

    const hasMorphPlugin = Boolean(MorphSVGPlugin);
    if (hasMorphPlugin) {
      gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);
    } else {
      gsap.registerPlugin(ScrollTrigger);
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Velocity-responsive MorphSVG footer bounce (triggers once per entry).
        let bounceCompleted = false;

        if (morphPath && morphCrest) {
          gsap.set(morphPath, { attr: { d: MORPH_DOWN_PATH } });
          gsap.set(morphCrest, { attr: { d: MORPH_CREST_DOWN } });

          const runBounce = (rawVelocity: number) => {
            if (bounceCompleted) return;
            bounceCompleted = true;

            const normalizedVel = gsap.utils.clamp(
              0,
              1,
              Math.abs(rawVelocity) / 2200
            );
            const amplitude = Number((0.58 + normalizedVel * 0.48).toFixed(2));
            const period = Number((0.58 - normalizedVel * 0.16).toFixed(2));
            const duration = Number((1.55 + normalizedVel * 0.35).toFixed(2));
            const elasticEase = `elastic.out(${amplitude}, ${period})`;

            if (hasMorphPlugin) {
              gsap.to(morphPath, {
                duration,
                morphSVG: MORPH_CENTER_PATH,
                ease: elasticEase,
                overwrite: "auto",
              });
              gsap.to(morphCrest, {
                duration,
                morphSVG: MORPH_CREST_CENTER,
                ease: elasticEase,
                overwrite: "auto",
              });
            } else {
              gsap.set(morphPath, { attr: { d: MORPH_CENTER_PATH } });
              gsap.set(morphCrest, { attr: { d: MORPH_CREST_CENTER } });
              if (morphSvg) {
                gsap.fromTo(
                  morphSvg,
                  { scaleY: 0.94, transformOrigin: "50% 100%" },
                  {
                    scaleY: 1,
                    duration,
                    ease: elasticEase,
                    clearProps: "transform",
                  }
                );
              }
            }
          };

          ScrollTrigger.create({
            trigger: footer,
            start: "top 95%",
            once: true,
            onEnter: (self) => runBounce(self.getVelocity()),
          });
        }

        // 2. Refined staggered footer entrance sequence.
        const archLayer = footer.querySelector<HTMLElement>(".vra-footer__arch");
        const topWaves = footer.querySelector<HTMLElement>(
          ".vra-footer__waves--top"
        );
        const logo = footer.querySelector<HTMLElement>(".vra-footer__logo");
        const desc = footer.querySelector<HTMLElement>(".vra-footer__desc");
        const descriptor = footer.querySelector<HTMLElement>(
          ".vra-footer__descriptor"
        );
        const columns = gsap.utils.toArray<HTMLElement>(
          ".vra-footer__col",
          footer
        );
        const expertiseLinks = gsap.utils.toArray<HTMLElement>(
          ".vra-footer__exp-link",
          footer
        );
        const offices = gsap.utils.toArray<HTMLElement>(
          ".vra-footer__office",
          footer
        );
        const socials = gsap.utils.toArray<HTMLElement>(
          ".vra-footer__social-btn",
          footer
        );
        const legalBar = footer.querySelector<HTMLElement>(
          ".vra-footer__bottom-bar"
        );
        const topBtn = footer.querySelector<HTMLElement>(
          ".vra-footer__top-btn"
        );

        const isDesktop = window.innerWidth >= 900;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: "top 92%",
            once: true,
          },
        });

        if (archLayer || topWaves) {
          tl.from(
            [archLayer, topWaves].filter(Boolean),
            {
              opacity: 0,
              duration: 0.65,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity",
            },
            0
          );
        }

        if (logo) {
          tl.from(
            logo,
            {
              y: 14,
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.08
          );
        }

        if (desc || descriptor) {
          tl.from(
            [desc, descriptor].filter(Boolean),
            {
              y: 12,
              opacity: 0,
              duration: 0.48,
              stagger: 0.06,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.16
          );
        }

        if (columns.length) {
          tl.from(
            columns,
            {
              y: 14,
              opacity: 0,
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.22
          );
        }

        if (isDesktop && expertiseLinks.length) {
          tl.from(
            expertiseLinks,
            {
              x: -6,
              opacity: 0,
              duration: 0.36,
              stagger: 0.035,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.3
          );
        }

        if (isDesktop && offices.length) {
          tl.from(
            offices,
            {
              y: 10,
              opacity: 0,
              duration: 0.44,
              stagger: 0.08,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.34
          );
        }

        if (socials.length) {
          tl.from(
            socials,
            {
              scale: 0.86,
              y: 8,
              opacity: 0,
              duration: 0.45,
              stagger: 0.06,
              ease: "back.out(1.4)",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.28
          );
        }

        if (legalBar) {
          tl.from(
            legalBar,
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.4
          );
        }

        if (topBtn) {
          tl.from(
            topBtn,
            {
              scale: 0.88,
              opacity: 0,
              duration: 0.45,
              ease: "back.out(1.4)",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.44
          );
        }
      });
    }, footer);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <footer className="vra-footer" id="site-footer" ref={footerRef}>
      {/* Upper subtle architectural glass backdrop */}
      <div className="vra-footer__arch" aria-hidden="true">
        <div className="vra-footer__arch-photo-wrap">
          <Image
            src={ARCHITECTURAL_BG_IMAGE}
            alt=""
            fill
            sizes="100vw"
            className="vra-footer__arch-photo"
          />
        </div>
        <div className="vra-footer__arch-scrim" />
      </div>

      {/* MorphSVG responsive navy stage & morphing upper horizon bounce shape */}
      <svg
        ref={morphSvgRef}
        className="vra-footer__morph-svg"
        viewBox="0 0 2278 683"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="vraFooterMorphNavy"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#071727" />
            <stop offset="62%" stopColor="#09192B" />
            <stop offset="100%" stopColor="#0D1B2B" />
          </linearGradient>
          <linearGradient
            id="vraFooterMorphCrest"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="rgba(214, 166, 75, 0.08)" />
            <stop offset="50%" stopColor="rgba(240, 195, 106, 0.42)" />
            <stop offset="100%" stopColor="rgba(214, 166, 75, 0.1)" />
          </linearGradient>
        </defs>
        <path
          ref={morphPathRef}
          id="vra-footer-morph-path"
          d={MORPH_CENTER_PATH}
          fill="url(#vraFooterMorphNavy)"
        />
        <path
          ref={morphCrestRef}
          id="vra-footer-morph-crest"
          d={MORPH_CREST_CENTER}
          fill="none"
          stroke="url(#vraFooterMorphCrest)"
          strokeWidth="2"
        />
      </svg>

      {/* Upper champagne-gold architectural flowing waves */}
      <svg
        className="vra-footer__waves vra-footer__waves--top"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vraTopWaveGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(214, 166, 75, 0.18)" />
            <stop offset="32%" stopColor="#F0C36A" />
            <stop offset="58%" stopColor="#FCE09B" />
            <stop offset="86%" stopColor="#D6A64B" />
            <stop offset="100%" stopColor="rgba(214, 166, 75, 0.18)" />
          </linearGradient>
          <filter id="vraWaveSoftGlow" x="-5%" y="-25%" width="110%" height="150%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M-20,66 C260,54 520,188 850,184 C1120,180 1290,118 1460,54"
          stroke="url(#vraTopWaveGlow)"
          strokeWidth="1.8"
          filter="url(#vraWaveSoftGlow)"
        />
        <path
          d="M-20,52 C240,76 500,194 845,188 C1135,182 1300,104 1460,36"
          stroke="rgba(214, 166, 75, 0.42)"
          strokeWidth="1.05"
        />
        <path
          d="M-20,96 C230,28 510,174 865,176 C1140,178 1315,126 1460,72"
          stroke="rgba(214, 166, 75, 0.28)"
          strokeWidth="0.95"
        />
        <path
          d="M-20,126 C210,18 485,156 875,168 C1145,175 1320,136 1460,90"
          stroke="rgba(214, 166, 75, 0.18)"
          strokeWidth="0.85"
        />
        <path
          d="M-20,152 C190,8 465,138 890,158 C1155,170 1330,148 1460,108"
          stroke="rgba(214, 166, 75, 0.11)"
          strokeWidth="0.75"
        />
      </svg>

      {/* Main Content Container */}
      <div className="container vra-footer__inner">
        <div className="vra-footer__grid">
          {/* Column 1: VRA Associates Brand & Social */}
          <div className="vra-footer__brand">
            <Link
              href="/"
              className="vra-footer__logo"
              aria-label="VRA Associates homepage"
            >
              <Image
                src={firm.logo}
                alt="VRA Associates — Chartered Accountants"
                width={1898}
                height={829}
              />
            </Link>

            <p className="vra-footer__desc">
              Accounting, taxation, assurance and business advisory shaped
              around clearer decisions and lasting relationships.
            </p>

            <span className="vra-footer__descriptor">
              <span className="vra-footer__descriptor-line" aria-hidden="true" />
              CHARTERED ACCOUNTANTS · TAXATION · ADVISORY
            </span>

            <div className="vra-footer__socials" aria-label="Social media profiles">
              {socialAccounts.map(({ id, label, href, Icon }) =>
                href ? (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="vra-footer__social-btn"
                  >
                    <Icon />
                  </a>
                ) : (
                  <button
                    key={id}
                    type="button"
                    aria-label={`${label} (link pending verification)`}
                    aria-disabled="true"
                    title={`${label} — link pending verification`}
                    className="vra-footer__social-btn vra-footer__social-btn--pending"
                  >
                    <Icon />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Column 2: EXPLORE */}
          <div
            className={`vra-footer__col ${
              openGroups.explore ? "is-open" : ""
            }`}
          >
            <h2 className="vra-footer__col-heading">EXPLORE</h2>
            <button
              type="button"
              className="vra-footer__acc-trigger"
              aria-expanded={openGroups.explore}
              aria-controls="footer-panel-explore"
              onClick={() => toggleGroup("explore")}
            >
              <span>EXPLORE</span>
              <ChevronDown size={17} strokeWidth={1.7} aria-hidden="true" />
            </button>

            <div className="vra-footer__panel" id="footer-panel-explore">
              <nav className="vra-footer__nav" aria-label="Explore links">
                {exploreLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="vra-footer__link"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Column 3: THE FIRM */}
          <div
            className={`vra-footer__col ${openGroups.firm ? "is-open" : ""}`}
          >
            <h2 className="vra-footer__col-heading">THE FIRM</h2>
            <button
              type="button"
              className="vra-footer__acc-trigger"
              aria-expanded={openGroups.firm}
              aria-controls="footer-panel-firm"
              onClick={() => toggleGroup("firm")}
            >
              <span>THE FIRM</span>
              <ChevronDown size={17} strokeWidth={1.7} aria-hidden="true" />
            </button>

            <div className="vra-footer__panel" id="footer-panel-firm">
              <nav className="vra-footer__nav" aria-label="The Firm links">
                {aboutLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="vra-footer__link"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Column 4: OUR EXPERTISE (all 7 existing services) */}
          <div
            className={`vra-footer__col vra-footer__col--expertise ${
              openGroups.expertise ? "is-open" : ""
            }`}
          >
            <h2 className="vra-footer__col-heading">OUR EXPERTISE</h2>
            <button
              type="button"
              className="vra-footer__acc-trigger"
              aria-expanded={openGroups.expertise}
              aria-controls="footer-panel-expertise"
              onClick={() => toggleGroup("expertise")}
            >
              <span>OUR EXPERTISE</span>
              <ChevronDown size={17} strokeWidth={1.7} aria-hidden="true" />
            </button>

            <div className="vra-footer__panel" id="footer-panel-expertise">
              <nav className="vra-footer__nav" aria-label="Our Expertise links">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="vra-footer__link vra-footer__exp-link"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Column 5: OUR LOCATIONS (Noida & Greater Noida West) */}
          <div
            className={`vra-footer__col vra-footer__col--locations ${
              openGroups.locations ? "is-open" : ""
            }`}
          >
            <h2 className="vra-footer__col-heading">OUR LOCATIONS</h2>
            <button
              type="button"
              className="vra-footer__acc-trigger"
              aria-expanded={openGroups.locations}
              aria-controls="footer-panel-locations"
              onClick={() => toggleGroup("locations")}
            >
              <span>OUR LOCATIONS</span>
              <ChevronDown size={17} strokeWidth={1.7} aria-hidden="true" />
            </button>

            <div className="vra-footer__panel" id="footer-panel-locations">
              <div className="vra-footer__offices">
                {headOffices.map((office) => {
                  const cityName = office.label.replace("Head Office — ", "");
                  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`;

                  return (
                    <a
                      key={office.label}
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vra-footer__office"
                      aria-label={`${cityName} office — view address on Google Maps`}
                    >
                      <span className="vra-footer__office-title">
                        <MapPin
                          size={15}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <strong>{cityName}</strong>
                      </span>
                      <span className="vra-footer__office-addr">
                        {office.address}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Legal Links & Circular Back-to-Top */}
        <div className="vra-footer__bottom">
          <div className="vra-footer__bottom-bar">
            <p className="vra-footer__copy">
              VRA Associates ©{" "}
              <span suppressHydrationWarning>{currentYear}</span>. All Rights
              Reserved.
            </p>

            <nav className="vra-footer__legal" aria-label="Legal navigation">
              <Link href="/privacy">Privacy Policy</Link>
              <span className="vra-footer__legal-sep" aria-hidden="true">
                |
              </span>
              <Link href="/disclaimer">Disclaimer</Link>
            </nav>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="vra-footer__top-btn"
          >
            <ArrowUp size={16} strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lower champagne-gold architectural wave accents */}
      <svg
        className="vra-footer__waves vra-footer__waves--bottom"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="vraBottomWaveGlow"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="rgba(214, 166, 75, 0.14)" />
            <stop offset="28%" stopColor="#FCE09B" />
            <stop offset="56%" stopColor="#D6A64B" />
            <stop offset="100%" stopColor="rgba(214, 166, 75, 0.12)" />
          </linearGradient>
        </defs>
        <path
          d="M-20,38 C230,94 460,108 770,74 C1060,42 1265,62 1460,92"
          stroke="url(#vraBottomWaveGlow)"
          strokeWidth="1.6"
        />
        <path
          d="M-20,56 C250,104 480,114 785,84 C1070,54 1275,70 1460,102"
          stroke="rgba(214, 166, 75, 0.34)"
          strokeWidth="1"
        />
        <path
          d="M-20,76 C265,112 500,118 810,94 C1095,70 1290,84 1460,112"
          stroke="rgba(214, 166, 75, 0.2)"
          strokeWidth="0.85"
        />
      </svg>
    </footer>
  );
}
