"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  FileText,
  Scale,
  Share2,
  UserCheck,
} from "lucide-react";
import type {
  ArticleBlock,
  NewsArticleRecord,
} from "@/lib/news-types";
import {
  extractHeadingAnchors,
  formatPublicationDate,
  slugify,
} from "@/lib/news-types";
import "./NewsJournal.css";

interface ArticleRendererProps {
  article: NewsArticleRecord;
  previous?: NewsArticleRecord | null;
  next?: NewsArticleRecord | null;
  isPreview?: boolean;
}

function ChecklistBlock({
  block,
}: {
  block: Extract<ArticleBlock, { type: "checklist" }>;
}) {
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    block.items.forEach((item, idx) => {
      initial[idx] = Boolean(item.checked);
    });
    return initial;
  });

  return (
    <div className="vjn-blk-checklist">
      {block.title ? <h4>{block.title}</h4> : null}
      {block.items.map((item, idx) => {
        const isChecked = Boolean(checkedMap[idx]);
        return (
          <label key={`${block.id}_${idx}`} className="vjn-check-item">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() =>
                setCheckedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
              }
            />
            <span>
              <strong
                style={{
                  fontWeight: 600,
                  textDecoration: isChecked ? "line-through" : "none",
                  opacity: isChecked ? 0.72 : 1,
                }}
              >
                {item.label}
              </strong>
              {item.note ? <small>{item.note}</small> : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}

export function ArticleRenderer({
  article,
  previous,
  next,
  isPreview = false,
}: ArticleRendererProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const headings = extractHeadingAnchors(article.blocks);
  const readingMinutes = article.reading_time || 4;
  const formattedDate = formatPublicationDate(
    article.published_at || article.scheduled_for || article.updated_at
  );
  const categoryLabel = article.category_name || article.category_slug;
  const hasLeftRail =
    (article.show_toc && headings.length > 0) || !isPreview;

  async function handleCopyLink() {
    try {
      const targetUrl =
        typeof window !== "undefined" ? window.location.href : `/news/${article.slug}`;
      await navigator.clipboard.writeText(targetUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Clipboard fallback unavailable
    }
  }

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or native share unsupported
      }
    }
    void handleCopyLink();
  }

  function renderHeaderByPreset() {
    const breadcrumbEl = !isPreview ? (
      <nav aria-label="Breadcrumb" className="vjn-art-breadcrumb">
        <Link href="/news">
          <ArrowLeft size={14} aria-hidden="true" /> News &amp; Insights
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/news?category=${encodeURIComponent(article.category_slug)}`}>
          {categoryLabel}
        </Link>
      </nav>
    ) : null;

    const metaStrip = (
      <div className="vjn-preset__meta">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <Calendar size={14} aria-hidden="true" />
          <time dateTime={article.published_at || article.updated_at}>
            {formattedDate}
          </time>
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <Clock size={14} aria-hidden="true" />
          {readingMinutes} min read
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <UserCheck size={14} aria-hidden="true" />
          {article.author}
          {article.author_role ? ` — ${article.author_role}` : ""}
        </span>
      </div>
    );

    const preset = article.presentation_preset || "image-first";

    if (preset === "magazine-cover") {
      return (
        <header className="vjn-preset vjn-preset--magazine-cover">
          <div className="vjn-preset--magazine-cover__bg" aria-hidden="true">
            <img src={article.cover_image} alt="" />
            <div className="vjn-preset--magazine-cover__scrim" />
          </div>
          <div className="vjn-container vjn-preset__inner">
            {breadcrumbEl}
            <span className="vjn-badge-gold">{categoryLabel}</span>
            <h1 className="vjn-preset__title" style={{ marginTop: 18 }}>
              {article.title}
            </h1>
            {article.subtitle ? (
              <p className="vjn-preset__subtitle">{article.subtitle}</p>
            ) : null}
            {metaStrip}
          </div>
        </header>
      );
    }

    if (preset === "storytelling") {
      return (
        <header className="vjn-preset vjn-preset--storytelling">
          <div className="vjn-preset--storytelling__bg" aria-hidden="true">
            <img src={article.cover_image} alt="" />
            <div className="vjn-preset--storytelling__scrim" />
          </div>
          <div className="vjn-container vjn-preset__inner vjn-preset__story-wrap">
            {breadcrumbEl}
            <p className="vjn-eyebrow" style={{ justifyContent: "center", marginBottom: 16 }}>
              {categoryLabel}
            </p>
            <h1 className="vjn-preset__title">{article.title}</h1>
            {article.subtitle ? (
              <p className="vjn-preset__subtitle">{article.subtitle}</p>
            ) : null}
            {metaStrip}
          </div>
        </header>
      );
    }

    if (preset === "split-editorial") {
      return (
        <header className="vjn-preset vjn-preset--split-editorial">
          <div className="vjn-container vjn-preset__inner">
            {breadcrumbEl}
            <div className="vjn-preset__split">
              <div>
                <span className="vjn-eyebrow" style={{ marginBottom: 16 }}>
                  {categoryLabel}
                </span>
                <h1 className="vjn-preset__title">{article.title}</h1>
                {article.subtitle ? (
                  <p className="vjn-preset__subtitle">{article.subtitle}</p>
                ) : null}
                {metaStrip}
              </div>
              <div className="vjn-preset__split-media">
                <img
                  src={article.cover_image}
                  alt={article.cover_alt || article.title}
                />
              </div>
            </div>
          </div>
        </header>
      );
    }

    if (preset === "regulatory-brief") {
      return (
        <header className="vjn-preset vjn-preset--regulatory-brief">
          <div className="vjn-container vjn-preset__inner">
            {breadcrumbEl}
            <div className="vjn-dossier-strip">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Scale size={14} aria-hidden="true" />
                Statutory Briefing &bull; {categoryLabel}
              </span>
              <span>Published {formattedDate} &bull; {readingMinutes} Min Read</span>
            </div>
            <h1 className="vjn-preset__title">{article.title}</h1>
            {article.subtitle ? (
              <p className="vjn-preset__subtitle">{article.subtitle}</p>
            ) : null}
            {metaStrip}
          </div>
        </header>
      );
    }

    if (preset === "headline-first") {
      return (
        <header className="vjn-preset vjn-preset--headline-first">
          <div className="vjn-container vjn-preset__inner">
            {breadcrumbEl}
            <span className="vjn-eyebrow" style={{ marginBottom: 14 }}>
              {categoryLabel}
            </span>
            <h1 className="vjn-preset__title">{article.title}</h1>
            {article.subtitle ? (
              <p className="vjn-preset__subtitle">{article.subtitle}</p>
            ) : null}
            {metaStrip}
          </div>
        </header>
      );
    }

    if (preset === "minimal-editorial") {
      return (
        <header className="vjn-preset vjn-preset--minimal-editorial">
          <div className="vjn-container vjn-preset__inner">
            <div className="vjn-preset__minimal-wrap">
              {breadcrumbEl}
              <span className="vjn-eyebrow" style={{ marginBottom: 14 }}>
                {categoryLabel}
              </span>
              <h1 className="vjn-preset__title">{article.title}</h1>
              {article.subtitle ? (
                <p className="vjn-preset__subtitle">{article.subtitle}</p>
              ) : null}
              {metaStrip}
            </div>
          </div>
        </header>
      );
    }

    // Default: "image-first"
    return (
      <header className="vjn-preset vjn-preset--image-first">
        <div className="vjn-container vjn-preset__inner">
          {breadcrumbEl}
          <span className="vjn-eyebrow" style={{ marginBottom: 14 }}>
            {categoryLabel}
          </span>
          <h1 className="vjn-preset__title">{article.title}</h1>
          {article.subtitle ? (
            <p className="vjn-preset__subtitle">{article.subtitle}</p>
          ) : null}
          {metaStrip}
          <div className="vjn-preset__hero-img">
            <img
              src={article.cover_image}
              alt={article.cover_alt || article.title}
            />
          </div>
        </div>
      </header>
    );
  }

  function renderBlock(block: ArticleBlock, index: number) {
    switch (block.type) {
      case "lead":
        return (
          <p key={block.id} className="vjn-blk-lead">
            {block.content}
          </p>
        );
      case "paragraph":
        return (
          <p
            key={block.id}
            className={`vjn-blk-paragraph ${
              block.dropCap ? "vjn-blk-paragraph--dropcap" : ""
            }`}
          >
            {block.content}
          </p>
        );
      case "heading2": {
        const anchor = block.anchorId
          ? slugify(block.anchorId)
          : slugify(block.content) || `section-${index}`;
        return (
          <h2 key={block.id} id={anchor} className="vjn-blk-h2">
            {block.content}
          </h2>
        );
      }
      case "heading3":
        return (
          <h3 key={block.id} className="vjn-blk-h3">
            {block.content}
          </h3>
        );
      case "quote":
        return (
          <blockquote key={block.id} className="vjn-blk-quote">
            <p>&ldquo;{block.content}&rdquo;</p>
            {(block.attribution || block.role) ? (
              <footer>
                {block.attribution}
                {block.role ? ` — ${block.role}` : ""}
              </footer>
            ) : null}
          </blockquote>
        );
      case "callout":
        return (
          <div
            key={block.id}
            className={`vjn-blk-callout vjn-blk-callout--${block.variant || "gold"}`}
          >
            {block.title ? (
              <p className="vjn-blk-callout__title">{block.title}</p>
            ) : null}
            <p className="vjn-blk-callout__body">{block.content}</p>
          </div>
        );
      case "bullet-list":
        return (
          <div key={block.id} className="vjn-blk-list-box">
            {block.title ? <h4>{block.title}</h4> : null}
            <ul className="vjn-blk-list">
              {block.items.map((item, idx) => (
                <li key={`${block.id}_${idx}`}>{item}</li>
              ))}
            </ul>
          </div>
        );
      case "numbered-list":
        return (
          <div key={block.id} className="vjn-blk-list-box">
            {block.title ? <h4>{block.title}</h4> : null}
            <ol className="vjn-blk-list">
              {block.items.map((item, idx) => (
                <li key={`${block.id}_${idx}`}>{item}</li>
              ))}
            </ol>
          </div>
        );
      case "checklist":
        return <ChecklistBlock key={block.id} block={block} />;
      case "key-takeaways":
        if (!article.show_key_takeaways) return null;
        return (
          <aside key={block.id} className="vjn-blk-takeaways">
            <h4>{block.title || "Key Takeaways"}</h4>
            <ul>
              {block.items.map((item, idx) => (
                <li key={`${block.id}_${idx}`}>{item}</li>
              ))}
            </ul>
          </aside>
        );
      case "stats-grid":
        return (
          <div key={block.id} className="vjn-blk-stats">
            {block.title ? (
              <p className="vjn-blk-stats__title">{block.title}</p>
            ) : null}
            <div className="vjn-blk-stats__grid">
              {block.stats.map((stat, idx) => (
                <div key={`${block.id}_${idx}`} className="vjn-stat-tile">
                  <span className="vjn-stat-tile__val">{stat.value}</span>
                  <span className="vjn-stat-tile__label">{stat.label}</span>
                  {stat.delta ? (
                    <span className="vjn-stat-tile__delta">{stat.delta}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        );
      case "comparison-table":
        return (
          <div key={block.id} className="vjn-blk-table-wrap">
            <table className="vjn-blk-table">
              {block.caption ? <caption>{block.caption}</caption> : null}
              <thead>
                <tr>
                  {block.headers.map((header, idx) => (
                    <th key={`${block.id}_h_${idx}`}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr key={`${block.id}_r_${rIdx}`}>
                    {row.map((cell, cIdx) => (
                      <td key={`${block.id}_r_${rIdx}_c_${cIdx}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "timeline":
        return (
          <div key={block.id} className="vjn-blk-timeline">
            {block.title ? <h4>{block.title}</h4> : null}
            {block.steps.map((step, idx) => (
              <div key={`${block.id}_${idx}`} className="vjn-timeline-step">
                <span>{step.date}</span>
                <strong>{step.title}</strong>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        );
      case "image":
        return (
          <figure key={block.id} className="vjn-blk-figure">
            <img src={block.url} alt={block.alt || article.title} loading="lazy" />
            {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          </figure>
        );
      case "divider":
        if (block.style === "gold-flourish") {
          return (
            <div key={block.id} className="vjn-blk-divider--gold-flourish" aria-hidden="true">
              <span style={{ color: "var(--vjn-gold)", fontSize: 14 }}>&diams;</span>
            </div>
          );
        }
        return <hr key={block.id} className="vjn-blk-divider" />;
      case "faq":
        return (
          <div key={block.id} className="vjn-blk-faq">
            {block.title ? <h4>{block.title}</h4> : null}
            {block.items.map((item, idx) => (
              <details key={`${block.id}_${idx}`} className="vjn-faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        );
      case "highlight-box":
        return (
          <div key={block.id} className="vjn-blk-highlight">
            {block.badge ? <span>{block.badge}</span> : null}
            <h4>{block.heading}</h4>
            <p>{block.content}</p>
          </div>
        );
      case "source-reference":
        if (!article.show_sources) return null;
        return (
          <div key={block.id} className="vjn-blk-source-ref">
            <div>
              <strong>{block.label}</strong>
              <small>
                {block.referenceCode ? `${block.referenceCode} — ` : ""}
                {block.note || ""}
              </small>
            </div>
            {block.url ? (
              <a
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="vjn-share-btn"
              >
                Official Portal <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        );
      case "cta-block":
        return (
          <aside key={block.id} className="vjn-blk-cta">
            {block.eyebrow ? <small>{block.eyebrow}</small> : null}
            <h4>{block.heading}</h4>
            <p>{block.description}</p>
            <Link href={block.buttonHref || "/contact"}>
              {block.buttonLabel || "Schedule a Consultation"}{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        );
    }
  }

  return (
    <article className="vjn-root">
      {renderHeaderByPreset()}

      <section className="vjn-body-section">
        <div className="vjn-container">
          <div
            className={`vjn-body-layout ${
              hasLeftRail ? "" : "vjn-body-layout--no-rail"
            }`}
          >
            {hasLeftRail ? (
              <aside className="vjn-rail" aria-label="Article utilities">
                {article.show_toc && headings.length > 0 ? (
                  <div className="vjn-rail__box">
                    <p className="vjn-rail__label">In This Briefing</p>
                    <ul className="vjn-toc-list">
                      {headings.map((heading) => (
                        <li key={heading.id}>
                          <a href={`#${heading.id}`} className="vjn-toc-link">
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {!isPreview ? (
                  <div className="vjn-rail__box">
                    <p className="vjn-rail__label">Share Perspective</p>
                    <div className="vjn-share-row">
                      <button
                        type="button"
                        className="vjn-share-btn"
                        onClick={handleCopyLink}
                      >
                        {copiedLink ? (
                          <>
                            <Check size={14} aria-hidden="true" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" /> Copy Link
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="vjn-share-btn"
                        onClick={handleShare}
                      >
                        <Share2 size={14} aria-hidden="true" /> Share
                      </button>
                    </div>
                  </div>
                ) : null}

                {article.tags.length > 0 ? (
                  <div className="vjn-rail__box">
                    <p className="vjn-rail__label">Topics &amp; Tags</p>
                    <div className="vjn-card__tag-row">
                      {article.tags.map((tag) => (
                        <span key={tag} className="vjn-tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </aside>
            ) : null}

            <div className="vjn-prose">
              {article.blocks.map((block, index) => renderBlock(block, index))}

              {article.show_sources && article.sources.length > 0 ? (
                <section className="vjn-sources-panel" aria-label="Source and further reading">
                  <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <FileText size={18} aria-hidden="true" /> Source &amp; Further Reading
                  </h3>
                  <ul className="vjn-sources-list">
                    {article.sources.map((src, idx) => (
                      <li key={`src_${idx}`}>
                        {src.url ? (
                          <a href={src.url} target="_blank" rel="noopener noreferrer">
                            {src.label}
                          </a>
                        ) : (
                          <span>{src.label}</span>
                        )}
                        {src.publisher ? ` — ${src.publisher}` : ""}
                        {src.publishedDate ? ` (${src.publishedDate})` : ""}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <div className="vjn-disclaimer">
                <strong>Editorial &amp; Statutory Disclaimer:</strong> Published by VRA
                Associates (Chartered Accountants) purely for professional knowledge and
                client awareness based on statutory notifications, circulars, and portal
                releases available as of publication date. Specific business facts may alter
                tax and regulatory outcomes; consult your engagement partner before acting.
              </div>

              {!isPreview && (previous || next) ? (
                <nav aria-label="Adjacent briefings" className="vjn-adjacent">
                  {previous ? (
                    <Link href={`/news/${previous.slug}`} className="vjn-adj-card">
                      <span>Previous Insight</span>
                      <strong>{previous.title}</strong>
                    </Link>
                  ) : (
                    <div />
                  )}
                  {next ? (
                    <Link href={`/news/${next.slug}`} className="vjn-adj-card">
                      <span>Next Insight</span>
                      <strong>{next.title}</strong>
                    </Link>
                  ) : (
                    <div />
                  )}
                </nav>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
