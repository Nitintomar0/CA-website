"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Calculator,
  FileCheck2,
  Landmark,
  Play,
  TrendingUp,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import {
  aboutImages,
  aboutPrinciples,
  journeyMilestones,
} from "@/data/about";

import "./AboutPage.css";

const caFaqItems = [
  {
    question: "What services does your Chartered Accountancy firm provide?",
    answer:
      "We can discuss accounting and bookkeeping, income tax, GST compliance, audit and assurance, regulatory compliance and financial advisory services. The exact scope will depend on your requirements and the firm's service offerings.",
  },
  {
    question: "Do you assist with income tax returns and tax planning?",
    answer:
      "Yes, income tax return preparation and tax-planning requirements can be discussed with our team. We review your financial information and applicable requirements before suggesting an appropriate approach.",
  },
  {
    question: "Can you help with GST registration and compliance?",
    answer:
      "We can assess your GST requirements and discuss support for registration, return filing, documentation and ongoing compliance, depending on your business and engagement scope.",
  },
  {
    question: "Do you provide audit and financial reporting services?",
    answer:
      "We can discuss audit requirements, financial statements and reporting support based on your entity type, applicable regulations and the scope of professional engagement.",
  },
  {
    question: "What documents should I bring for my first consultation?",
    answer:
      "Depending on your requirement, useful documents may include PAN details, business registration information, previous tax returns, financial statements, bank records, GST records and relevant notices.",
  },
  {
    question: "How can I book a consultation with your team?",
    answer:
      "You can contact our team through the website to explain your requirements. We will discuss the nature of the engagement, required documents, next steps and applicable professional fees.",
  },
] as const;



type CAPracticeIconType = "tax" | "gst" | "audit" | "accounts";

const caPracticeAreas: {
  label: string;
  title: string;
  description: string;
  icon: CAPracticeIconType;
}[] = [
  {
    label: "DIRECT TAX & PLANNING",
    title: "Taxation & Tax Planning",
    description:
      "Thoughtful guidance on income-tax matters, return preparation and tax planning based on individual and business requirements.",
    icon: "tax",
  },
  {
    label: "GST & REGULATORY",
    title: "GST & Indirect Tax",
    description:
      "Support with GST registration, return filing, reconciliations and ongoing indirect-tax compliance requirements.",
    icon: "gst",
  },
  {
    label: "INDEPENDENT ASSURANCE",
    title: "Audit & Assurance",
    description:
      "A structured approach to financial verification, audit procedures and clear reporting within the applicable professional scope.",
    icon: "audit",
  },
  {
    label: "FINANCIAL MANAGEMENT",
    title: "Accounting & Financial Reporting",
    description:
      "Reliable accounting records, financial statements and practical financial reporting to support informed business decisions.",
    icon: "accounts",
  },
];

