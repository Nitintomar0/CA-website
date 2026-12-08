"use client";

import { gsap } from "gsap";
import { Minus, Plus } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import type { ServiceFAQItem } from "@/data/service-pages";
import "./ServiceShared.css";

type Props = {
  items: ServiceFAQItem[];
  title?: string;
  eyebrow?: string;
  theme?: "white" | "ivory" | "navy" | "charcoal";
};

export function ServiceFAQ({
  items,
  title = "Questions, clearly answered.",
  eyebrow = "Useful context",
  theme = "white",
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const answersRef = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    answersRef.current.forEach((answer, index) => {
      if (!answer) return;
      const isOpen = index === openIndex;
      gsap.killTweensOf(answer);
      gsap.set(answer, { overflow: "hidden" });
      gsap.to(answer, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        duration: reduceMotion ? 0 : 0.42,
        ease: "power3.inOut",
      });
    });
  }, [openIndex]);

  return (
    <section
      className={`svc-faq svc-faq--${theme}`}
      aria-labelledby="service-faq-title"
    >
      <div className="svc-faq__grid">
        <div className="svc-faq__heading">
          <p className="svc-faq__eyebrow">{eyebrow}</p>
          <h2 id="service-faq-title" className="svc-faq__title">
            {title}
          </h2>
          <p className="svc-faq__desc">
            Every engagement is tailored to the facts at hand. These answers
            explain how we approach the conversation.
          </p>
        </div>

        <div className="svc-faq__items">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `service-faq-answer-${index}`;
            return (
              <article
                className={`svc-faq__item ${isOpen ? "is-open" : ""}`}
                key={item.question}
              >
                <h3>
                  <button
                    type="button"
                    className="svc-faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus aria-hidden="true" size={18} />
                    ) : (
                      <Plus aria-hidden="true" size={18} />
                    )}
                  </button>
                </h3>
                <div
                  id={answerId}
                  className="svc-faq__answer"
                  ref={(element) => {
                    answersRef.current[index] = element;
                  }}
                  style={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
