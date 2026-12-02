"use client";

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { firm } from "@/data/site";

// Existing approved sunlit architectural workplace photograph in project assets.
const HERO_OFFICE_IMAGE =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1500&q=86";

type ContactHeroProps = {
  onStartEnquiry: () => void;
};

export function ContactHero({ onStartEnquiry }: ContactHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const hasSplitText = Boolean(SplitText);
    if (hasSplitText) {
      gsap.registerPlugin(SplitText);
    }

    const mm = gsap.matchMedia();
    const createdSplits: SplitText[] = [];

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const eyebrow = hero.querySelector<HTMLElement>(".vco-hero__eyebrow");
        const title = hero.querySelector<HTMLElement>(".vco-hero__title");
        const italicPhrase = gsap.utils.toArray<HTMLElement>(
          ".vco-hero__title em",
          hero
        );
        const copy = hero.querySelector<HTMLElement>(".vco-hero__copy");
        const actions = hero.querySelector<HTMLElement>(".vco-hero__actions");
        const visual = hero.querySelector<HTMLElement>(".vco-hero__visual");
        const photo = hero.querySelector<HTMLElement>(".vco-hero__photo");
        const archLines = gsap.utils.toArray<SVGPathElement>(
          ".vco-hero__arch-svg path",
          hero
        );

        const tl = gsap.timeline({ delay: 0.05 });

        if (eyebrow) {
          tl.from(
            eyebrow,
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

        if (title) {
          if (hasSplitText) {
            let revealed = false;
            const split = SplitText.create(title, {
              type: "lines",
              mask: "lines",
              linesClass: "vco-split-line",
              aria: "auto",
              autoSplit: true,
              onSplit(self) {
                if (revealed) return;
                revealed = true;
                gsap.from(self.lines, {
                  yPercent: 108,
                  opacity: 0,
                  duration: 0.82,
                  stagger: 0.09,
                  ease: "power3.out",
                  delay: 0.08,
                  clearProps: "opacity,transform",
                });
              },
            });
            createdSplits.push(split);
          } else {
            tl.from(
              title,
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

        if (italicPhrase.length) {
          tl.from(
            italicPhrase,
            {
              opacity: 0.25,
              y: 4,
              duration: 0.68,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.34
          );
        }

        if (copy) {
          tl.from(
            copy,
            {
              y: 14,
              opacity: 0,
              duration: 0.56,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.26
          );
        }

        if (actions) {
          tl.from(
            actions,
            {
              y: 14,
              opacity: 0,
              duration: 0.54,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.36
          );
        }

        if (visual) {
          tl.from(
            visual,
            {
              clipPath: "inset(8% 0% 8% 12% round 26px)",
              duration: 1.02,
              ease: "expo.out",
              clearProps: "clipPath",
            },
            0.08
          );
        }

        if (photo) {
          tl.from(
            photo,
            {
              scale: 1.08,
              duration: 1.18,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.08
          );
        }

        if (archLines.length) {
          tl.from(
            archLines,
            {
              opacity: 0,
              scaleX: 0.86,
              transformOrigin: "left center",
              duration: 0.9,
              stagger: 0.1,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            0.18
          );
        }
      });
    }, hero);

    return () => {
      createdSplits.forEach((s) => s.revert());
      mm.revert();
      ctx.revert();
    };
  }, []);

  const phoneDigits = firm.contactPhone.replace(/[^\d]/g, "");

  return (
    <section className="vco-hero" ref={heroRef} aria-labelledby="contact-title">
      {/* Fine curved champagne-gold architectural contour across hero composition */}
      <svg
        className="vco-hero__arch-svg"
        viewBox="0 0 1440 740"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0,565 C355,525 605,392 895,180 C1075,48 1255,18 1440,42"
          stroke="rgba(214, 166, 75, 0.25)"
          strokeWidth="1.25"
        />
        <path
          d="M0,602 C385,556 638,422 925,212 C1102,78 1270,45 1440,68"
          stroke="rgba(214, 166, 75, 0.12)"
          strokeWidth="1"
        />
      </svg>

      <div className="container vco-hero__grid">
        <div className="vco-hero__content">
          <p className="vco-hero__eyebrow">
            <span className="vco-dash" aria-hidden="true" />
            CONTACT VRA ASSOCIATES
          </p>

          <h1 className="vco-hero__title" id="contact-title">
            Every good decision begins with{" "}
            <em className="vco-em">a conversation.</em>
          </h1>

          <p className="vco-hero__copy">
            Whether you are exploring professional services, discussing a
            business requirement or planning an office visit, we are here to
            help you find the right way forward.
          </p>

          <div className="vco-hero__actions">
            <button
              type="button"
              className="vco-btn vco-btn--gold"
              onClick={onStartEnquiry}
            >
              <span>Start an Enquiry</span>
              <ArrowRight size={16} strokeWidth={1.85} aria-hidden="true" />
            </button>

            <a
              href={`tel:+91${phoneDigits}`}
              className="vco-btn vco-btn--ghost"
              aria-label={`Call our team at +91 ${phoneDigits}`}
            >
              <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Call Our Team · {firm.contactPhone}</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="vco-hero__location-tag">
            <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>GREATER NOIDA WEST · NOIDA</span>
          </div>
        </div>

        <div className="vco-hero__visual-col">
          <div className="vco-hero__visual">
            <div className="vco-hero__visual-frame" aria-hidden="true" />
            <Image
              src={HERO_OFFICE_IMAGE}
              alt="Illustrative sunlit glass conference interior representing a modern professional advisory environment"
              fill
              priority
              sizes="(max-width: 899px) 100vw, 48vw"
              className="vco-hero__photo"
            />
            <div className="vco-hero__photo-scrim" aria-hidden="true" />

            <svg
              className="vco-hero__photo-arc"
              viewBox="0 0 600 180"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M-10,165 C140,115 340,70 610,12"
                stroke="rgba(232, 191, 117, 0.45)"
                strokeWidth="1.25"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
