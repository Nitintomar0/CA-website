"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import type { NewsArticleRecord } from "@/lib/news-types";
import { ArticleCard } from "./ArticleCard";
import { ArticleRenderer } from "./ArticleRenderer";
import "./NewsJournal.css";

interface NewsArticleClientProps {
  article: NewsArticleRecord;
  relatedArticles: NewsArticleRecord[];
  previous: NewsArticleRecord | null;
  next: NewsArticleRecord | null;
}

export function NewsArticleClient({
  article,
  relatedArticles,
  previous,
  next,
}: NewsArticleClientProps) {
  const [progress, setProgress] = useState(0);
  const articleWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function updateProgress() {
      if (!articleWrapRef.current) return;
      const el = articleWrapRef.current;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight * 0.7);
      const passed = Math.max(0, -rect.top);
      const pct = Math.min(100, Math.round((passed / totalScrollable) * 100));
      setProgress(pct);
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(SplitText);
    const ctx = gsap.context(() => {
      const h1 = articleWrapRef.current?.querySelector(".vjn-preset__title");
      if (h1) {
        const split = new SplitText(h1, { type: "lines" });
        gsap.from(split.lines, {
          yPercent: 24,
          opacity: 0,
          duration: 0.78,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
    }, articleWrapRef);

    return () => ctx.revert();
  }, [article.id]);

  return (
    <div id="main-content" ref={articleWrapRef}>
      <div className="vjn-progress-track" aria-hidden="true">
        <div
          className="vjn-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ArticleRenderer article={article} previous={previous} next={next} />

      {relatedArticles.length > 0 ? (
        <section className="vjn-root vjn-related-section" aria-label="Further Perspectives">
          <div className="vjn-container">
            <div className="vjn-section-bar">
              <h2 className="vjn-section-bar__title">Related Insights &amp; Briefings</h2>
              <span className="vjn-section-bar__count">Continue Reading</span>
            </div>
            <div className="vjn-grid">
              {relatedArticles.map((item) => (
                <ArticleCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
