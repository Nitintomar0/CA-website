"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  ChartNoAxesCombined,
  CheckCircle2,
  Compass,
  Eye,
  Landmark,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { CareerApplicationForm } from "./CareerApplicationForm";
import "./CareersPage.css";

const HERO_WORKPLACE_IMAGE =
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=88";

const CULTURE_PRIMARY_IMAGE =
  "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=86";

const CULTURE_DOCUMENT_IMAGE =
  "/images/services/01_accounting_financial_services.webp";

const CULTURE_SPACE_IMAGE =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85";

const CTA_ARCH_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85";

const journeyStages = [
  {
    number: "01",
    title: "Learn",
    description: "Build a strong foundation through continuous guidance.",
    Icon: BookOpen,
  },
  {
    number: "02",
    title: "Collaborate",
    description:
      "Work alongside experienced professionals and diverse teams.",
    Icon: Users,
  },
  {
    number: "03",
    title: "Contribute",
    description: "Take ownership and add real value to client work.",
    Icon: Compass,
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Develop your expertise and evolve your professional journey.",
    Icon: TrendingUp,
  },
] as const;

const disciplineTiles = [
  {
    number: "01",
    title: "Accounting & Bookkeeping",
    formValue: "Accounting & Bookkeeping",
    description:
      "Accurate records, financial reporting and the foundations of sound business decisions.",
    span: "wide" as const,
    Icon: Calculator,
  },
  {
    number: "02",
    title: "Direct Tax Advisory",
    formValue: "Direct Tax Advisory",
    description: "Tax analysis, planning and responsible compliance work.",
    span: "narrow" as const,
    Icon: Landmark,
  },
  {
    number: "03",
    title: "GST & Indirect Tax",
    formValue: "GST & Indirect Tax",
    description:
      "Indirect-tax requirements, documentation and practical advisory.",
    span: "narrow" as const,
    Icon: Scale,
  },
  {
    number: "04",
    title: "Audit & Assurance",
    formValue: "Audit & Assurance",
    description:
      "Financial review, evidence, process and professional judgement.",
    span: "wide" as const,
    Icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Risk & Business Advisory",
    formValue: "Risk & Business Advisory",
    description:
      "Structured thinking around business decisions, opportunities and risks.",
    span: "wide" as const,
    Icon: ChartNoAxesCombined,
  },
  {
    number: "06",
    title: "Corporate & Secretarial Compliance",
    formValue: "Corporate & Secretarial Compliance",
    description:
      "Corporate governance, documentation and statutory responsibilities.",
    span: "narrow" as const,
    Icon: BriefcaseBusiness,
  },
] as const;

const valuedQualities = [
  {
    title: "Curiosity",
    description: "A willingness to understand, learn and explore.",
    Icon: Sparkles,
  },
  {
    title: "Integrity",
    description: "Doing what is right, always.",
    Icon: Shield,
  },
  {
    title: "Precision",
    description:
      "Attention to detail and a commitment to high standards.",
    Icon: Target,
  },
  {
    title: "Perspective",
    description:
      "The ability to see the bigger picture and think with clarity.",
    Icon: Eye,
  },
] as const;