function CAPracticeIcon({
  icon,
}: {
  icon: CAPracticeIconType;
}) {
  return (
    <svg
      className="ca-practice-icon"
      viewBox="0 0 121 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {icon === "tax" && (
        <>
          <path
            d="M43 6H66L78 18V51H43V6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M66 6V18H78M51 27H70M51 34H70"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <text
            x="60.5"
            y="47"
            textAnchor="middle"
            fontSize="14"
            fill="currentColor"
          >
            ₹
          </text>
        </>
      )}

      {icon === "gst" && (
        <>
          <rect
            x="43"
            y="5"
            width="35"
            height="47"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M43 17H78M50 11H71M50 25H71M50 32H71"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M51 42L56 47L69 35"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {icon === "audit" && (
        <>
          <path
            d="M60.5 5L79 13V26C79 37 71 46 60.5 52C50 46 42 37 42 26V13L60.5 5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M51 28L58 35L71 21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {icon === "accounts" && (
        <>
          <path
            d="M42 49H80M44 49V9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="51" y="30" width="7" height="19" stroke="currentColor" strokeWidth="1.5" />
          <rect x="63" y="22" width="7" height="27" stroke="currentColor" strokeWidth="1.5" />
          <rect x="75" y="12" width="7" height="37" stroke="currentColor" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}


const caExpertiseItems = [
  { label: "Accounting & Bookkeeping", Icon: BookOpen },
  { label: "GST & Taxation", Icon: Calculator },
  { label: "Audit & Assurance", Icon: FileCheck2 },
  { label: "Financial Reporting", Icon: Landmark },
  { label: "Corporate Compliance", Icon: Building2 },
  { label: "Business Advisory", Icon: TrendingUp },
] as const;

export function AboutPageClient() {
  const [activePrinciple, setActivePrinciple] = useState(0);

  const handleSelectPrinciple = (index: number) => {
    setActivePrinciple(index);
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    requestAnimationFrame(() => {
      const targetPanel = root.querySelector(
        `#principle-panel-${index} .principleDescription`
      ) as HTMLElement | null;
      if (targetPanel) {
        gsap.fromTo(
          targetPanel,
          { y: 8, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }
    });
  };


const [activeFaq, setActiveFaq] = useState<number | null>(null);

const faqAnswerRefs = useRef<(HTMLDivElement | null)[]>([]);

const toggleFaq = (index: number) => {
  const isAlreadyOpen = activeFaq === index;

  // Close the currently open answer.
  if (activeFaq !== null) {
    const previousAnswer = faqAnswerRefs.current[activeFaq];

    if (previousAnswer) {
      gsap.killTweensOf(previousAnswer);

      gsap.to(previousAnswer, {
        height: 0,
        duration: 0.48,
        ease: "power3.inOut",
      });

      const previousText = previousAnswer.querySelector(
        ".ca-faq-answer"
      );

      if (previousText) {
        gsap.killTweensOf(previousText);

        gsap.to(previousText, {
          autoAlpha: 0,
          y: -5,
          duration: 0.22,
          ease: "power2.out",
        });
      }
    }
  }

  // Open the selected answer.
  if (!isAlreadyOpen) {
    const nextAnswer = faqAnswerRefs.current[index];

    if (nextAnswer) {
      gsap.killTweensOf(nextAnswer);

      const answerText = nextAnswer.querySelector(
        ".ca-faq-answer"
      );

      if (answerText) {
        gsap.killTweensOf(answerText);
      }

      gsap.set(nextAnswer, {
        height: 0,
        overflow: "hidden",
      });

      gsap.to(nextAnswer, {
        height: "auto",
        duration: 0.68,
        ease: "power3.inOut",
      });

      if (answerText) {
        gsap.fromTo(
          answerText,
          {
            autoAlpha: 0,
            y: 12,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            delay: 0.12,
            ease: "power2.out",
          }
        );
      }
    }
  }

  setActiveFaq(isAlreadyOpen ? null : index);
};


  const rootRef = useRef<HTMLDivElement>(null);

  const journeyStageRef = useRef<HTMLDivElement>(null);

const journeyDesktopViewportRef = useRef<HTMLDivElement>(null);

const journeyDesktopTrackRef = useRef<HTMLDivElement>(null);


  // Calculate the next two milestone years from the existing timeline.
  const lastMilestone = journeyMilestones[
    journeyMilestones.length - 1
  ] as (typeof journeyMilestones)[number] & {
    year?: string | number;
  };

  const lastYear = Number(lastMilestone?.year);

  const nextYear = Number.isFinite(lastYear)
    ? lastYear + 1
    : 2027;

  // Two additional forward-looking milestones.
  const journeyTimeline = [
    ...journeyMilestones,

    {
      year: String(nextYear),
      label: "FUTURE FOCUS",
      title: "Stronger Financial Clarity",
      image: aboutImages.mission,
      description:
        "A forward-looking focus on financial insight, thoughtful planning and dependable support for growing businesses.",
    },

    {
      year: String(nextYear + 1),
      label: "THE NEXT CHAPTER",
      title: "Confidence for What Comes Next",
      image: aboutImages.vision,
      description:
        "Continuing to simplify accounting, taxation and compliance decisions as client needs evolve.",
    },
  ];


  const scrollToSection = (targetId: string) => {
    const target = rootRef.current?.querySelector(`#${targetId}`) as HTMLElement | null;
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };


  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // 1-3. Cinematic Dusk Hero Choreography
      if (!prefersReducedMotion) {
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        heroTl.fromTo(
          ".about-hero__eyebrow",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, clearProps: "transform,opacity" },
          0.08
        );

        heroTl.fromTo(
          ".about-hero__eyebrow-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, clearProps: "transform" },
          0.14
        );

        const heroTitleLines = Array.from(
          root.querySelectorAll(".about-hero__title-line")
        ) as HTMLElement[];

        const heroSplits: SplitText[] = [];
        heroTitleLines.forEach((line, idx) => {
          const split = new SplitText(line, {
            type: "chars",
            charsClass: "about-hero__char",
          });
          heroSplits.push(split);

          heroTl.fromTo(
            split.chars,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.028,
              clearProps: "transform,opacity",
              onComplete: () => {
                if (idx === heroTitleLines.length - 1) {
                  heroSplits.forEach((item) => item.revert());
                }
              },
            },
            0.16 + idx * 0.14
          );
        });

        heroTl.fromTo(
          ".about-hero__desc",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, clearProps: "transform,opacity" },
          0.42
        );

        heroTl.fromTo(
          ".about-hero__actions > *",
          { y: 15, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          0.54
        );

        heroTl.fromTo(
          ".about-hero__scroll-cue",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.58, clearProps: "transform,opacity" },
          0.72
        );

        heroTl.fromTo(
          ".about-hero__bg-img, .about-hero__mobile-img",
          { scale: 1.045 },
          { scale: 1, duration: 1.45, ease: "power2.out", clearProps: "transform" },
          0
        );

        const arcPaths = Array.from(
          root.querySelectorAll(
            ".about-hero__arc-path, .about-hero__arc-glow-path, .about-hero__mobile-arc-path"
          )
        ) as SVGPathElement[];

        arcPaths.forEach((pathEl) => {
          const length = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          heroTl.to(
            pathEl,
            {
              strokeDashoffset: 0,
              duration: 1.35,
              ease: "power2.out",
              clearProps: "strokeDasharray,strokeDashoffset",
            },
            0.28
          );
        });

        const arcGlint = root.querySelector(
          ".about-hero__arc-glint"
        ) as SVGCircleElement | null;

        if (arcGlint) {
          const glintProxy = { t: 0 };
          gsap.set(arcGlint, { attr: { cx: 412, cy: 272 }, opacity: 0 });
          gsap.to(glintProxy, {
            t: 1,
            duration: 6.4,
            repeat: -1,
            repeatDelay: 1.2,
            delay: 1.3,
            ease: "sine.inOut",
            onUpdate: () => {
              const t = glintProxy.t;
              const u = 1 - t;
              const cx = u * u * 412 + 2 * u * t * 598 + t * t * 848;
              const cy = u * u * 272 + 2 * u * t * 76 + t * t * 118;
              const alpha = Math.sin(t * Math.PI) * 0.92;
              arcGlint.setAttribute("cx", cx.toFixed(1));
              arcGlint.setAttribute("cy", cy.toFixed(1));
              arcGlint.setAttribute("opacity", alpha.toFixed(2));
            },
          });
        }

        gsap.to(".about-hero__mouse-wheel", {
          y: 7,
          opacity: 0.35,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Animations A–E: Introduction / Principles & Expertise (fail-safe: visible until triggered cleanly via onEnter)
      const introSection = root.querySelector("#about-the-firm") as HTMLElement | null;
      const heading = root.querySelector("#introduction-title") as HTMLElement | null;

      if (!prefersReducedMotion && introSection) {
        const isMobileIntro = window.matchMedia("(max-width: 640px)").matches;
        const curvePaths = Array.from(
          introSection.querySelectorAll(".introCurvePath")
        ) as SVGPathElement[];

        const introTl = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        });

        // Animation A — Eyebrow, rules, diamond, word-by-word heading & supporting text
        introTl.fromTo(
          ".introEyebrowRule--left, .introEyebrowRule--right",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: isMobileIntro ? 0.45 : 0.65,
            clearProps: "transform",
          },
          0
        );

        introTl.fromTo(
          ".introEyebrowDiamond",
          { scale: 0.4, rotation: 0 },
          {
            scale: 1,
            rotation: 45,
            duration: 0.5,
            clearProps: "transform",
          },
          0.05
        );

        introTl.fromTo(
          ".introductionHead .kicker",
          { y: 12, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          0.08
        );

        if (heading) {
          const originalLines = Array.from(
            heading.querySelectorAll(".introLineNavy, .introLineGold")
          ) as HTMLElement[];

          const titleSplit = new SplitText(
            originalLines.length > 0 ? originalLines : heading,
            {
              type: "words",
              wordsClass: "about-reveal-word",
            }
          );

          introTl.fromTo(
            titleSplit.words,
            { y: isMobileIntro ? 14 : 20, opacity: 0.15 },
            {
              y: 0,
              opacity: 1,
              duration: isMobileIntro ? 0.5 : 0.72,
              stagger: isMobileIntro ? 0.035 : 0.055,
              clearProps: "transform,opacity",
              onComplete: () => {
                titleSplit.revert();
              },
            },
            0.14
          );
        }

        introTl.fromTo(
          ".introductionSub",
          { y: 14, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: isMobileIntro ? 0.5 : 0.68,
            clearProps: "transform,opacity",
          },
          0.28
        );

        // Animation D — Gold decorative edge curves stroke-draw
        curvePaths.forEach((pathEl) => {
          const len = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          introTl.to(
            pathEl,
            {
              strokeDashoffset: 0,
              duration: isMobileIntro ? 0.85 : 1.25,
              ease: "power2.out",
              clearProps: "strokeDasharray,strokeDashoffset",
            },
            0.12
          );
        });

        ScrollTrigger.create({
          trigger: introSection,
          start: "top 92%",
          once: true,
          onEnter: () => introTl.play(0),
        });

        // Animation B & C — Side CA photographs (clip-path + subtle zoom + gold brackets) & central navy accordion
        const trioContainer = introSection.querySelector(
          ".principlesLayout"
        ) as HTMLElement | null;

        if (trioContainer) {
          const trioTl = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out" },
          });

          trioTl.fromTo(
            ".sideImageLeft .sideImageFrame, .sideImageRight .sideImageFrame",
            {
              clipPath: "inset(9% 0% 9% 0% round 14px)",
              opacity: 0.25,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 14px)",
              opacity: 1,
              duration: isMobileIntro ? 0.65 : 0.92,
              stagger: isMobileIntro ? 0.12 : 0.16,
              clearProps: "clipPath,opacity",
            },
            0
          );

          trioTl.fromTo(
            ".sideImageLeft .sideImageFrame img, .sideImageRight .sideImageFrame img",
            { scale: 1.07 },
            {
              scale: 1,
              duration: isMobileIntro ? 0.75 : 1.08,
              stagger: 0.14,
              ease: "power2.out",
              clearProps: "transform",
            },
            0
          );

          trioTl.fromTo(
            ".sideImageBracket",
            { scaleY: 0.86, opacity: 0.2 },
            {
              scaleY: 1,
              opacity: 1,
              duration: isMobileIntro ? 0.6 : 0.85,
              stagger: 0.14,
              clearProps: "transform,opacity",
            },
            0.12
          );

          trioTl.fromTo(
            ".principlesPanel",
            { y: isMobileIntro ? 18 : 26, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: isMobileIntro ? 0.6 : 0.82,
              clearProps: "transform,opacity",
            },
            0.18
          );

          trioTl.fromTo(
            ".principlesPanel .principle",
            { y: 12, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: isMobileIntro ? 0.45 : 0.62,
              stagger: isMobileIntro ? 0.06 : 0.09,
              clearProps: "transform,opacity",
            },
            0.28
          );

          ScrollTrigger.create({
            trigger: trioContainer,
            start: "top 92%",
            once: true,
            onEnter: () => trioTl.play(0),
          });
        }

        // Animation E — Smooth wave transition into Expertise That Inspires Confidence
        const expertiseSection = root.querySelector(
          ".ca-expertise"
        ) as HTMLElement | null;

        if (expertiseSection) {
          const expTl = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out" },
          });

          const waveStroke = expertiseSection.querySelector(
            ".ca-expertise-wave-stroke"
          ) as SVGPathElement | null;

          if (waveStroke) {
            const len = waveStroke.getTotalLength();
            gsap.set(waveStroke, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
            expTl.to(
              waveStroke,
              {
                strokeDashoffset: 0,
                duration: 1.05,
                ease: "power2.out",
                clearProps: "strokeDasharray,strokeDashoffset",
              },
              0
            );
          }

          expTl.fromTo(
            ".ca-expertise-title",
            { y: 16, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.12
          );

          expTl.fromTo(
            ".ca-expertise .ca-marquee",
            { y: 14, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.24
          );

          ScrollTrigger.create({
            trigger: expertiseSection,
            start: "top 94%",
            once: true,
            onEnter: () => expTl.play(0),
          });
        }
      }

// 8. Journey heading subtle motion (never hides heading with autoAlpha: 0)
const journeyHeadingItems = root.querySelectorAll<HTMLElement>(".journeyHead > *");
if (journeyHeadingItems.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.fromTo(
    journeyHeadingItems,
    { y: 18 },
    {
      y: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".journeyHead",
        start: "top 88%",
        once: true,
      },
    }
  );
}


// 10. CA Practice section heading reveal
gsap.from(".ca-practice-heading > *", {
  y: 40,
  autoAlpha: 0,
  duration: 1,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ca-practice-section",
    start: "top 80%",
    once: true,
  },
});

