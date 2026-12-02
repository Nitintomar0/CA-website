"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Eye,
  Monitor,
  Plus,
  Save,
  Send,
  Smartphone,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { ArticleCard } from "@/components/news/ArticleCard";
import { ArticleRenderer } from "@/components/news/ArticleRenderer";
import {
  CARD_LAYOUT_OPTIONS,
  PRESENTATION_PRESET_OPTIONS,
  STOCK_INSIGHT_IMAGES,
  calculateReadingTime,
  slugify,
  type ArticleBlock,
  type ArticleStatus,
  type CardLayoutVariant,
  type NewsArticleRecord,
  type NewsCategoryRecord,
  type NewsSourceRecord,
  type PresentationPreset,
} from "@/lib/news-types";
import { BlockBuilder } from "./BlockBuilder";

interface ArticleEditorClientProps {
  initialArticle: NewsArticleRecord | null;
  categories: NewsCategoryRecord[];
  onSaved: (saved: NewsArticleRecord) => void;
  onCancel: () => void;
}

type EditorTab = "content" | "design" | "media" | "seo";

export function ArticleEditorClient({
  initialArticle,
  categories,
  onSaved,
  onCancel,
}: ArticleEditorClientProps) {
  const isEditing = Boolean(initialArticle?.id);
  const defaultCategory = categories[0]?.slug || "gst-indirect-tax";

  const [activeTab, setActiveTab] = useState<EditorTab>("content");
  const [showPreview, setShowPreview] = useState(true);
  const [previewMode, setPreviewMode] = useState<"article" | "card">("article");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");

  const [title, setTitle] = useState(initialArticle?.title || "");
  const [slug, setSlug] = useState(initialArticle?.slug || "");
  const [slugEditedManually, setSlugEditedManually] = useState(Boolean(initialArticle?.slug));
  const [slugAvailability, setSlugAvailability] = useState<{
  slug: string;
  available: boolean;
} | null>(null);
  const [subtitle, setSubtitle] = useState(initialArticle?.subtitle || "");
  const [excerpt, setExcerpt] = useState(initialArticle?.excerpt || "");
  const [categorySlug, setCategorySlug] = useState(
    initialArticle?.category_slug || defaultCategory
  );
  const [tagsText, setTagsText] = useState((initialArticle?.tags || []).join(", "));
  const [author, setAuthor] = useState(initialArticle?.author || "CA Abhishek Tiwari");
  const [authorRole, setAuthorRole] = useState(
    initialArticle?.author_role || "Managing Partner — VRA Associates"
  );
  const [coverImage, setCoverImage] = useState(
    initialArticle?.cover_image || "/images/insights/featured-tax.webp"
  );
  const [coverAlt, setCoverAlt] = useState(initialArticle?.cover_alt || "");
  const [status, setStatus] = useState<ArticleStatus>(initialArticle?.status || "draft");
  const [featured, setFeatured] = useState(Boolean(initialArticle?.featured));
  const [cardLayout, setCardLayout] = useState<CardLayoutVariant>(
    initialArticle?.card_layout || "standard-card"
  );
  const [presentationPreset, setPresentationPreset] = useState<PresentationPreset>(
    initialArticle?.presentation_preset || "image-first"
  );
  const [showToc, setShowToc] = useState(initialArticle?.show_toc ?? true);
  const [showKeyTakeaways, setShowKeyTakeaways] = useState(
    initialArticle?.show_key_takeaways ?? true
  );
  const [showSources, setShowSources] = useState(initialArticle?.show_sources ?? true);
  const [blocks, setBlocks] = useState<ArticleBlock[]>(
    initialArticle?.blocks || [
      {
        id: "blk_init_lead",
        type: "lead",
        content:
          "Concise executive summary outlining the regulatory change and practical client impact.",
      },
      {
        id: "blk_init_h2",
        type: "heading2",
        content: "Key Compliance Implications",
      },
      {
        id: "blk_init_p1",
        type: "paragraph",
        dropCap: true,
        content:
          "Provide structured analysis of notifications, deadlines, and reconciliation safeguards here.",
      },
    ]
  );
  const [sources, setSources] = useState<NewsSourceRecord[]>(
    initialArticle?.sources || [
      {
        label: "Central Board of Indirect Taxes & Customs (CBIC)",
        url: "https://cbic-gst.gov.in/",
        publisher: "CBIC",
      },
    ]
  );
  const [seoTitle, setSeoTitle] = useState(initialArticle?.seo_title || "");
  const [seoDescription, setSeoDescription] = useState(
    initialArticle?.seo_description || ""
  );
  const [seoKeywordsText, setSeoKeywordsText] = useState(
    (initialArticle?.seo_keywords || []).join(", ")
  );
  const [scheduledFor, setScheduledFor] = useState(
    initialArticle?.scheduled_for ? initialArticle.scheduled_for.slice(0, 16) : ""
  );

  const [uploadingCover, setUploadingCover] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "error" | "ok"; text: string } | null>(
    null
  );



  // Real-time slug uniqueness check
  useEffect(() => {
    const clean = slugify(slug);
    if (!clean) return;
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ checkSlug: clean });
        if (initialArticle?.id) params.set("excludeId", initialArticle.id);
        const res = await fetch(`/api/admin/articles?${params.toString()}`);
        if (res.ok) {
          const data = (await res.json()) as { available?: boolean };
          setSlugAvailability({
  slug: clean,
  available: Boolean(data.available),
});
        }
      } catch {
        // Ignore network transient check errors
      }
    }, 260);
    return () => clearTimeout(timer);
  }, [slug, initialArticle?.id]);

  const parsedTags = tagsText
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const parsedSeoKeywords = seoKeywordsText
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  const computedReadingTime = calculateReadingTime(blocks, [title, subtitle, excerpt]);
  const selectedCategoryObj = categories.find((c) => c.slug === categorySlug);

  const currentSlugAvailability =
  slugAvailability?.slug === slugify(slug) ? slugAvailability : null;

  const livePreviewArticle: NewsArticleRecord = {
    id: initialArticle?.id || "preview_draft",
    slug: slugify(slug || title) || "preview-article",
    title: title || "Untitled Editorial Perspective",
    subtitle,
    excerpt:
      excerpt ||
      "Executive digest prepared by VRA Associates covering statutory timelines and client actions.",
    category_slug: categorySlug,
    category_name: selectedCategoryObj?.name || categorySlug,
    tags: parsedTags,
    cover_image: coverImage,
    cover_alt: coverAlt || title || "Editorial briefing visual",
    author: author || "VRA Editorial Desk",
    author_role: authorRole,
    status,
    featured,
    card_layout: cardLayout,
    presentation_preset: presentationPreset,
    show_toc: showToc,
    show_key_takeaways: showKeyTakeaways,
    show_sources: showSources,
    blocks,
    sources,
    seo_title: seoTitle || title,
    seo_description: seoDescription || excerpt,
    seo_keywords: parsedSeoKeywords,
    reading_time: computedReadingTime,
    published_at: initialArticle?.published_at || new Date().toISOString(),
    scheduled_for: scheduledFor || null,
    deleted_at: null,
    created_at: initialArticle?.created_at || new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  async function handleCoverUpload(file: File) {
    setUploadingCover(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setFeedback({ type: "error", text: data.error || "Cover upload failed." });
      } else {
        setCoverImage(data.url);
        setFeedback({ type: "ok", text: "Cover image uploaded cleanly." });
      }
    } catch {
      setFeedback({ type: "error", text: "Upload request failed." });
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleSave(overrideStatus?: ArticleStatus) {
    setFeedback(null);
    if (!title.trim()) {
      setFeedback({ type: "error", text: "Headline title is required." });
      return;
    }

    const effectiveStatus = overrideStatus || status;
    if (effectiveStatus === "scheduled" && !scheduledFor) {
      setFeedback({
        type: "error",
        text: "Please select a future Scheduled Date & Time under Publishing & SEO.",
      });
      setActiveTab("seo");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        slug: slugify(slug || title),
        title: title.trim(),
        subtitle: subtitle.trim(),
        excerpt: excerpt.trim(),
        category_slug: categorySlug,
        tags: parsedTags,
        cover_image: coverImage,
        cover_alt: coverAlt || title.trim(),
        author: author.trim() || "VRA Editorial Desk",
        author_role: authorRole.trim(),
        status: effectiveStatus,
        featured,
        card_layout: cardLayout,
        presentation_preset: presentationPreset,
        show_toc: showToc,
        show_key_takeaways: showKeyTakeaways,
        show_sources: showSources,
        blocks,
        sources,
        seo_title: seoTitle.trim() || title.trim(),
        seo_description: seoDescription.trim() || excerpt.trim(),
        seo_keywords: parsedSeoKeywords,
        scheduled_for:
          effectiveStatus === "scheduled" && scheduledFor
            ? new Date(scheduledFor).toISOString()
            : null,
        published_at:
          effectiveStatus === "published"
            ? initialArticle?.published_at || new Date().toISOString()
            : initialArticle?.published_at ?? null,
      };

      const url = isEditing
        ? `/api/admin/articles/${initialArticle!.id}`
        : "/api/admin/articles";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        article?: NewsArticleRecord;
        error?: string;
      };

      if (!res.ok || !data.article) {
        setFeedback({ type: "error", text: data.error || "Unable to save article." });
        setSaving(false);
        return;
      }

      setStatus(data.article.status);
      setSlug(data.article.slug);
      setFeedback({
        type: "ok",
        text:
          effectiveStatus === "published"
            ? "Article published and live cache invalidated across /news and /."
            : "Article saved cleanly.",
      });
      onSaved(data.article);
    } catch {
      setFeedback({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div className="vad-editor-bar">
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <button
            type="button"
            className="vad-btn vad-btn--outline vad-btn--sm"
            onClick={onCancel}
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Studio
          </button>
          <div>
            <strong style={{ fontSize: 15 }}>
              {isEditing ? `Editing: ${initialArticle?.title}` : "Compose New Insight"}
            </strong>
            <div style={{ fontSize: 12, color: "var(--vad-muted)" }}>
              Est. reading time: {computedReadingTime} min &bull; /news/{slug || "..."}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            className="vad-btn vad-btn--outline vad-btn--sm"
            onClick={() => setShowPreview((v) => !v)}
          >
            <Eye size={14} aria-hidden="true" />
            {showPreview ? "Hide Live Preview" : "Show Live Preview"}
          </button>

          {isEditing && initialArticle?.status === "published" ? (
            <a
              href={`/news/${initialArticle.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="vad-btn vad-btn--outline vad-btn--sm"
            >
              View Live <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : null}

          <button
            type="button"
            disabled={saving}
            className="vad-btn vad-btn--outline vad-btn--sm"
            onClick={() => handleSave()}
          >
            <Save size={14} aria-hidden="true" />
            {saving ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            disabled={saving}
            className="vad-btn vad-btn--gold vad-btn--sm"
            onClick={() => handleSave("published")}
          >
            <Send size={14} aria-hidden="true" />
            {status === "published" ? "Update Published" : "Publish Live"}
          </button>
        </div>
      </div>

      {feedback ? (
        <div
          role="status"
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            border: "1px solid",
            borderColor:
              feedback.type === "error"
                ? "rgba(168,51,40,0.35)"
                : "rgba(27,107,67,0.35)",
            background: feedback.type === "error" ? "#fdf2f1" : "#eef8f2",
            color:
              feedback.type === "error"
                ? "var(--vad-danger)"
                : "var(--vad-success)",
            fontSize: 13.5,
            fontWeight: 600,
          }}
        >
          {feedback.text}
        </div>
      ) : null}

      <div
        className={`vad-editor-workspace ${
          showPreview ? "" : "vad-editor-workspace--solo"
        }`}
      >
        {/* LEFT PANE: Structured Form & Block Studio */}
        <div className="vad-editor-pane">
          <div className="vad-section-tabs">
            {(
              [
                ["content", "1. Content & Blocks"],
                ["design", "2. Layout & Preset"],
                ["media", "3. Cover & Sources"],
                ["seo", "4. Publishing & SEO"],
              ] as [EditorTab, string][]
            ).map(([tabKey, tabLabel]) => (
              <button
                key={tabKey}
                type="button"
                className={`vad-tab-pill ${activeTab === tabKey ? "is-active" : ""}`}
                style={{ padding: "7px 14px", fontSize: 12 }}
                onClick={() => setActiveTab(tabKey)}
              >
                {tabLabel}
              </button>
            ))}
          </div>

          {activeTab === "content" ? (
            <div style={{ display: "grid", gap: 16 }}>
              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-title">
                  Headline Title
                </label>
                <input
                  id="ed-title"
                  className="vad-input"
                  placeholder="Clear editorial headline"
                  value={title}
                  onChange={(e) => {
  const nextTitle = e.target.value;
  setTitle(nextTitle);

  if (!slugEditedManually) {
    setSlug(slugify(nextTitle));
  }
}}
                />
              </div>

              <div className="vad-field">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label className="vad-label" htmlFor="ed-slug">
                    URL Slug (/news/[slug])
                  </label>
                  {currentSlugAvailability !== null ? (
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: currentSlugAvailability.available
                          ? "var(--vad-success)"
                          : "var(--vad-gold-deep)",
                      }}
                    >
                      {currentSlugAvailability.available ? "✓ Unique slug available" : "Auto-suffix will ensure uniqueness"}
                    </span>
                  ) : null}
                </div>
                <input
                  id="ed-slug"
                  className="vad-input"
                  value={slug}
                  onChange={(e) => {
                    setSlugEditedManually(true);
                    setSlug(e.target.value);
                  }}
                />
              </div>

              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-subtitle">
                  Editorial Deck / Subtitle
                </label>
                <textarea
                  id="ed-subtitle"
                  className="vad-textarea"
                  rows={2}
                  placeholder="Supporting context displayed beneath the article headline"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                />
              </div>

              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-excerpt">
                  Card Summary Excerpt
                </label>
                <textarea
                  id="ed-excerpt"
                  className="vad-textarea"
                  rows={2}
                  placeholder="Short punchy takeaway for /news grid & homepage cards"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="vad-field">
                  <label className="vad-label" htmlFor="ed-cat">
                    Category
                  </label>
                  <select
                    id="ed-cat"
                    className="vad-select"
                    value={categorySlug}
                    onChange={(e) => setCategorySlug(e.target.value)}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="vad-field">
                  <label className="vad-label" htmlFor="ed-tags">
                    Tags (comma separated)
                  </label>
                  <input
                    id="ed-tags"
                    className="vad-input"
                    placeholder="GST, CBIC, Audit"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="vad-field">
                  <label className="vad-label" htmlFor="ed-author">
                    Author Name
                  </label>
                  <input
                    id="ed-author"
                    className="vad-input"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>
                <div className="vad-field">
                  <label className="vad-label" htmlFor="ed-author-role">
                    Practice Desk / Designation
                  </label>
                  <input
                    id="ed-author-role"
                    className="vad-input"
                    value={authorRole}
                    onChange={(e) => setAuthorRole(e.target.value)}
                  />
                </div>
              </div>

              <hr style={{ border: 0, height: 1, background: "var(--vad-line)" }} />

              <BlockBuilder blocks={blocks} onChange={setBlocks} />
            </div>
          ) : null}

          {activeTab === "design" ? (
            <div style={{ display: "grid", gap: 20 }}>
              <div>
                <span className="vad-label">1. Listing Card Layout Variant (7 Choices)</span>
                <p style={{ margin: "4px 0 12px", fontSize: 12, color: "var(--vad-muted)" }}>
                  Controls how this article appears inside the public asymmetric `/news` editorial grid.
                </p>
                <div className="vad-option-grid">
                  {CARD_LAYOUT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`vad-option-card ${
                        cardLayout === opt.value ? "is-selected" : ""
                      }`}
                      onClick={() => setCardLayout(opt.value)}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <strong>{opt.label}</strong>
                        {cardLayout === opt.value ? <Check size={14} /> : null}
                      </div>
                      <small>{opt.subtitle}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="vad-label">2. Article Detail Presentation Preset (7 Choices)</span>
                <p style={{ margin: "4px 0 12px", fontSize: 12, color: "var(--vad-muted)" }}>
                  Controls the reading page header composition, visual stage, and editorial cadence.
                </p>
                <div className="vad-option-grid">
                  {PRESENTATION_PRESET_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`vad-option-card ${
                        presentationPreset === opt.value ? "is-selected" : ""
                      }`}
                      onClick={() => setPresentationPreset(opt.value)}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <strong>{opt.label}</strong>
                        {presentationPreset === opt.value ? <Check size={14} /> : null}
                      </div>
                      <small>{opt.subtitle}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: "#ffffff",
                  border: "1px solid var(--vad-line)",
                  display: "grid",
                  gap: 10,
                }}
              >
                <span className="vad-label">3. Reader Utility Controls</span>
                <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={showToc}
                    onChange={(e) => setShowToc(e.target.checked)}
                  />
                  Display Table of Contents in sticky reader sidebar
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={showKeyTakeaways}
                    onChange={(e) => setShowKeyTakeaways(e.target.checked)}
                  />
                  Show Key Takeaways briefing cards
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={showSources}
                    onChange={(e) => setShowSources(e.target.checked)}
                  />
                  Show Source &amp; Further Reading panel + statutory references
                </label>
              </div>
            </div>
          ) : null}

          {activeTab === "media" ? (
            <div style={{ display: "grid", gap: 18 }}>
              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-cover-url">
                  Cover Image URL
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    id="ed-cover-url"
                    className="vad-input"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                  />
                  <label className="vad-btn vad-btn--primary vad-btn--sm" style={{ cursor: "pointer" }}>
                    <Upload size={14} />
                    {uploadingCover ? "Uploading..." : "Upload File"}
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleCoverUpload(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-cover-alt">
                  Cover Image Alt Description (Accessibility &amp; SEO)
                </label>
                <input
                  id="ed-cover-alt"
                  className="vad-input"
                  value={coverAlt}
                  onChange={(e) => setCoverAlt(e.target.value)}
                />
              </div>

              <div>
                <span className="vad-label" style={{ display: "block", marginBottom: 8 }}>
                  Firm Editorial Photography Library
                </span>
                <div className="vad-asset-grid">
                  {STOCK_INSIGHT_IMAGES.map((asset) => (
                    <button
                      key={asset.url}
                      type="button"
                      className={`vad-asset-thumb ${
                        coverImage === asset.url ? "is-selected" : ""
                      }`}
                      onClick={() => setCoverImage(asset.url)}
                    >
                      <img src={asset.url} alt={asset.label} />
                      <span>{asset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <hr style={{ border: 0, height: 1, background: "var(--vad-line)" }} />

              <div style={{ display: "grid", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="vad-label">
                    Official Citations &amp; Further Reading ({sources.length})
                  </span>
                  <button
                    type="button"
                    className="vad-btn vad-btn--outline vad-btn--sm"
                    onClick={() =>
                      setSources([
                        ...sources,
                        { label: "Official Portal Notice", url: "https://cbic-gst.gov.in/", publisher: "CBIC" },
                      ])
                    }
                  >
                    <Plus size={13} /> Add Source
                  </button>
                </div>

                {sources.map((src, sIdx) => (
                  <div
                    key={`ed_src_${sIdx}`}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      background: "#ffffff",
                      border: "1px solid var(--vad-line)",
                      display: "grid",
                      gap: 8,
                    }}
                  >
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        className="vad-input"
                        placeholder="Citation Title"
                        value={src.label}
                        onChange={(e) => {
                          const next = [...sources];
                          next[sIdx] = { ...src, label: e.target.value };
                          setSources(next);
                        }}
                      />
                      <button
                        type="button"
                        className="vad-btn vad-btn--danger vad-btn--sm"
                        onClick={() =>
                          setSources(sources.filter((_, idx) => idx !== sIdx))
                        }
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 0.8fr", gap: 8 }}>
                      <input
                        className="vad-input"
                        placeholder="URL"
                        value={src.url || ""}
                        onChange={(e) => {
                          const next = [...sources];
                          next[sIdx] = { ...src, url: e.target.value };
                          setSources(next);
                        }}
                      />
                      <input
                        className="vad-input"
                        placeholder="Publisher (CBIC, ICAI, PIB)"
                        value={src.publisher || ""}
                        onChange={(e) => {
                          const next = [...sources];
                          next[sIdx] = { ...src, publisher: e.target.value };
                          setSources(next);
                        }}
                      />
                      <input
                        className="vad-input"
                        placeholder="Date note"
                        value={src.publishedDate || ""}
                        onChange={(e) => {
                          const next = [...sources];
                          next[sIdx] = { ...src, publishedDate: e.target.value };
                          setSources(next);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeTab === "seo" ? (
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="vad-field">
                  <label className="vad-label" htmlFor="ed-status">
                    Publication Status
                  </label>
                  <select
                    id="ed-status"
                    className="vad-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                  >
                    <option value="draft">Draft (Hidden)</option>
                    <option value="scheduled">Scheduled (Auto-Publish)</option>
                    <option value="published">Published (Live)</option>
                    <option value="unpublished">Unpublished (Hidden)</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="vad-field">
                  <label className="vad-label" htmlFor="ed-sched">
                    Scheduled For (Local Time)
                  </label>
                  <input
                    id="ed-sched"
                    type="datetime-local"
                    className="vad-input"
                    value={scheduledFor}
                    onChange={(e) => setScheduledFor(e.target.value)}
                  />
                </div>
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: 14,
                  borderRadius: 12,
                  background: "#ffffff",
                  border: "1px solid rgba(198,166,107,0.45)",
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                <Star size={16} color="#8b6a2b" aria-hidden="true" />
                Feature this article at the top of /news &amp; Homepage News Insights section
              </label>

              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-seo-title">
                  SEO Meta Title
                </label>
                <input
                  id="ed-seo-title"
                  className="vad-input"
                  placeholder="Search result title"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                />
              </div>

              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-seo-desc">
                  SEO Meta Description
                </label>
                <textarea
                  id="ed-seo-desc"
                  className="vad-textarea"
                  rows={3}
                  placeholder="140–160 character search snippet"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                />
              </div>

              <div className="vad-field">
                <label className="vad-label" htmlFor="ed-seo-kw">
                  SEO Keywords (comma separated)
                </label>
                <input
                  id="ed-seo-kw"
                  className="vad-input"
                  placeholder="GST India, CBIC notification, Form RFD-01"
                  value={seoKeywordsText}
                  onChange={(e) => setSeoKeywordsText(e.target.value)}
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* RIGHT PANE: Real Shared Component Live Preview */}
        {showPreview ? (
          <div className="vad-preview-pane">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  className={`vad-btn vad-btn--sm ${
                    previewMode === "article" ? "vad-btn--primary" : "vad-btn--outline"
                  }`}
                  onClick={() => setPreviewMode("article")}
                >
                  Article Page View
                </button>
                <button
                  type="button"
                  className={`vad-btn vad-btn--sm ${
                    previewMode === "card" ? "vad-btn--primary" : "vad-btn--outline"
                  }`}
                  onClick={() => setPreviewMode("card")}
                >
                  Grid Card View ({cardLayout})
                </button>
              </div>

              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  className={`vad-btn vad-btn--sm ${
                    previewDevice === "desktop" ? "vad-btn--gold" : "vad-btn--outline"
                  }`}
                  onClick={() => setPreviewDevice("desktop")}
                >
                  <Monitor size={13} /> Desktop
                </button>
                <button
                  type="button"
                  className={`vad-btn vad-btn--sm ${
                    previewDevice === "mobile" ? "vad-btn--gold" : "vad-btn--outline"
                  }`}
                  onClick={() => setPreviewDevice("mobile")}
                >
                  <Smartphone size={13} /> Mobile (390px)
                </button>
              </div>
            </div>

            <div
              className={`vad-preview-viewport ${
                previewDevice === "mobile" ? "vad-preview-viewport--mobile" : ""
              }`}
            >
              {previewMode === "article" ? (
                <ArticleRenderer article={livePreviewArticle} isPreview />
              ) : (
                <div className="vjn-root" style={{ padding: 24 }}>
                  <div style={{ maxWidth: cardLayout === "horizontal-card" || cardLayout === "featured-hero" ? 680 : 420, marginInline: "auto" }}>
                    <ArticleCard article={livePreviewArticle} disableNavigation />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
