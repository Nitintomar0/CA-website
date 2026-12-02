"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  extractTextFromBlock,
  formatIssueStamp,
  formatPublicationDate,
  type NewsArticleRecord,
  type NewsCategoryRecord,
} from "@/lib/news-types";
import { ArticleCard } from "./ArticleCard";
import "./NewsJournal.css";

interface NewsPageClientProps {
  articles: NewsArticleRecord[];
  categories: NewsCategoryRecord[];
}

const INITIAL_PAGE_SIZE = 6;

export function NewsPageClient({ articles, categories }: NewsPageClientProps) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);

  const rootRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const issueStamp = useMemo(() => formatIssueStamp(), []);

  // Sync URL query params cleanly without full page reload
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (activeCategory && activeCategory !== "all") {
      url.searchParams.set("category", activeCategory);
    } else {
      url.searchParams.delete("category");
    }
    if (searchQuery.trim()) {
      url.searchParams.set("q", searchQuery.trim());
    } else {
      url.searchParams.delete("q");
    }
    window.history.replaceState(null, "", url.pathname + url.search);
  }, [activeCategory, searchQuery]);

  // GSAP Hero SplitText + Grid Stagger
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);
    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        const split = new SplitText(headlineRef.current, { type: "lines" });
        gsap.from(split.lines, {
          yPercent: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      gsap.from(".vjn-featured-section", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform",
      });

      const cards = gsap.utils.toArray<HTMLElement>(".vjn-grid .vjn-card");
      if (cards.length > 0) {
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".vjn-grid",
            start: "top 86%",
            once: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const catMatch =
        activeCategory === "all" || article.category_slug === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;

      const haystack = [
        article.title,
        article.subtitle,
        article.excerpt,
        article.category_name || article.category_slug,
        article.author,
        ...article.tags,
        ...article.blocks.map((b) => extractTextFromBlock(b)),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, activeCategory, searchQuery]);

  const isDefaultAllView = activeCategory === "all" && !searchQuery.trim();
  const featuredArticle = useMemo(() => {
    if (!isDefaultAllView || filteredArticles.length === 0) return null;
    return filteredArticles.find((a) => a.featured) ?? filteredArticles[0];
  }, [filteredArticles, isDefaultAllView]);

  const gridArticles = useMemo(() => {
    if (!featuredArticle) return filteredArticles;
    return filteredArticles.filter((a) => a.id !== featuredArticle.id);
  }, [filteredArticles, featuredArticle]);

  const displayedGridArticles = gridArticles.slice(0, visibleCount);
  const hasMore = displayedGridArticles.length < gridArticles.length;

  function handleCategorySelect(slug: string) {
    setActiveCategory(slug);
    setVisibleCount(INITIAL_PAGE_SIZE);
  }

  function resetAllFilters() {
    setActiveCategory("all");
    setSearchQuery("");
    setVisibleCount(INITIAL_PAGE_SIZE);
  }

  return (
    <div id="main-content" ref={rootRef} className="vjn-root">
      {/* ── Editorial Masthead Hero ────────────────────────────────────────── */}
      <section className="vjn-hero" aria-label="Journal introduction">
        <svg
          className="vjn-hero__waves"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-60 320 C 260 210, 560 400, 920 260 C 1180 160, 1340 240, 1500 170"
            stroke="#C6A66B"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <path
            d="M-60 355 C 290 250, 610 415, 960 290 C 1220 190, 1360 270, 1500 205"
            stroke="#C6A66B"
            strokeWidth="0.9"
            strokeOpacity="0.28"
          />
        </svg>

        <div className="vjn-container vjn-hero__grid">
          <div>
            <div className="vjn-hero__eyebrow-row">
              <p className="vjn-eyebrow">VRA Associates &bull; Editorial Journal</p>
              <span className="vjn-issue-pill">
                <Calendar size={12} aria-hidden="true" /> {issueStamp} Edition
              </span>
            </div>

            <h1 ref={headlineRef} className="vjn-hero__title">
              Regulatory Intelligence &amp; <em>Advisory Perspectives</em>
            </h1>

            <p className="vjn-hero__lead">
              Independent briefings on Indian GST reforms, CBIC notifications,
              direct tax compliance, ICAI technical pronouncements, and financial
              governance from VRA Associates — Chartered Accountants.
            </p>
          </div>

          <aside className="vjn-hero__meta-card" aria-label="Publication overview">
            <div className="vjn-hero__meta-stat-row">
              <div>
                <span className="vjn-hero__meta-num">{articles.length}</span>
                <span className="vjn-hero__meta-label">Published Briefings</span>
              </div>
              <div>
                <span className="vjn-hero__meta-num">{categories.length}</span>
                <span className="vjn-hero__meta-label">Practice Desks</span>
              </div>
            </div>
            <p className="vjn-hero__meta-note">
              Every perspective is authored and reviewed against official
              CBIC, Ministry of Finance, CBDT and ICAI technical releases.
            </p>
          </aside>
        </div>
      </section>

      {/* ── Horizontal Scrollable Category Navigation & Search ────────────── */}
      <div className="vjn-filter-bar" role="region" aria-label="Filter insights">
        <div className="vjn-container vjn-filter-bar__inner">
          <div className="vjn-cats-wrap">
            <div className="vjn-cats" role="tablist" aria-label="Insight categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                className={`vjn-cat-tab ${activeCategory === "all" ? "is-active" : ""}`}
                onClick={() => handleCategorySelect("all")}
              >
                All Insights
                <span className="vjn-cat-tab__count">({articles.length})</span>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.slug}
                  className={`vjn-cat-tab ${
                    activeCategory === cat.slug ? "is-active" : ""
                  }`}
                  onClick={() => handleCategorySelect(cat.slug)}
                >
                  {cat.name}
                  {typeof cat.article_count === "number" ? (
                    <span className="vjn-cat-tab__count">({cat.article_count})</span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          <div className="vjn-search">
            <Search size={15} className="vjn-search__icon" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search insights by keyword, section or notification"
              className="vjn-search__input"
              placeholder="Search GST, REG-38, RCM..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(INITIAL_PAGE_SIZE);
              }}
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search query"
                className="vjn-search__clear"
                onClick={() => setSearchQuery("")}
              >
                <X size={13} />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* ── Journal Body ───────────────────────────────────────────────────── */}
      <main className="vjn-main">
        <div className="vjn-container">
          {featuredArticle ? (
            <section
              className="vjn-featured-section"
              aria-label="Featured perspective"
            >
              <Link
                href={`/news/${featuredArticle.slug}`}
                className="vjn-featured-card"
              >
                <div className="vjn-featured-card__media">
                  <img
                    src={featuredArticle.cover_image}
                    alt={featuredArticle.cover_alt || featuredArticle.title}
                  />
                  <div className="vjn-featured-card__scrim" />
                </div>

                <div className="vjn-featured-card__body">
                  <div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span className="vjn-badge-gold">
                        <Sparkles size={11} aria-hidden="true" /> Featured Insight
                      </span>
                      <span className="vjn-badge-category vjn-badge-category--light">
                        {featuredArticle.category_name || featuredArticle.category_slug}
                      </span>
                    </div>

                    <h2 className="vjn-featured-card__title">
                      {featuredArticle.title}
                    </h2>

                    <p className="vjn-featured-card__excerpt">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="vjn-featured-card__footer">
                    <div className="vjn-meta-line vjn-meta-line--light">
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <Calendar size={13} aria-hidden="true" />
                        {formatPublicationDate(featuredArticle.published_at)}
                      </span>
                      <span>&bull;</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <Clock size={13} aria-hidden="true" />
                        {featuredArticle.reading_time} min read
                      </span>
                    </div>

                    <span className="vjn-read-cta">
                      Read Briefing <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </section>
          ) : null}

          <div className="vjn-section-bar">
            <h2 className="vjn-section-bar__title">
              {activeCategory === "all"
                ? searchQuery.trim()
                  ? `Search Results for "${searchQuery.trim()}"`
                  : "Latest Briefings & Perspectives"
                : categories.find((c) => c.slug === activeCategory)?.name ||
                  "Selected Insights"}
            </h2>
            <span className="vjn-section-bar__count">
              Showing {displayedGridArticles.length + (featuredArticle ? 1 : 0)} of{" "}
              {filteredArticles.length} insight{filteredArticles.length === 1 ? "" : "s"}
            </span>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="vjn-empty">
              <h3>No insights matched your criteria</h3>
              <p>
                No published briefings matched your current category or search
                query. Clear filters to return to the full VRA Associates editorial
                archive.
              </p>
              <button
                type="button"
                className="vjn-btn-load"
                onClick={resetAllFilters}
              >
                <RotateCcw size={14} aria-hidden="true" /> Reset All Filters
              </button>
            </div>
          ) : (
            <>
              {displayedGridArticles.length > 0 ? (
                <div className="vjn-grid">
                  {displayedGridArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              ) : null}

              {hasMore ? (
                <div className="vjn-load-more">
                  <button
                    type="button"
                    className="vjn-btn-load"
                    onClick={() => setVisibleCount((c) => c + INITIAL_PAGE_SIZE)}
                  >
                    Load More Perspectives <ChevronDown size={15} aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