// 11. Practice cards staggered reveal
gsap.from(".ca-practice-card", {
  y: 55,
  autoAlpha: 0,
  duration: 1,
  stagger: 0.16,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ca-practice-grid",
    start: "top 82%",
    once: true,
  },
});



// 10. FAQ heading entrance
gsap.from(".ca-faq-heading", {
  y: 45,
  autoAlpha: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ca-faq",
    start: "top 80%",
    once: true,
  },
});

// 11. Expert consultation card entrance
gsap.from(".ca-faq-expert-card", {
  y: 45,
  autoAlpha: 0,
  duration: 1,
  delay: 0.12,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ca-faq",
    start: "top 80%",
    once: true,
  },
});

// 12. FAQ questions staggered entrance
gsap.from(".ca-faq-item", {
  y: 30,
  autoAlpha: 0,
  duration: 0.85,
  stagger: 0.12,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".ca-faq-list",
    start: "top 85%",
    once: true,
  },
});

    }, root);

    // Desktop: pinned horizontal journey
    const desktopMedia = gsap.matchMedia();

    desktopMedia.add("(min-width: 900px)", () => {
      const parallaxCleanup: gsap.core.Tween[] = [];
      if (!prefersReducedMotion) {
        parallaxCleanup.push(
          gsap.to(".about-hero__backdrop-inner", {
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }),
          gsap.fromTo(
            ".principlesLayout .sideImageLeft .sideImageFrame",
            { y: 12 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: ".principlesLayout",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          ),
          gsap.fromTo(
            ".principlesLayout .sideImageRight .sideImageFrame",
            { y: -10 },
            {
              y: 10,
              ease: "none",
              scrollTrigger: {
                trigger: ".principlesLayout",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          )
        );
      }

      const stage = journeyStageRef.current;
      const viewport = journeyDesktopViewportRef.current;
      const track = journeyDesktopTrackRef.current;

      if (!stage || !viewport || !track) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(track, { clearProps: "transform" });
        return;
      }

      let disposed = false;
      let resizeRafId = 0;

      const getDistance = () =>
        Math.max(0, Math.ceil(track.scrollWidth - viewport.clientWidth));

      const scheduleRefresh = () => {
        if (disposed || resizeRafId) return;
        resizeRafId = requestAnimationFrame(() => {
          resizeRafId = 0;
          if (!disposed) {
            ScrollTrigger.refresh();
          }
        });
      };

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: viewport,
          start: "top top+=88",
          end: () => `+=${Math.max(1, getDistance())}`,
          scrub: 0.85,
          pin: viewport,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const resizeObserver = new ResizeObserver(() => {
        scheduleRefresh();
      });
      resizeObserver.observe(viewport);
      resizeObserver.observe(track);

      window.addEventListener("load", scheduleRefresh);
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          scheduleRefresh();
        });
      }

      const initialRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        disposed = true;
        parallaxCleanup.forEach((item) => {
          item.scrollTrigger?.kill();
          item.kill();
        });
        cancelAnimationFrame(initialRaf);
        if (resizeRafId) cancelAnimationFrame(resizeRafId);
        resizeObserver.disconnect();
        window.removeEventListener("load", scheduleRefresh);
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      desktopMedia.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div className="about-page" ref={rootRef}>

      <section className="about-hero" aria-labelledby="story-title">
        <div className="about-hero__stage">
          {/* Desktop twilight dusk architecture backdrop */}
          <div className="about-hero__backdrop" aria-hidden="true">
            <div className="about-hero__backdrop-inner">
              <Image
                src={aboutImages.heroDusk}
                alt="VRA Associates Chartered Accountants twilight glass-and-slate building with illuminated CA and VRA & Associates facade branding"
                fill
                priority
                sizes="100vw"
                className="about-hero__bg-img"
              />
              <span className="about-hero__scrim" />
              <span className="about-hero__vignette" />
            </div>
          </div>

          {/* Sweeping champagne gold arc, travelling pinpoint glint & delicate wave contours */}
          <svg
            className="about-hero__ornaments"
            viewBox="0 0 1440 820"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ah-arc-grad" x1="25%" y1="65%" x2="72%" y2="0%">
                <stop offset="0%" stopColor="#DFBE7B" stopOpacity="0" />
                <stop offset="28%" stopColor="#DFBE7B" stopOpacity="0.65" />
                <stop offset="56%" stopColor="#F8E7BF" stopOpacity="0.96" />
                <stop offset="84%" stopColor="#DFBE7B" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#DFBE7B" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ah-contour-grad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#DFBE7B" stopOpacity="0" />
                <stop offset="38%" stopColor="#DFBE7B" stopOpacity="0.22" />
                <stop offset="72%" stopColor="#EBD29B" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#DFBE7B" stopOpacity="0" />
              </linearGradient>
              <filter id="ah-arc-glow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              className="about-hero__arc-glow-path"
              d="M 412 272 Q 598 76 848 118"
              stroke="url(#ah-arc-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.34"
              filter="url(#ah-arc-glow)"
            />
            <path
              className="about-hero__arc-path"
              d="M 412 272 Q 598 76 848 118"
              stroke="url(#ah-arc-grad)"
              strokeWidth="1.45"
              strokeLinecap="round"
            />
            <circle
              className="about-hero__arc-glint"
              r="2.6"
              fill="#FFF3D2"
              opacity="0.92"
            />

            <path
              className="about-hero__wave-path"
              d="M -40 738 C 210 676 470 760 760 726 C 1020 696 1250 740 1480 712"
              stroke="url(#ah-contour-grad)"
              strokeWidth="1"
            />
            <path
              className="about-hero__wave-path"
              d="M -40 752 C 250 696 510 772 800 736 C 1060 704 1280 748 1480 724"
              stroke="url(#ah-contour-grad)"
              strokeWidth="0.75"
              opacity="0.7"
            />
          </svg>

          {/* Blurred lower-left evening foliage depth accent */}
          <div className="about-hero__foliage-bl" aria-hidden="true">
            <svg viewBox="0 0 360 220" width="360" height="220" fill="none">
              <defs>
                <linearGradient id="ah-leaf-dark" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#091310" />
                  <stop offset="65%" stopColor="#16281E" />
                  <stop offset="100%" stopColor="#283F2A" />
                </linearGradient>
                <linearGradient id="ah-leaf-lit" x1="15%" y1="100%" x2="85%" y2="0%">
                  <stop offset="0%" stopColor="#15261C" />
                  <stop offset="60%" stopColor="#2E4226" />
                  <stop offset="100%" stopColor="#7C6530" />
                </linearGradient>
              </defs>
              <path
                d="M -20 225 C 24 148 92 98 164 84 C 110 128 70 176 44 225 Z"
                fill="url(#ah-leaf-dark)"
              />
              <path
                d="M 10 225 C 48 156 120 122 206 130 C 142 152 94 184 72 225 Z"
                fill="url(#ah-leaf-lit)"
                opacity="0.88"
              />
              <path
                d="M -12 190 C 18 112 68 54 114 18 C 82 78 58 138 38 206 Z"
                fill="url(#ah-leaf-lit)"
                opacity="0.76"
              />
              <path
                d="M 86 225 C 122 178 182 154 252 162 C 194 178 156 198 134 225 Z"
                fill="url(#ah-leaf-dark)"
                opacity="0.92"
              />
              <path
                d="M 136 225 C 166 194 214 182 268 194 C 224 202 192 212 174 225 Z"
                fill="url(#ah-leaf-lit)"
                opacity="0.68"
              />
            </svg>
          </div>

          {/* Primary Foreground Editorial Copy & Actions */}
          <div className="about-hero__container">
            <div className="about-hero__copy">
              <div className="about-hero__eyebrow-row">
                <span className="about-hero__eyebrow">ABOUT VRA ASSOCIATES</span>
                <span className="about-hero__eyebrow-line" aria-hidden="true" />
              </div>

              <h1 id="story-title" className="about-hero__title">
                <span className="about-hero__title-line about-hero__title-ivory">
                  OUR
                </span>
                <span className="about-hero__title-line about-hero__title-gold">
                  STORY
                </span>
              </h1>

              <p className="about-hero__desc">
                A trusted Chartered Accountancy firm delivering strategic, compliant
                and growth-focused financial solutions.
              </p>

              <div className="about-hero__actions">
                <button
                  type="button"
                  className="about-hero__cta-primary"
                  onClick={() => scrollToSection("about-the-firm")}
                >
                  <span>About the Firm</span>
                  <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="about-hero__cta-secondary"
                  onClick={() => scrollToSection("our-journey")}
                >
                  <span className="about-hero__play-ring" aria-hidden="true">
                    <Play size={11} fill="currentColor" strokeWidth={1.8} />
                  </span>
                  <span>Watch Our Journey</span>
                </button>
              </div>
            </div>

            {/* Mobile-only dusk architectural showcase keeping CA + VRA & ASSOCIATES signage crisp below CTAs */}
            <div className="about-hero__mobile-scene">
              <svg
                className="about-hero__mobile-arc"
                viewBox="0 0 430 100"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="ah-mobile-arc-grad"
                    x1="0%"
                    y1="80%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#DFBE7B" stopOpacity="0" />
                    <stop offset="35%" stopColor="#DFBE7B" stopOpacity="0.72" />
                    <stop offset="68%" stopColor="#F8E7BF" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#DFBE7B" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  className="about-hero__mobile-arc-path"
                  d="M 48 92 Q 190 14 382 36"
                  stroke="url(#ah-mobile-arc-grad)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>

              <div className="about-hero__mobile-photo">
                <Image
                  src={aboutImages.heroDusk}
                  alt="VRA Associates Chartered Accountants modern evening office building with illuminated CA and VRA & Associates wall branding"
                  fill
                  priority
                  sizes="100vw"
                  className="about-hero__mobile-img"
                />
                <span className="about-hero__mobile-fade-top" aria-hidden="true" />
                <span className="about-hero__mobile-fade-bottom" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Centered Mouse Scroll Cue */}
          <button
            type="button"
            className="about-hero__scroll-cue"
            onClick={() => scrollToSection("about-the-firm")}
            aria-label="Scroll to About the Firm section"
          >
            <span className="about-hero__mouse" aria-hidden="true">
              <span className="about-hero__mouse-wheel" />
            </span>
            <span className="about-hero__scroll-label">SCROLL</span>
            <span className="about-hero__scroll-stem" aria-hidden="true" />
          </button>

          {/* Curved Cream Transition Bar Connecting Into About the Firm */}
          <div className="about-hero__seam">
            <svg
              className="about-hero__seam-curve"
              viewBox="0 0 1440 48"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 0 0 Q 720 42 1440 0 L 1440 48 L 0 48 Z"
                fill="#F7F5EF"
              />
              <path
                d="M 0 0 Q 720 42 1440 0"
                fill="none"
                stroke="rgba(223, 190, 123, 0.56)"
                strokeWidth="1.2"
              />
            </svg>

            <div className="about-hero__seam-body">
              <span className="about-hero__seam-watermark" aria-hidden="true">
                VRA
              </span>
              <div className="about-hero__seam-badge">
                <span className="about-hero__seam-diamond" aria-hidden="true" />
                <div className="about-hero__seam-row">
                  <span className="about-hero__seam-rule" aria-hidden="true" />
                  <span className="about-hero__seam-text">ABOUT THE FIRM</span>
                  <span className="about-hero__seam-rule" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="about-the-firm" className="introduction" aria-labelledby="introduction-title">
        {/* Architectural champagne-gold background curves & subtle top corner vignettes */}
        <svg
          className="introOrnaments"
          viewBox="0 0 1440 720"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ap-curve-left" x1="0%" y1="15%" x2="45%" y2="55%">
              <stop offset="0%" stopColor="#C79B50" stopOpacity="0" />
              <stop offset="35%" stopColor="#D7B16C" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#C79B50" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ap-curve-right" x1="55%" y1="55%" x2="100%" y2="12%">
              <stop offset="0%" stopColor="#C79B50" stopOpacity="0" />
              <stop offset="65%" stopColor="#D7B16C" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#C79B50" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ap-corner-tl" cx="0%" cy="0%" r="75%">
              <stop offset="0%" stopColor="#07172A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#07172A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ap-corner-tr" cx="100%" cy="0%" r="75%">
              <stop offset="0%" stopColor="#07172A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#07172A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="0" cy="0" rx="280" ry="120" fill="url(#ap-corner-tl)" />
          <ellipse cx="1440" cy="0" rx="280" ry="120" fill="url(#ap-corner-tr)" />
          <path
            className="introCurvePath"
            d="M -20 42 C 110 112 290 185 458 292"
            stroke="url(#ap-curve-left)"
            strokeWidth="1.25"
          />
          <path
            className="introCurvePath"
            d="M -20 262 C 145 148 335 76 520 56"
            stroke="url(#ap-curve-left)"
            strokeWidth="0.9"
            opacity="0.65"
          />
          <path
            className="introCurvePath"
            d="M 982 292 C 1150 185 1330 112 1460 42"
            stroke="url(#ap-curve-right)"
            strokeWidth="1.25"
          />
          <path
            className="introCurvePath"
            d="M 920 56 C 1105 76 1295 148 1460 262"
            stroke="url(#ap-curve-right)"
            strokeWidth="0.9"
            opacity="0.65"
          />
        </svg>

        <div className="introInner">
          <div className="introductionHead">
            <div className="introductionEyebrow">
              <span className="introEyebrowRule introEyebrowRule--left" aria-hidden="true" />
              <span className="introEyebrowDiamond" aria-hidden="true" />
              <p className="kicker">About</p>
              <span className="introEyebrowRule introEyebrowRule--right" aria-hidden="true" />
            </div>

            <h2 id="introduction-title">
              <span className="introLineNavy">A Trusted Partner in Your</span>
              <span className="introLineGold">Financial Journey</span>
            </h2>

            <p className="introductionSub">
              Delivering expert chartered accountancy, tax and advisory services with
              integrity, insight and a client-first approach.
            </p>
          </div>

          <div className="principlesLayout">
            <figure className="sideImageCard sideImageLeft">
              <span className="sideImageBracket" aria-hidden="true" />
              <div className="sideImageFrame">
                <Image
                  src={aboutImages.caAudit}
                  alt="Financial compliance statements, calculator, gold-trimmed fountain pen and accounting ledgers on a wooden desk"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 959px) 48vw, 31vw"
                />
              </div>
            </figure>

            <div className="principlesPanel">
              <div className="principles" aria-label="Mission, vision and philosophy">
                {aboutPrinciples.map(({ title, description, Icon }, index) => {
                  const active = index === activePrinciple;
                  const panelId = `principle-panel-${index}`;
                  return (
                    <button
                      className={`principle ${active ? "principleActive" : ""}`}
                      key={title}
                      type="button"
                      onClick={() => handleSelectPrinciple(index)}
                      aria-expanded={active}
                      aria-controls={panelId}
                    >
                      <span className="principleHeader">
                        <span className="principleIdentity">
                          <span className="principleIcon" aria-hidden="true">
                            <Icon size={25} strokeWidth={1.55} />
                          </span>
                          <span className="principleTitle">{title}</span>
                        </span>
                        <span className="principleAction" aria-hidden="true">
                          {active ? "−" : "+"}
                        </span>
                      </span>

                      <span id={panelId} className="principleBody">
                        <span className="principleBodyInner">
                          <span className="principleDescription">{description}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <figure className="sideImageCard sideImageRight">
              <span className="sideImageBracket" aria-hidden="true" />
              <div className="sideImageFrame">
                <Image
                  src={aboutImages.caAdvisory}
                  alt="Brass advisory gavel, executive ledger and pen inside a warm modern Chartered Accountancy office"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 959px) 48vw, 31vw"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>
      {/* CA Expertise Marquee */}
      <section className="ca-expertise" aria-label="Our professional expertise">
        <svg
          className="ca-expertise-wave"
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ce-wave-gold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#DFBE7B" stopOpacity="0.88" />
              <stop offset="22%" stopColor="#E6C987" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#F5DFAA" stopOpacity="0.82" />
              <stop offset="78%" stopColor="#E6C987" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#DFBE7B" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <path
            d="M 0 12 C 260 66 500 0 720 12 C 940 24 1180 66 1440 12 L 1440 76 L 0 76 Z"
            fill="#07172A"
          />
          <path
            className="ca-expertise-wave-stroke"
            d="M 0 12 C 260 66 500 0 720 12 C 940 24 1180 66 1440 12"
            stroke="url(#ce-wave-gold)"
            strokeWidth="1.75"
          />
        </svg>

        <div className="ca-expertise-head">
          <span className="ca-expertise-rule" aria-hidden="true" />
          <h2 className="ca-expertise-title">
            Expertise That Inspires Confidence
          </h2>
          <span className="ca-expertise-rule" aria-hidden="true" />
        </div>

        <div className="ca-marquee">
          <div className="ca-marquee-track">
            {[0, 1].map((group) => (
              <div
                className="ca-marquee-group"
                key={group}
                aria-hidden={group === 1 ? "true" : undefined}
              >
                {caExpertiseItems.map(({ label, Icon }) => (
                  <span className="ca-marquee-item" key={label}>
                    <span className="ca-marquee-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.6} />
                    </span>
                    <span className="ca-marquee-symbol" aria-hidden="true">✦</span>
                    {label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>


<section id="our-journey" className="journey" aria-labelledby="journey-title">

  <div className="journeyStage" ref={journeyStageRef}>

    {/* Journey heading */}
    <div className="journeyHead">
      <p className="kicker">Journey</p>
      <h2 id="journey-title">Our Journey</h2>
    </div>

    {/* DESKTOP HORIZONTAL TIMELINE */}
    <div
      className="journeyDesktopViewport"
      ref={journeyDesktopViewportRef}
    >
      <div
        className="journeyDesktopTrack"
        ref={journeyDesktopTrackRef}
      >

        <div
          className="journeyDesktopRail"
          aria-hidden="true"
        />

        {journeyTimeline.map((milestone, index) => {

          const year =
  "year" in milestone && milestone.year != null
    ? String(milestone.year)
    : String(index + 1);

          const cardSide =
            index % 2 === 0 ? "bottom" : "top";

          return (
            <article
              className="journeyDesktopItem"
              data-card-side={cardSide}
              key={milestone.title}
            >
              <span
                className="journeyDesktopStem"
                aria-hidden="true"
              />

              <span
                className="journeyDesktopDot"
                aria-hidden="true"
              />

              <span className="journeyDesktopYear">
                {year}
              </span>

              <div className="journeyDesktopCard">

                <p className="journeyDesktopLabel">
                  {milestone.label}
                </p>

                <h3>{milestone.title}</h3>

                <div className="journeyDesktopImage">
                  <Image
                    src={milestone.image}
                    alt={milestone.title}
                    fill
                    sizes="(max-width: 1200px) 36vw, 500px"
                  />
                </div>

                <p className="journeyDesktopDescription">
                  {milestone.description}
                </p>

              </div>
            </article>
          );
        })}

      </div>
    </div>

    {/* MOBILE INFINITE MARQUEE */}
    <div
      className="journeyMobileViewport"
      aria-label="Our company journey"
    >
      <div className="journeyMobileTrack">

        {[0, 1].map((copyIndex) => (
          <div
            className="journeyMobileGroup"
            key={copyIndex}
            aria-hidden={copyIndex === 1 ? true : undefined}
          >

            {journeyTimeline.map((milestone, index) => {

              const year =
  "year" in milestone && milestone.year != null
    ? String(milestone.year)
    : String(index + 1);

              return (
                <article
                  className="journeyMobileItem"
                  key={`${copyIndex}-${milestone.title}`}
                >

                  <div className="journeyMobileMarker">

                    <span className="journeyMobileStem" />

                    <span className="journeyMobileDot" />

                    <span className="journeyMobileYear">
                      {year}
                    </span>

                  </div>

                  <div className="journeyMobileCard">

                    <p className="journeyMobileLabel">
                      {milestone.label}
                    </p>

                    <h3>{milestone.title}</h3>

                    <div className="journeyMobileImage">
                      <Image
                        src={milestone.image}
                        alt={milestone.title}
                        fill
                        sizes="78vw"
                      />
                    </div>

                    <p className="journeyMobileDescription">
                      {milestone.description}
                    </p>

                  </div>

                </article>
              );
            })}

          </div>
        ))}

      </div>
    </div>

  </div>

</section>




{/* =========================================
    CA PROFESSIONAL EXPERTISE SECTION
========================================= */}

<section
  className="ca-practice-section"
  aria-labelledby="ca-practice-title"
>
  <div className="ca-practice-container">

    {/* Section heading */}

    <div className="ca-practice-heading">

      <div className="ca-practice-badge">
        <span className="ca-practice-diamond" />
        <p>CA Practice Areas</p>
      </div>

      <h2 id="ca-practice-title">
        Our Professional Expertise
      </h2>

    </div>

    {/* Expertise cards */}

    <div className="ca-practice-grid">

      {caPracticeAreas.map((area, index) => (

        <article
          className="ca-practice-card"
          key={area.title}
        >

          <div className="ca-practice-card-top">

            <span className="ca-practice-number">
              0{index + 1}
            </span>

            <span className="ca-practice-label">
              {area.label}
            </span>

          </div>

          <CAPracticeIcon icon={area.icon} />

          <div className="ca-practice-card-content">

            <h3>{area.title}</h3>

            <p>{area.description}</p>

          </div>

        </article>

      ))}

    </div>

  </div>
</section>


{/* =====================================
    CA FAQ SECTION
===================================== */}

<section className="ca-faq" aria-labelledby="ca-faq-title">

  <div className="ca-faq-container">

    <div className="ca-faq-grid">

      {/* LEFT COLUMN */}

      <div className="ca-faq-left">

        <div className="ca-faq-heading">

          <p className="kicker">FAQ</p>

          <h2 id="ca-faq-title">
            Question &amp;
            <br />
            Answer
          </h2>

        </div>

        {/* EXPERT CONTACT CARD */}

        <div className="ca-faq-expert-card">

          <Image
            src="https://cdn.prod.website-files.com/6a9ea08c02c28ae8aa38c434/6aa2639cedc164171323bd7f_Image%20(Design%20yours)%20(11).webp"
            alt="Professional portrait for consultation"
            width={56}
            height={56}
            unoptimized
            className="ca-faq-avatar"
          />

          <div className="ca-faq-expert-row">

            <div className="ca-faq-expert-copy">

              <p>Let&apos;s help you</p>

              <p>Talk to a CA Expert</p>

            </div>

            <Link
              href="/contact"
              className="ca-faq-expert-link"
              aria-label="Contact our CA expert"
            >

              <span className="ca-faq-arrow-window">

                <span className="ca-faq-arrow-track">

                  {[0, 1].map((item) => (
                    <svg
                      key={item}
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M18.5 12H5M13 6C13 6 19 10.4 19 12S13 18 13 18"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ))}

                </span>

              </span>

            </Link>

          </div>

        </div>

      </div>

      {/* RIGHT COLUMN — FAQ ACCORDION */}

      <div className="ca-faq-list">

        {caFaqItems.map((item, index) => {

          const isOpen = activeFaq === index;

          return (

            <article
              className={`ca-faq-item ${isOpen ? "is-open" : ""}`}
              key={item.question}
            >

              <button
                type="button"
                className="ca-faq-question"
                onClick={() => toggleFaq(index)}
                aria-expanded={isOpen}
                aria-controls={`ca-faq-answer-${index}`}
              >

                <span className="ca-faq-question-text">
                  {item.question}
                </span>

                <span
                  className="ca-faq-icon"
                  aria-hidden="true"
                >

                  <span className="ca-faq-icon-horizontal" />

                  <span className="ca-faq-icon-vertical" />

                </span>

              </button>

              <div
                id={`ca-faq-answer-${index}`}
                className="ca-faq-answer-wrap"
                ref={(element) => {
                  faqAnswerRefs.current[index] = element;
                }}
                role="region"
                aria-labelledby={`ca-faq-question-${index}`}
                aria-hidden={!isOpen}
              >

                <p
                  id={`ca-faq-question-${index}`}
                  className="ca-faq-answer"
                >
                  {item.answer}
                </p>

              </div>

            </article>

          );

        })}

      </div>

    </div>

  </div>

</section>


    </div>
  );
}