export function CareersPageClient() {
  const pageRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [selectedArea, setSelectedArea] = useState<string>("");
  const [selectionVersion, setSelectionVersion] = useState<number>(0);

  const scrollToTarget = useCallback((selector: string, focusSelector?: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (focusSelector) {
      window.setTimeout(() => {
        const focusEl = document.querySelector<HTMLElement>(focusSelector);
        focusEl?.focus({ preventScroll: true });
      }, 520);
    }
  }, []);

  const handleSelectDiscipline = useCallback(
    (formValue: string) => {
      setSelectedArea(formValue);
      setSelectionVersion((prev) => prev + 1);
      scrollToTarget("#career-application", "#career-area");
    },
    [scrollToTarget]
  );

  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const hasSplitText = Boolean(SplitText);
    if (hasSplitText) {
      gsap.registerPlugin(ScrollTrigger, SplitText);
    } else {
      gsap.registerPlugin(ScrollTrigger);
    }

    const mm = gsap.matchMedia();
    const createdSplits: SplitText[] = [];

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isDesktop = window.innerWidth >= 900;

        // A & B. Cinematic Hero Entrance + SplitText lines & gold accent
        const heroEyebrow = root.querySelector<HTMLElement>(".vcr-hero__eyebrow");
        const heroTitle = root.querySelector<HTMLElement>(".vcr-hero__title");
        const heroGoldWords = gsap.utils.toArray<HTMLElement>(
          ".vcr-hero__title em",
          root
        );
        const heroCopy = root.querySelector<HTMLElement>(".vcr-hero__copy");
        const heroActions = root.querySelector<HTMLElement>(
          ".vcr-hero__actions"
        );
        const heroVisual = root.querySelector<HTMLElement>(".vcr-hero__visual");
        const heroImg = root.querySelector<HTMLElement>(".vcr-hero__photo");
        const heroArchLines = gsap.utils.toArray<SVGPathElement>(
          ".vcr-hero__arch-svg path",
          root
        );

        const heroTl = gsap.timeline({ delay: 0.06 });

        if (heroEyebrow) {
          heroTl.from(
            heroEyebrow,
            {
              y: 12,
              opacity: 0,
              duration: 0.48,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0
          );
        }

        if (heroTitle) {
          if (hasSplitText) {
            let heroRevealed = false;
            const heroSplit = SplitText.create(heroTitle, {
              type: "lines",
              mask: "lines",
              linesClass: "vcr-split-line",
              aria: "auto",
              autoSplit: true,
              onSplit(self) {
                if (heroRevealed) return;
                heroRevealed = true;
                gsap.from(self.lines, {
                  yPercent: 108,
                  opacity: 0,
                  duration: 0.82,
                  stagger: 0.09,
                  ease: "power3.out",
                  delay: 0.1,
                  clearProps: "opacity,transform",
                });
              },
            });
            createdSplits.push(heroSplit);
          } else {
            heroTl.from(
              heroTitle,
              {
                y: 22,
                opacity: 0,
                duration: 0.72,
                ease: "power3.out",
                clearProps: "opacity,transform",
              },
              0.08
            );
          }
        }

        if (heroGoldWords.length) {
          heroTl.from(
            heroGoldWords,
            {
              opacity: 0.25,
              y: 4,
              duration: 0.65,
              stagger: 0.14,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.34
          );
        }

        if (heroCopy) {
          heroTl.from(
            heroCopy,
            {
              y: 16,
              opacity: 0,
              duration: 0.58,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.28
          );
        }

        if (heroActions) {
          heroTl.from(
            heroActions,
            {
              y: 14,
              opacity: 0,
              duration: 0.56,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.38
          );
        }

        if (heroVisual) {
          heroTl.from(
            heroVisual,
            {
              clipPath: "inset(8% 0% 8% 12% round 28px)",
              duration: 1.05,
              ease: "expo.out",
              clearProps: "clipPath",
            },
            0.08
          );
        }

        if (heroImg) {
          heroTl.from(
            heroImg,
            {
              scale: 1.08,
              duration: 1.2,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.08
          );
        }

        if (heroArchLines.length) {
          heroTl.from(
            heroArchLines,
            {
              opacity: 0,
              scaleX: 0.85,
              transformOrigin: "left center",
              duration: 0.9,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.2
          );
        }

        // Below-the-fold SplitText headings
        const sectionHeadings = gsap.utils.toArray<HTMLElement>(
          ".vcr-split-heading",
          root
        );
        sectionHeadings.forEach((heading) => {
          if (hasSplitText) {
            let splitAnimated = false;
            const split = SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              linesClass: "vcr-split-line",
              aria: "auto",
              autoSplit: true,
              onSplit(self) {
                if (splitAnimated) return;
                splitAnimated = true;
                gsap.from(self.lines, {
                  yPercent: 102,
                  opacity: 0,
                  duration: 0.72,
                  stagger: 0.08,
                  ease: "power3.out",
                  immediateRender: false,
                  clearProps: "opacity,transform",
                  scrollTrigger: {
                    trigger: heading,
                    start: "top 90%",
                    once: true,
                  },
                });
              },
            });
            createdSplits.push(split);
          } else {
            gsap.from(heading, {
              y: 22,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              immediateRender: false,
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: heading,
                start: "top 90%",
                once: true,
              },
            });
          }
        });

        // Section 02 Approach panel
        const approachRight = root.querySelector<HTMLElement>(
          ".vcr-approach__right"
        );
        if (approachRight) {
          gsap.from(approachRight, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: approachRight,
              start: "top 88%",
              once: true,
            },
          });
        }

        // Section 03 Career Journey timeline (no pinning)
        const journeyWrap = root.querySelector<HTMLElement>(".vcr-journey");
        const journeyFill = root.querySelector<HTMLElement>(
          ".vcr-journey__track-fill"
        );
        const milestones = gsap.utils.toArray<HTMLElement>(
          ".vcr-milestone",
          root
        );
        if (journeyWrap && milestones.length) {
          const jTl = gsap.timeline({
            scrollTrigger: {
              trigger: journeyWrap,
              start: "top 86%",
              once: true,
            },
          });
          if (journeyFill) {
            jTl.from(journeyFill, {
              scaleX: isDesktop ? 0 : 1,
              scaleY: isDesktop ? 1 : 0,
              transformOrigin: isDesktop ? "left center" : "top center",
              duration: 0.95,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "transform",
            });
          }
          jTl.from(
            milestones,
            {
              y: isDesktop ? 20 : 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.1,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            },
            0.1
          );
        }

        // Section 04 Disciplines staggered reveal
        const discTiles = gsap.utils.toArray<HTMLElement>(".vcr-tile", root);
        if (discTiles.length) {
          gsap.from(discTiles, {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: isDesktop ? 0.08 : 0.06,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".vcr-disciplines__grid",
              start: "top 88%",
              once: true,
            },
          });
        }

        // Section 05 Qualities staggered reveal
        const qualityCards = gsap.utils.toArray<HTMLElement>(
          ".vcr-quality",
          root
        );
        if (qualityCards.length) {
          gsap.from(qualityCards, {
            y: 18,
            opacity: 0,
            duration: 0.56,
            stagger: 0.08,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: ".vcr-qualities__grid",
              start: "top 88%",
              once: true,
            },
          });
        }

        // Section 06 Culture Trio clipped reveal + light desktop parallax
        const cultureFrames = gsap.utils.toArray<HTMLElement>(
          ".vcr-culture__frame",
          root
        );
        if (cultureFrames.length) {
          gsap.from(cultureFrames, {
            clipPath: "inset(0% 0% 14% 0% round 16px)",
            opacity: 0,
            y: 18,
            duration: 0.78,
            stagger: 0.12,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "clipPath,opacity,transform",
            scrollTrigger: {
              trigger: ".vcr-culture__collage",
              start: "top 88%",
              once: true,
            },
          });
        }

        if (isDesktop) {
          const parallaxPhoto = root.querySelector<HTMLElement>(
            ".vcr-culture__frame--primary img"
          );
          if (parallaxPhoto) {
            gsap.fromTo(
              parallaxPhoto,
              { scale: 1.07, yPercent: -3 },
              {
                scale: 1.02,
                yPercent: 3,
                ease: "none",
                scrollTrigger: {
                  trigger: ".vcr-culture__collage",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          }
        }

        // Section 07 Form reveal (per-group so tall mobile form never renders mid-fade)
        const formGroups = gsap.utils.toArray<HTMLElement>(
          ".vcr-form__head, .vcr-form__group",
          root
        );
        formGroups.forEach((group) => {
          gsap.from(group, {
            y: 12,
            opacity: 0,
            duration: 0.44,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: group,
              start: "top 96%",
              once: true,
            },
          });
        });

        // Section 08 Final CTA reveal
        const ctaBtn = root.querySelector<HTMLElement>(".vcr-final-cta__btn");
        const ctaLines = gsap.utils.toArray<SVGPathElement>(
          ".vcr-final-cta__waves path",
          root
        );
        if (ctaBtn || ctaLines.length) {
          const cTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".vcr-final-cta",
              start: "top 90%",
              once: true,
            },
          });
          if (ctaLines.length) {
            cTl.from(ctaLines, {
              opacity: 0,
              x: -16,
              duration: 0.8,
              stagger: 0.1,
              ease: "power2.out",
              immediateRender: false,
              clearProps: "opacity,transform",
            });
          }
          if (ctaBtn) {
            cTl.from(
              ctaBtn,
              {
                y: 12,
                scale: 0.94,
                opacity: 0,
                duration: 0.55,
                ease: "back.out(1.4)",
                immediateRender: false,
                clearProps: "opacity,transform",
              },
              0.12
            );
          }
        }
      });
    }, root);

    return () => {
      createdSplits.forEach((s) => s.revert());
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={pageRef} id="main-content" className="vcr-page">
      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 01 — CINEMATIC CAREER HERO
         ═══════════════════════════════════════════════════════════════════ */}
      <section className="vcr-hero" aria-labelledby="careers-hero-title">
        {/* Fine architectural gold curve geometry linking copy & visual */}
        <svg
          className="vcr-hero__arch-svg"
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0,590 C360,550 610,415 880,190 C1065,36 1245,10 1440,36"
            stroke="rgba(214, 166, 75, 0.24)"
            strokeWidth="1.2"
          />
          <path
            d="M0,625 C390,582 645,442 910,218 C1090,65 1265,35 1440,58"
            stroke="rgba(214, 166, 75, 0.11)"
            strokeWidth="1"
          />
        </svg>

        <div className="container vcr-hero__grid">
          <div className="vcr-hero__content">
            <p className="vcr-hero__eyebrow">
              <span className="vcr-dash" aria-hidden="true" />
              CAREERS AT VRA ASSOCIATES
            </p>

            <h1 className="vcr-hero__title" id="careers-hero-title">
              A career built on <em className="vcr-em">clarity.</em>{" "}
              A future built on <em className="vcr-em">purpose.</em>
            </h1>

            <p className="vcr-hero__copy">
              Be part of a professional environment that values learning,
              responsibility and long-term growth.
            </p>

            <div className="vcr-hero__actions">
              <button
                type="button"
                className="vcr-btn vcr-btn--gold"
                onClick={() => scrollToTarget("#career-journey")}
              >
                <span>Explore Your Path</span>
                <ArrowDown size={16} strokeWidth={1.85} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="vcr-btn vcr-btn--ghost"
                onClick={() => scrollToTarget("#life-at-vra")}
              >
                <span>Discover Life at VRA</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="vcr-hero__meta" aria-hidden="true">
              <span>01 · THE VRA WAY</span>
              <i />
              <span>06 DISCIPLINES</span>
              <i />
              <span>EXPRESSION OF INTEREST</span>
            </div>
          </div>

          <div className="vcr-hero__visual-col">
            <div className="vcr-hero__visual">
              <div className="vcr-hero__visual-frame" aria-hidden="true" />
              <Image
                src={HERO_WORKPLACE_IMAGE}
                alt="Professionals collaborating across a modern glass office workspace"
                fill
                priority
                sizes="(max-width: 899px) 100vw, 48vw"
                className="vcr-hero__photo"
              />
              <div className="vcr-hero__photo-scrim" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 02 — WHERE GOOD WORK BECOMES MEANINGFUL
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="our-approach"
        className="vcr-approach"
        aria-labelledby="careers-approach-title"
      >
        <svg
          className="vcr-approach__waves"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M420,235 C760,155 1060,35 1450,80"
            stroke="rgba(214, 166, 75, 0.25)"
            strokeWidth="1.2"
          />
          <path
            d="M520,240 C835,172 1105,62 1450,110"
            stroke="rgba(214, 166, 75, 0.14)"
            strokeWidth="1"
          />
        </svg>

        <div className="container vcr-approach__grid">
          <div className="vcr-approach__left">
            <p className="vcr-eyebrow vcr-eyebrow--dark">
              <span className="vcr-dash vcr-dash--dark" aria-hidden="true" />
              OUR APPROACH
            </p>
            <h2
              id="careers-approach-title"
              className="vcr-heading vcr-heading--dark vcr-split-heading"
            >
              Where good work becomes <em className="vcr-em--dark">meaningful.</em>
            </h2>
          </div>

          <div className="vcr-approach__right">
            <p className="vcr-approach__lead">
              At VRA Associates, you work on diverse assignments, solve real
              business challenges and build professional skills that create
              lasting value.
            </p>
            <p className="vcr-approach__note">
              Every engagement combines structured review, practical client
              exposure, and thoughtful responsibility — encouraging deeper
              understanding rather than routine execution.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 03 — THE CAREER JOURNEY (FOUR INTERACTIVE STAGES)
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="career-journey"
        className="vcr-journey"
        aria-labelledby="careers-journey-title"
      >
        <div className="container">
          <div className="vcr-journey__head">
            <div>
              <p className="vcr-eyebrow vcr-eyebrow--dark">
                <span className="vcr-dash vcr-dash--dark" aria-hidden="true" />
                THE CAREER JOURNEY
              </p>
              <h2
                id="careers-journey-title"
                className="vcr-heading vcr-heading--dark vcr-split-heading"
              >
                A progression shaped by <em className="vcr-em--dark">stewardship.</em>
              </h2>
            </div>
            <p className="vcr-journey__hint">
              Select a stage to inspect how responsibility builds over time.
            </p>
          </div>

          <div className="vcr-journey__timeline">
            <div className="vcr-journey__track" aria-hidden="true">
              <span className="vcr-journey__track-fill" />
            </div>

            <div className="vcr-journey__grid">
              {journeyStages.map((stage, index) => {
                const StageIcon = stage.Icon;
                const isActive = activeStage === index;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStage(index)}
                    className={`vcr-milestone ${isActive ? "is-active" : ""}`}
                  >
                    <span className="vcr-milestone__node" aria-hidden="true">
                      <StageIcon size={17} strokeWidth={1.65} />
                    </span>

                    <div className="vcr-milestone__body">
                      <span className="vcr-milestone__num">
                        {stage.number} — STAGE
                      </span>
                      <h3 className="vcr-milestone__title">{stage.title}</h3>
                      <p className="vcr-milestone__desc">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 04 — AREAS OF PROFESSIONAL INTEREST (SIX INTERACTIVE TILES)
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="disciplines"
        className="vcr-disciplines"
        aria-labelledby="careers-disciplines-title"
      >
        <svg
          className="vcr-disciplines__waves"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0,30 C440,145 960,18 1440,115"
            stroke="rgba(214, 166, 75, 0.22)"
            strokeWidth="1.15"
          />
          <path
            d="M0,58 C470,165 980,46 1440,140"
            stroke="rgba(214, 166, 75, 0.1)"
            strokeWidth="0.9"
          />
        </svg>

        <div className="container">
          <div className="vcr-disciplines__head">
            <div>
              <p className="vcr-eyebrow">
                <span className="vcr-dash" aria-hidden="true" />
                AREAS OF PROFESSIONAL INTEREST
              </p>
              <h2
                id="careers-disciplines-title"
                className="vcr-heading vcr-split-heading"
              >
                Explore the disciplines that <em className="vcr-em">drive our work.</em>
              </h2>
            </div>

            <div className="vcr-disciplines__intro">
              <p>
                Different disciplines. Shared professional standards. One
                commitment to thoughtful work.
              </p>
              <small>
                Select any practice area below to pre-populate the Expression of
                Interest form. These reflect areas of practice rather than
                current confirmed vacancies.
              </small>
            </div>
          </div>

          <div className="vcr-disciplines__grid">
            {disciplineTiles.map((item) => {
              const TileIcon = item.Icon;
              const isSelected = selectedArea === item.formValue;

              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => handleSelectDiscipline(item.formValue)}
                  aria-pressed={isSelected}
                  className={`vcr-tile vcr-tile--${item.span} ${
                    isSelected ? "is-selected" : ""
                  }`}
                >
                  <div className="vcr-tile__top">
                    <span className="vcr-tile__num">{item.number}</span>
                    <span className="vcr-tile__icon" aria-hidden="true">
                      <TileIcon size={24} strokeWidth={1.55} />
                    </span>
                  </div>

                  <div className="vcr-tile__main">
                    <h3 className="vcr-tile__title">{item.title}</h3>
                    <p className="vcr-tile__desc">{item.description}</p>
                  </div>

                  <div className="vcr-tile__foot">
                    <span>
                      {isSelected
                        ? "Selected for Expression of Interest"
                        : "Select area of interest"}
                    </span>
                    <span className="vcr-tile__arrow" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={1.75} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 05 — THE QUALITIES WE VALUE
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="qualities"
        className="vcr-qualities"
        aria-labelledby="careers-qualities-title"
      >
        <div className="container">
          <div className="vcr-qualities__head">
            <p className="vcr-eyebrow vcr-eyebrow--dark">
              <span className="vcr-dash vcr-dash--dark" aria-hidden="true" />
              THE VRA WAY
            </p>
            <h2
              id="careers-qualities-title"
              className="vcr-heading vcr-heading--dark vcr-split-heading"
            >
              The qualities behind <em className="vcr-em--dark">thoughtful work.</em>
            </h2>
          </div>

          <div className="vcr-qualities__grid">
            {valuedQualities.map((quality) => {
              const QualityIcon = quality.Icon;
              return (
                <article key={quality.title} className="vcr-quality">
                  <span className="vcr-quality__rule" aria-hidden="true" />
                  <span className="vcr-quality__icon" aria-hidden="true">
                    <QualityIcon size={20} strokeWidth={1.55} />
                  </span>
                  <h3 className="vcr-quality__title">{quality.title}</h3>
                  <p className="vcr-quality__desc">{quality.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 06 — INSIDE THE WORKPLACE / PROFESSIONAL CULTURE
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="life-at-vra"
        className="vcr-culture"
        aria-labelledby="careers-culture-title"
      >
        <div className="container">
          <div className="vcr-culture__head">
            <div className="vcr-culture__head-left">
              <p className="vcr-eyebrow vcr-eyebrow--dark">
                <span className="vcr-dash vcr-dash--dark" aria-hidden="true" />
                LIFE AT VRA
              </p>
              <h2
                id="careers-culture-title"
                className="vcr-heading vcr-heading--dark vcr-split-heading"
              >
                A culture shaped by people, perspective and{" "}
                <em className="vcr-em--dark">purposeful work.</em>
              </h2>
            </div>

            <div className="vcr-culture__head-right">
              <p>
                Professional growth is shaped through meaningful collaboration,
                thoughtful learning and a shared commitment to quality.
              </p>
            </div>
          </div>

          <div className="vcr-culture__collage">
            <figure className="vcr-culture__frame vcr-culture__frame--primary">
              <div className="vcr-culture__img-wrap">
                <Image
                  src={CULTURE_PRIMARY_IMAGE}
                  alt="Illustrative modern collaborative workspace discussion"
                  fill
                  sizes="(max-width: 899px) 100vw, 56vw"
                />
              </div>
              <figcaption className="vcr-culture__caption">
                <span>COLLABORATIVE DIALOGUE</span>
                <strong>Shared review &amp; structured problem solving</strong>
              </figcaption>
            </figure>

            <div className="vcr-culture__side">
              <figure className="vcr-culture__frame vcr-culture__frame--doc">
                <div className="vcr-culture__img-wrap">
                  <Image
                    src={CULTURE_DOCUMENT_IMAGE}
                    alt="Close-up reviewing printed financial analysis and charts with a fountain pen"
                    fill
                    sizes="(max-width: 899px) 50vw, 34vw"
                  />
                </div>
                <figcaption className="vcr-culture__caption">
                  <span>ANALYTICAL CARE</span>
                  <strong>Clarity across every review</strong>
                </figcaption>
              </figure>

              <figure className="vcr-culture__frame vcr-culture__frame--space">
                <div className="vcr-culture__img-wrap">
                  <Image
                    src={CULTURE_SPACE_IMAGE}
                    alt="Illustrative sunlit glass conference table inside a modern office environment"
                    fill
                    sizes="(max-width: 899px) 50vw, 34vw"
                  />
                </div>
                <figcaption className="vcr-culture__caption">
                  <span>CONSIDERED SPACES</span>
                  <strong>Focused advisory environment</strong>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 07 — EXPRESSION OF INTEREST
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="career-application"
        className="vcr-application"
        aria-labelledby="careers-form-title"
      >
        <div className="container vcr-application__grid">
          <aside className="vcr-application__aside">
            <p className="vcr-eyebrow vcr-eyebrow--dark">
              <span className="vcr-dash vcr-dash--dark" aria-hidden="true" />
              EXPRESSION OF INTEREST
            </p>

            <h2
              id="careers-form-title"
              className="vcr-heading vcr-heading--dark vcr-split-heading"
            >
              Make your next <em className="vcr-em--dark">move count.</em>
            </h2>

            <p className="vcr-application__copy">
              Share your background and areas of interest with us. Your
              professional journey may begin with a thoughtful conversation.
            </p>

            {selectedArea ? (
              <div className="vcr-selected-chip" aria-live="polite">
                <CheckCircle2 size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>
                  Selected focus: <strong>{selectedArea}</strong>
                </span>
              </div>
            ) : null}

            <div className="vcr-application__note">
              <span>NOTE ON SUBMISSIONS</span>
              <p>
                All expressions of interest are reviewed carefully as part of
                future practice requirements rather than automated recruitment.
                This form does not publish speculative salary or hiring promises.
              </p>
            </div>
          </aside>

          <div className="vcr-application__form-col">
            <CareerApplicationForm
              selectedArea={selectedArea}
              selectionVersion={selectionVersion}
              onAreaSelect={(nextArea) => setSelectedArea(nextArea)}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 08 — FINAL CAREER CTA
         ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="vcr-final-cta"
        aria-labelledby="careers-final-cta-title"
      >
        <div className="vcr-final-cta__bg" aria-hidden="true">
          <Image
            src={CTA_ARCH_IMAGE}
            alt=""
            fill
            sizes="100vw"
            className="vcr-final-cta__photo"
          />
          <div className="vcr-final-cta__scrim" />
        </div>

        <svg
          className="vcr-final-cta__waves"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0,44 C360,152 860,210 1440,68"
            stroke="rgba(214, 166, 75, 0.28)"
            strokeWidth="1.25"
          />
          <path
            d="M0,218 C430,115 975,70 1440,192"
            stroke="rgba(214, 166, 75, 0.16)"
            strokeWidth="1"
          />
        </svg>

        <div className="container vcr-final-cta__inner">
          <p className="vcr-eyebrow">
            <span className="vcr-dash" aria-hidden="true" />
            BEGIN A CONVERSATION
          </p>

          <h2
            id="careers-final-cta-title"
            className="vcr-heading vcr-final-cta__title vcr-split-heading"
          >
            Your next move can <em className="vcr-em">begin here.</em>
          </h2>

          <p className="vcr-final-cta__copy">
            Share your interests with VRA Associates and take the first step
            towards a professional journey built on learning, responsibility and
            growth.
          </p>

          <button
            type="button"
            className="vcr-btn vcr-btn--gold vcr-final-cta__btn"
            onClick={() => scrollToTarget("#career-application", "#career-name")}
          >
            <span>Express Interest</span>
            <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>
      </section>
    </main>
  );
}
