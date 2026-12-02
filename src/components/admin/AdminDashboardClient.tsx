"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Archive,
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  FolderKanban,
  Globe,
  LogOut,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from "lucide-react";
import type { AdminSessionUser } from "@/lib/admin-auth";
import {
  formatPublicationDate,
  type NewsArticleRecord,
  type NewsCategoryRecord,
} from "@/lib/news-types";
import { ArticleRenderer } from "@/components/news/ArticleRenderer";
import { ArticleEditorClient } from "./ArticleEditorClient";
import "./AdminStudio.css";

interface AdminStatsSummary {
  totalActive: number;
  published: number;
  drafts: number;
  scheduled: number;
  unpublished: number;
  archived: number;
  featured: number;
  trash: number;
  activeCategories: number;
}

interface AdminDashboardClientProps {
  user: AdminSessionUser;
  initialArticles: NewsArticleRecord[];
  initialTrashArticles: NewsArticleRecord[];
  initialCategories: NewsCategoryRecord[];
  initialStats: AdminStatsSummary;
}

type StudioTab = "articles" | "trash" | "categories";

export function AdminDashboardClient({
  user,
  initialArticles,
  initialTrashArticles,
  initialCategories,
  initialStats,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [articles, setArticles] = useState<NewsArticleRecord[]>(initialArticles);
  const [trashArticles, setTrashArticles] =
    useState<NewsArticleRecord[]>(initialTrashArticles);
  const [categories, setCategories] =
    useState<NewsCategoryRecord[]>(initialCategories);
  const [stats, setStats] = useState<AdminStatsSummary>(initialStats);

  const [activeTab, setActiveTab] = useState<StudioTab>("articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [editingArticle, setEditingArticle] = useState<NewsArticleRecord | null | "new">(
    null
  );
  const [previewArticle, setPreviewArticle] = useState<NewsArticleRecord | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{
    article: NewsArticleRecord;
    permanent: boolean;
  } | null>(null);

  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newCatSort, setNewCatSort] = useState(10);
  const [bannerMessage, setBannerMessage] = useState<string>("");
  const [busyId, setBusyId] = useState<string | null>(null);

  async function refreshAllData() {
    const [activeRes, trashRes, catRes] = await Promise.all([
      fetch("/api/admin/articles?status=all"),
      fetch("/api/admin/articles?status=trash"),
      fetch("/api/admin/categories"),
    ]);

    if (activeRes.ok) {
      const data = (await activeRes.json()) as {
        articles: NewsArticleRecord[];
        stats: AdminStatsSummary;
      };
      setArticles(data.articles);
      setStats(data.stats);
    }
    if (trashRes.ok) {
      const tData = (await trashRes.json()) as { articles: NewsArticleRecord[] };
      setTrashArticles(tData.articles);
    }
    if (catRes.ok) {
      const cData = (await catRes.json()) as { categories: NewsCategoryRecord[] };
      setCategories(cData.categories);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function runArticleAction(
    id: string,
    action: "publish" | "unpublish" | "duplicate" | "restore" | "feature" | "unfeature" | "archive"
  ) {
    setBusyId(id);
    setBannerMessage("");
    try {
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        await refreshAllData();
        setBannerMessage(`Action "${action}" completed cleanly.`);
      }
    } finally {
      setBusyId(null);
    }
  }

  async function executeDelete() {
    if (!confirmDelete) return;
    const { article, permanent } = confirmDelete;
    setBusyId(article.id);
    try {
      const res = await fetch(
        `/api/admin/articles/${article.id}${permanent ? "?permanent=true" : ""}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setConfirmDelete(null);
        await refreshAllData();
        setBannerMessage(
          permanent
            ? `Permanently deleted "${article.title}".`
            : `Moved "${article.title}" to Trash.`
        );
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleCreateCategory() {
    if (!newCatName.trim()) return;
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newCatName.trim(),
        description: newCatDesc.trim(),
        sort_order: newCatSort,
      }),
    });
    if (res.ok) {
      setNewCatName("");
      setNewCatDesc("");
      await refreshAllData();
      setBannerMessage("New category created cleanly.");
    }
  }

  async function handleToggleCategory(cat: NewsCategoryRecord) {
    const res = await fetch("/api/admin/categories", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: cat.id, is_active: !cat.is_active }),
    });
    if (res.ok) {
      await refreshAllData();
    }
  }

  async function handleDeleteCategory(cat: NewsCategoryRecord) {
    const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(cat.id)}`, {
      method: "DELETE",
    });
    const payload = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      setBannerMessage(payload.error || "Unable to remove category.");
      return;
    }
    await refreshAllData();
    setBannerMessage(`Removed category "${cat.name}".`);
  }

  const filteredArticles = articles.filter((a) => {
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || a.category_slug === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.slug.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q));
    return matchesStatus && matchesCategory && matchesSearch;
  });

  if (editingArticle !== null) {
    return (
      <div className="vad-root">
        <header className="vad-topbar">
          <div className="vad-topbar__inner">
            <div className="vad-topbar__brand">
              <div className="vad-topbar__monogram">VRA</div>
              <div>
                <h1 className="vad-topbar__title">Editorial Studio</h1>
                <p className="vad-topbar__sub">
                  Signed in as {user.email} &bull; {user.role}
                </p>
              </div>
            </div>
            <div className="vad-topbar__actions">
              <Link href="/news" target="_blank" className="vad-btn vad-btn--outline vad-btn--sm">
                <Globe size={14} /> Public Journal
              </Link>
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                onClick={handleLogout}
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        </header>

        <main className="vad-shell">
          <ArticleEditorClient
            initialArticle={editingArticle === "new" ? null : editingArticle}
            categories={categories}
            onSaved={async (saved) => {
              await refreshAllData();
              setEditingArticle(saved);
            }}
            onCancel={async () => {
              setEditingArticle(null);
              await refreshAllData();
            }}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="vad-root">
      <header className="vad-topbar">
        <div className="vad-topbar__inner">
          <div className="vad-topbar__brand">
            <div className="vad-topbar__monogram">VRA</div>
            <div>
              <h1 className="vad-topbar__title">News &amp; Insights Studio</h1>
              <p className="vad-topbar__sub">
                {user.email} &bull; {user.role}
              </p>
            </div>
          </div>
          <div className="vad-topbar__actions">
            <Link href="/" target="_blank" className="vad-btn vad-btn--outline vad-btn--sm">
              Homepage <ExternalLink size={13} />
            </Link>
            <Link href="/news" target="_blank" className="vad-btn vad-btn--outline vad-btn--sm">
              <Globe size={14} /> Public Journal
            </Link>
            <button
              type="button"
              className="vad-btn vad-btn--gold vad-btn--sm"
              onClick={() => setEditingArticle("new")}
            >
              <Plus size={14} /> New Article
            </button>
            <button
              type="button"
              className="vad-btn vad-btn--outline vad-btn--sm"
              onClick={handleLogout}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="vad-shell">
        <section className="vad-stats" aria-label="Editorial studio metrics">
          <div className="vad-stat-card">
            <span>Published Live</span>
            <strong>{stats.published}</strong>
          </div>
          <div className="vad-stat-card">
            <span>Drafts</span>
            <strong>{stats.drafts}</strong>
          </div>
          <div className="vad-stat-card">
            <span>Scheduled</span>
            <strong>{stats.scheduled}</strong>
          </div>
          <div className="vad-stat-card">
            <span>Unpublished / Archived</span>
            <strong>{stats.unpublished + stats.archived}</strong>
          </div>
          <div className="vad-stat-card">
            <span>Categories Active</span>
            <strong>{stats.activeCategories}</strong>
          </div>
          <div className="vad-stat-card">
            <span>In Trash</span>
            <strong>{stats.trash}</strong>
          </div>
        </section>

        {bannerMessage ? (
          <div
            role="status"
            style={{
              padding: "12px 16px",
              borderRadius: 12,
              background: "#eef8f2",
              border: "1px solid rgba(27,107,67,0.3)",
              color: "var(--vad-success)",
              fontSize: 13.5,
              fontWeight: 600,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{bannerMessage}</span>
            <button
              type="button"
              style={{ border: 0, background: "transparent", cursor: "pointer", fontWeight: 700 }}
              onClick={() => setBannerMessage("")}
            >
              &times;
            </button>
          </div>
        ) : null}

        <div className="vad-nav-tabs">
          <div className="vad-tabs-group">
            <button
              type="button"
              className={`vad-tab-pill ${activeTab === "articles" ? "is-active" : ""}`}
              onClick={() => setActiveTab("articles")}
            >
              Articles ({articles.length})
            </button>
            <button
              type="button"
              className={`vad-tab-pill ${activeTab === "trash" ? "is-active" : ""}`}
              onClick={() => setActiveTab("trash")}
            >
              <Trash2 size={14} /> Trash ({trashArticles.length})
            </button>
            <button
              type="button"
              className={`vad-tab-pill ${activeTab === "categories" ? "is-active" : ""}`}
              onClick={() => setActiveTab("categories")}
            >
              <FolderKanban size={14} /> Categories ({categories.length})
            </button>
          </div>

          <button
            type="button"
            className="vad-btn vad-btn--primary vad-btn--sm"
            onClick={() => setEditingArticle("new")}
          >
            <Plus size={14} /> Compose Article
          </button>
        </div>

        {activeTab === "articles" ? (
          <div style={{ display: "grid", gap: 18 }}>
            <div className="vad-filters-row">
              <input
                className="vad-input"
                placeholder="Filter by title, slug, author, or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className="vad-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="published">Published</option>
                <option value="draft">Drafts</option>
                <option value="scheduled">Scheduled</option>
                <option value="unpublished">Unpublished</option>
                <option value="archived">Archived</option>
              </select>
              <select
                className="vad-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="vad-list">
              {filteredArticles.length === 0 ? (
                <div
                  style={{
                    padding: 36,
                    borderRadius: 14,
                    background: "var(--vad-paper)",
                    border: "1px dashed var(--vad-line-strong)",
                    textAlign: "center",
                    color: "var(--vad-muted)",
                  }}
                >
                  No articles match the current filters.
                </div>
              ) : null}

              {filteredArticles.map((article) => (
                <article key={article.id} className="vad-row-card">
                  <div className="vad-row-card__thumb">
                    <img src={article.cover_image} alt="" />
                  </div>

                  <div className="vad-row-card__main">
                    <div className="vad-row-card__badges">
                      <span
                        className={`vad-status-pill vad-status-pill--${article.status}`}
                      >
                        {article.status}
                      </span>
                      <span className="vad-chip">
                        {article.category_name || article.category_slug}
                      </span>
                      <span className="vad-chip">{article.card_layout}</span>
                      <span className="vad-chip">{article.presentation_preset}</span>
                      {article.featured ? (
                        <span className="vad-chip vad-chip--gold">★ Featured</span>
                      ) : null}
                    </div>
                    <h2 className="vad-row-card__title">{article.title}</h2>
                    <div className="vad-row-card__meta">
                      <span>/{article.slug}</span>
                      <span>&bull;</span>
                      <span>{article.author}</span>
                      <span>&bull;</span>
                      <span>{article.reading_time} min read</span>
                      <span>&bull;</span>
                      <span>
                        Updated {formatPublicationDate(article.updated_at)}
                      </span>
                    </div>
                  </div>

                  <div className="vad-row-card__actions">
                    <button
                      type="button"
                      className="vad-btn vad-btn--primary vad-btn--sm"
                      onClick={() => setEditingArticle(article)}
                    >
                      <Edit3 size={13} /> Edit
                    </button>

                    <button
                      type="button"
                      className="vad-btn vad-btn--outline vad-btn--sm"
                      onClick={() => setPreviewArticle(article)}
                    >
                      <Eye size={13} /> Preview
                    </button>

                    <button
                      type="button"
                      disabled={busyId === article.id}
                      className="vad-btn vad-btn--outline vad-btn--sm"
                      onClick={() =>
                        runArticleAction(
                          article.id,
                          article.status === "published" ? "unpublish" : "publish"
                        )
                      }
                    >
                      {article.status === "published" ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      type="button"
                      disabled={busyId === article.id}
                      className="vad-btn vad-btn--outline vad-btn--sm"
                      onClick={() =>
                        runArticleAction(
                          article.id,
                          article.featured ? "unfeature" : "feature"
                        )
                      }
                      title={article.featured ? "Remove featured pin" : "Feature this article"}
                    >
                      <Star
                        size={13}
                        fill={article.featured ? "#8b6a2b" : "none"}
                        color="#8b6a2b"
                      />
                    </button>

                    <button
                      type="button"
                      disabled={busyId === article.id}
                      className="vad-btn vad-btn--outline vad-btn--sm"
                      onClick={() => runArticleAction(article.id, "duplicate")}
                      title="Duplicate as draft"
                    >
                      <Copy size={13} />
                    </button>

                    <button
                      type="button"
                      disabled={busyId === article.id}
                      className="vad-btn vad-btn--outline vad-btn--sm"
                      onClick={() => runArticleAction(article.id, "archive")}
                      title="Archive article"
                    >
                      <Archive size={13} />
                    </button>

                    <button
                      type="button"
                      disabled={busyId === article.id}
                      className="vad-btn vad-btn--danger vad-btn--sm"
                      onClick={() =>
                        setConfirmDelete({ article, permanent: false })
                      }
                      title="Move to Trash"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "trash" ? (
          <div className="vad-list">
            {trashArticles.length === 0 ? (
              <div
                style={{
                  padding: 40,
                  borderRadius: 14,
                  background: "var(--vad-paper)",
                  border: "1px dashed var(--vad-line-strong)",
                  textAlign: "center",
                  color: "var(--vad-muted)",
                }}
              >
                Trash is empty. Soft-deleted articles appear here for safe recovery or
                permanent deletion.
              </div>
            ) : null}

            {trashArticles.map((article) => (
              <article key={article.id} className="vad-row-card">
                <div className="vad-row-card__thumb">
                  <img src={article.cover_image} alt="" />
                </div>
                <div className="vad-row-card__main">
                  <div className="vad-row-card__badges">
                    <span className="vad-status-pill vad-status-pill--archived">
                      Trashed
                    </span>
                    <span className="vad-chip">
                      {article.category_name || article.category_slug}
                    </span>
                  </div>
                  <h2 className="vad-row-card__title">{article.title}</h2>
                  <div className="vad-row-card__meta">
                    <span>
                      Moved to Trash {formatPublicationDate(article.deleted_at)}
                    </span>
                  </div>
                </div>
                <div className="vad-row-card__actions">
                  <button
                    type="button"
                    disabled={busyId === article.id}
                    className="vad-btn vad-btn--primary vad-btn--sm"
                    onClick={() => runArticleAction(article.id, "restore")}
                  >
                    <RotateCcw size={13} /> Restore
                  </button>
                  <button
                    type="button"
                    disabled={busyId === article.id}
                    className="vad-btn vad-btn--danger-solid vad-btn--sm"
                    onClick={() => setConfirmDelete({ article, permanent: true })}
                  >
                    <Trash2 size={13} /> Delete Permanently
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : null}

        {activeTab === "categories" ? (
          <div style={{ display: "grid", gap: 20 }}>
            <div
              style={{
                padding: 20,
                borderRadius: 14,
                background: "var(--vad-paper)",
                border: "1px solid var(--vad-line)",
                display: "grid",
                gap: 12,
              }}
            >
              <span className="vad-label">Add Editorial Category</span>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.6fr 110px auto", gap: 10 }}>
                <input
                  className="vad-input"
                  placeholder="Category Name"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                />
                <input
                  className="vad-input"
                  placeholder="Short description"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                />
                <input
                  type="number"
                  className="vad-input"
                  value={newCatSort}
                  onChange={(e) => setNewCatSort(Number(e.target.value) || 0)}
                />
                <button
                  type="button"
                  className="vad-btn vad-btn--gold vad-btn--sm"
                  onClick={handleCreateCategory}
                >
                  <Plus size={14} /> Add Category
                </button>
              </div>
            </div>

            <div className="vad-list">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="vad-row-card"
                  style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}
                >
                  <div className="vad-row-card__main">
                    <div className="vad-row-card__badges">
                      <span
                        className={`vad-status-pill ${
                          cat.is_active
                            ? "vad-status-pill--published"
                            : "vad-status-pill--draft"
                        }`}
                      >
                        {cat.is_active ? "Active" : "Hidden"}
                      </span>
                      <span className="vad-chip">/{cat.slug}</span>
                      <span className="vad-chip">
                        {cat.article_count ?? 0} article(s)
                      </span>
                    </div>
                    <h3 className="vad-row-card__title">{cat.name}</h3>
                    <p style={{ margin: 0, fontSize: 13, color: "var(--vad-muted)" }}>
                      {cat.description || "No description provided."}
                    </p>
                  </div>
                  <div className="vad-row-card__actions">
                    <button
                      type="button"
                      className="vad-btn vad-btn--outline vad-btn--sm"
                      onClick={() => handleToggleCategory(cat)}
                    >
                      {cat.is_active ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      className="vad-btn vad-btn--danger vad-btn--sm"
                      onClick={() => handleDeleteCategory(cat)}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </main>

      {/* Draft / Article Modal Preview */}
      {previewArticle ? (
        <div
          className="vad-modal-backdrop"
          onClick={() => setPreviewArticle(null)}
        >
          <div
            className="vad-modal"
            style={{ width: "min(1080px, 96vw)", maxHeight: "90vh", overflowY: "auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="vad-label">
                Editorial Live Preview &bull; Status: {previewArticle.status}
              </span>
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                onClick={() => setPreviewArticle(null)}
              >
                Close Preview
              </button>
            </div>
            <div style={{ border: "1px solid var(--vad-line)", borderRadius: 12, overflow: "hidden" }}>
              <ArticleRenderer article={previewArticle} isPreview />
            </div>
          </div>
        </div>
      ) : null}

      {/* Explicit Delete / Permanent Delete Confirmation Modal */}
      {confirmDelete ? (
        <div
          className="vad-modal-backdrop"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-del-title"
            className="vad-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="confirm-del-title">
              {confirmDelete.permanent
                ? "Permanently Delete Article?"
                : "Move Article to Trash?"}
            </h3>
            <p>
              <strong>&ldquo;{confirmDelete.article.title}&rdquo;</strong>
              <br />
              {confirmDelete.permanent
                ? "This permanently removes the article and all its content blocks from the SQLite database. This action cannot be undone."
                : "This immediately removes the article from public pages (/news, sitemap, and homepage) and moves it to the Trash tab where you can restore it later."}
            </p>
            <div className="vad-modal__actions">
              <button
                type="button"
                className="vad-btn vad-btn--outline"
                onClick={() => setConfirmDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyId === confirmDelete.article.id}
                className="vad-btn vad-btn--danger-solid"
                onClick={executeDelete}
              >
                {confirmDelete.permanent
                  ? "Confirm Permanent Delete"
                  : "Move to Trash"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
