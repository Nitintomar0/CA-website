import Link from "next/link";
import { ArrowUpRight, Bookmark, Calendar, Clock } from "lucide-react";
import type { NewsArticleRecord } from "@/lib/news-types";
import { formatPublicationDate } from "@/lib/news-types";

export function ArticleCard({
  article,
  disableNavigation = false,
}: {
  article: NewsArticleRecord;
  disableNavigation?: boolean;
}) {
  const layout = article.card_layout || "standard-card";
  const categoryLabel = article.category_name || article.category_slug;
  const dateLabel = formatPublicationDate(article.published_at || article.created_at);
  const href = disableNavigation ? "#preview" : `/news/${article.slug}`;

  const innerContent = (
    <>
      {layout === "image-overlay" ? (
        <div className="vjn-card--image-overlay__bg" aria-hidden="true">
          <img src={article.cover_image} alt="" loading="lazy" />
        </div>
      ) : null}

      {layout === "standard-card" ||
      layout === "horizontal-card" ||
      layout === "featured-hero" ||
      layout === "bordered-executive" ? (
        <div className="vjn-card__thumb">
          <img
            src={article.cover_image}
            alt={article.cover_alt || article.title}
            loading="lazy"
          />
        </div>
      ) : null}

      <div className="vjn-card__body">
        {layout === "compact-update" ? (
          <span className="vjn-card--compact-update__pill">
            <Bookmark size={11} aria-hidden="true" /> Regulatory Update
          </span>
        ) : null}

        <span
          className={`vjn-badge-category ${
            layout === "featured-hero" || layout === "image-overlay"
              ? "vjn-badge-category--light"
              : ""
          }`}
        >
          {categoryLabel}
        </span>

        <h3 className="vjn-card__title">{article.title}</h3>

        {layout !== "compact-update" ? (
          <p className="vjn-card__excerpt">{article.excerpt}</p>
        ) : null}

        {layout === "minimal-typographic" && article.tags.length > 0 ? (
          <div className="vjn-card__tag-row">
            {article.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="vjn-tag-chip">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="vjn-card__footer">
          <div className="vjn-meta-line">
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Calendar size={12} aria-hidden="true" /> {dateLabel}
            </span>
            <span>&bull;</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <Clock size={12} aria-hidden="true" /> {article.reading_time} min
            </span>
          </div>
          <span className="vjn-card__arrow" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </>
  );

  return (
    <article className={`vjn-card vjn-card--${layout}`} data-layout={layout}>
      {disableNavigation ? (
        <div className="vjn-card__link">{innerContent}</div>
      ) : (
        <Link href={href} className="vjn-card__link">
          {innerContent}
        </Link>
      )}
    </article>
  );
}
