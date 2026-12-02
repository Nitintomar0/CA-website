"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Copy, Plus, Trash2, Upload } from "lucide-react";
import {
  ARTICLE_BLOCK_CATALOG,
  createDefaultBlock,
  type ArticleBlock,
  type ArticleBlockType,
} from "@/lib/news-types";

interface BlockBuilderProps {
  blocks: ArticleBlock[];
  onChange: (nextBlocks: ArticleBlock[]) => void;
}

export function BlockBuilder({ blocks, onChange }: BlockBuilderProps) {
  const [showCatalog, setShowCatalog] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  function updateBlock(index: number, updated: ArticleBlock) {
    const next = [...blocks];
    next[index] = updated;
    onChange(next);
  }

  function moveBlock(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  function duplicateBlock(index: number) {
    const cloned = JSON.parse(JSON.stringify(blocks[index])) as ArticleBlock;
    cloned.id = `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const next = [...blocks];
    next.splice(index + 1, 0, cloned);
    onChange(next);
  }

  function removeBlock(index: number) {
    onChange(blocks.filter((_, idx) => idx !== index));
  }

  function addBlock(type: ArticleBlockType) {
    onChange([...blocks, createDefaultBlock(type)]);
    setShowCatalog(false);
  }

  async function uploadBlockImage(index: number, file: File) {
    const blk = blocks[index];
    if (blk.type !== "image") return;
    setUploadingId(blk.id);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = (await res.json()) as { url?: string };
      if (res.ok && data.url) {
        updateBlock(index, { ...blk, url: data.url });
      }
    } finally {
      setUploadingId(null);
    }
  }

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div>
          <span className="vad-label">Article Content Blocks ({blocks.length})</span>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--vad-muted)" }}>
            Build structured editorial flow across any of 19 specialised CA block types.
          </p>
        </div>
        <button
          type="button"
          className="vad-btn vad-btn--gold vad-btn--sm"
          onClick={() => setShowCatalog((v) => !v)}
        >
          <Plus size={14} aria-hidden="true" />
          {showCatalog ? "Close Block Catalog" : "Add Content Block"}
        </button>
      </div>

      {showCatalog ? (
        <div className="vad-block-catalog">
          <span className="vad-label">Select Block Type to Append</span>
          <div className="vad-block-catalog__grid">
            {ARTICLE_BLOCK_CATALOG.map((item) => (
              <button
                key={item.type}
                type="button"
                className="vad-catalog-btn"
                onClick={() => addBlock(item.type)}
              >
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {blocks.length === 0 ? (
        <div
          style={{
            padding: 24,
            borderRadius: 12,
            border: "1px dashed var(--vad-line-strong)",
            textAlign: "center",
            fontSize: 13,
            color: "var(--vad-muted)",
          }}
        >
          No blocks yet. Click &ldquo;Add Content Block&rdquo; to start composing.
        </div>
      ) : null}

      {blocks.map((block, index) => (
        <div key={block.id} className="vad-block-item">
          <div className="vad-block-item__head">
            <span className="vad-block-item__type">
              #{index + 1} &bull; {block.type}
            </span>
            <div className="vad-block-controls">
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                title="Move block up"
                disabled={index === 0}
                onClick={() => moveBlock(index, -1)}
              >
                <ArrowUp size={13} />
              </button>
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                title="Move block down"
                disabled={index === blocks.length - 1}
                onClick={() => moveBlock(index, 1)}
              >
                <ArrowDown size={13} />
              </button>
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                title="Duplicate block"
                onClick={() => duplicateBlock(index)}
              >
                <Copy size={13} />
              </button>
              <button
                type="button"
                className="vad-btn vad-btn--danger vad-btn--sm"
                title="Delete block"
                onClick={() => removeBlock(index)}
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {block.type === "paragraph" ||
          block.type === "lead" ||
          block.type === "heading2" ||
          block.type === "heading3" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <textarea
                className="vad-textarea"
                rows={block.type.startsWith("heading") ? 2 : 4}
                value={block.content}
                onChange={(e) =>
                  updateBlock(index, { ...block, content: e.target.value })
                }
              />
              {block.type === "paragraph" ? (
                <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                  <input
                    type="checkbox"
                    checked={Boolean(block.dropCap)}
                    onChange={(e) =>
                      updateBlock(index, { ...block, dropCap: e.target.checked })
                    }
                  />
                  Editorial drop-cap first letter
                </label>
              ) : null}
            </div>
          ) : null}

          {block.type === "quote" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <textarea
                className="vad-textarea"
                value={block.content}
                placeholder="Quote text"
                onChange={(e) =>
                  updateBlock(index, { ...block, content: e.target.value })
                }
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <input
                  className="vad-input"
                  placeholder="Attribution"
                  value={block.attribution || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, attribution: e.target.value })
                  }
                />
                <input
                  className="vad-input"
                  placeholder="Role / Desk"
                  value={block.role || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, role: e.target.value })
                  }
                />
              </div>
            </div>
          ) : null}

          {block.type === "callout" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 8 }}>
                <input
                  className="vad-input"
                  placeholder="Callout Title"
                  value={block.title || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, title: e.target.value })
                  }
                />
                <select
                  className="vad-select"
                  value={block.variant || "gold"}
                  onChange={(e) =>
                    updateBlock(index, {
                      ...block,
                      variant: e.target.value as "gold" | "navy" | "alert" | "neutral",
                    })
                  }
                >
                  <option value="gold">Champagne Gold</option>
                  <option value="navy">Midnight Navy</option>
                  <option value="alert">Statutory Alert</option>
                  <option value="neutral">Warm Ivory</option>
                </select>
              </div>
              <textarea
                className="vad-textarea"
                value={block.content}
                onChange={(e) =>
                  updateBlock(index, { ...block, content: e.target.value })
                }
              />
            </div>
          ) : null}

          {block.type === "bullet-list" ||
          block.type === "numbered-list" ||
          block.type === "key-takeaways" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Section title"
                value={block.title || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, title: e.target.value })
                }
              />
              {block.items.map((item, itemIdx) => (
                <div key={`${block.id}_i_${itemIdx}`} style={{ display: "flex", gap: 6 }}>
                  <input
                    className="vad-input"
                    value={item}
                    onChange={(e) => {
                      const nextItems = [...block.items];
                      nextItems[itemIdx] = e.target.value;
                      updateBlock(index, { ...block, items: nextItems });
                    }}
                  />
                  <button
                    type="button"
                    className="vad-btn vad-btn--danger vad-btn--sm"
                    onClick={() =>
                      updateBlock(index, {
                        ...block,
                        items: block.items.filter((_, idx) => idx !== itemIdx),
                      })
                    }
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                style={{ width: "fit-content" }}
                onClick={() =>
                  updateBlock(index, { ...block, items: [...block.items, "New item"] })
                }
              >
                + Add Row
              </button>
            </div>
          ) : null}

          {block.type === "checklist" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Checklist heading"
                value={block.title || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, title: e.target.value })
                }
              />
              {block.items.map((item, itemIdx) => (
                <div
                  key={`${block.id}_chk_${itemIdx}`}
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 6 }}
                >
                  <input
                    className="vad-input"
                    placeholder="Action label"
                    value={item.label}
                    onChange={(e) => {
                      const nextItems = [...block.items];
                      nextItems[itemIdx] = { ...item, label: e.target.value };
                      updateBlock(index, { ...block, items: nextItems });
                    }}
                  />
                  <input
                    className="vad-input"
                    placeholder="Helper note"
                    value={item.note || ""}
                    onChange={(e) => {
                      const nextItems = [...block.items];
                      nextItems[itemIdx] = { ...item, note: e.target.value };
                      updateBlock(index, { ...block, items: nextItems });
                    }}
                  />
                  <button
                    type="button"
                    className="vad-btn vad-btn--danger vad-btn--sm"
                    onClick={() =>
                      updateBlock(index, {
                        ...block,
                        items: block.items.filter((_, idx) => idx !== itemIdx),
                      })
                    }
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                style={{ width: "fit-content" }}
                onClick={() =>
                  updateBlock(index, {
                    ...block,
                    items: [...block.items, { label: "Verification step", note: "", checked: false }],
                  })
                }
              >
                + Add Checklist Step
              </button>
            </div>
          ) : null}

          {block.type === "stats-grid" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Metrics heading"
                value={block.title || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, title: e.target.value })
                }
              />
              {block.stats.map((stat, sIdx) => (
                <div
                  key={`${block.id}_s_${sIdx}`}
                  style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr auto", gap: 6 }}
                >
                  <input
                    className="vad-input"
                    placeholder="Value (₹2.16L Cr)"
                    value={stat.value}
                    onChange={(e) => {
                      const next = [...block.stats];
                      next[sIdx] = { ...stat, value: e.target.value };
                      updateBlock(index, { ...block, stats: next });
                    }}
                  />
                  <input
                    className="vad-input"
                    placeholder="Label"
                    value={stat.label}
                    onChange={(e) => {
                      const next = [...block.stats];
                      next[sIdx] = { ...stat, label: e.target.value };
                      updateBlock(index, { ...block, stats: next });
                    }}
                  />
                  <input
                    className="vad-input"
                    placeholder="Delta (+27%)"
                    value={stat.delta || ""}
                    onChange={(e) => {
                      const next = [...block.stats];
                      next[sIdx] = { ...stat, delta: e.target.value };
                      updateBlock(index, { ...block, stats: next });
                    }}
                  />
                  <button
                    type="button"
                    className="vad-btn vad-btn--danger vad-btn--sm"
                    onClick={() =>
                      updateBlock(index, {
                        ...block,
                        stats: block.stats.filter((_, idx) => idx !== sIdx),
                      })
                    }
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                style={{ width: "fit-content" }}
                onClick={() =>
                  updateBlock(index, {
                    ...block,
                    stats: [...block.stats, { value: "100%", label: "Compliance Score", delta: "" }],
                  })
                }
              >
                + Add Stat Tile
              </button>
            </div>
          ) : null}

          {block.type === "comparison-table" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Table caption"
                value={block.caption || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, caption: e.target.value })
                }
              />
              <input
                className="vad-input"
                placeholder="Headers (comma separated)"
                value={block.headers.join(", ")}
                onChange={(e) => {
                  const headers = e.target.value.split(",").map((h) => h.trim());
                  updateBlock(index, { ...block, headers });
                }}
              />
              {block.rows.map((row, rIdx) => (
                <div key={`${block.id}_tr_${rIdx}`} style={{ display: "flex", gap: 6 }}>
                  <input
                    className="vad-input"
                    value={row.join(" | ")}
                    title="Separate columns with |"
                    onChange={(e) => {
                      const nextRows = [...block.rows];
                      nextRows[rIdx] = e.target.value.split("|").map((c) => c.trim());
                      updateBlock(index, { ...block, rows: nextRows });
                    }}
                  />
                  <button
                    type="button"
                    className="vad-btn vad-btn--danger vad-btn--sm"
                    onClick={() =>
                      updateBlock(index, {
                        ...block,
                        rows: block.rows.filter((_, idx) => idx !== rIdx),
                      })
                    }
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                style={{ width: "fit-content" }}
                onClick={() =>
                  updateBlock(index, {
                    ...block,
                    rows: [...block.rows, block.headers.map(() => "Value")],
                  })
                }
              >
                + Add Table Row (separate cells with |)
              </button>
            </div>
          ) : null}

          {block.type === "timeline" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Timeline title"
                value={block.title || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, title: e.target.value })
                }
              />
              {block.steps.map((step, sIdx) => (
                <div
                  key={`${block.id}_tl_${sIdx}`}
                  style={{ display: "grid", gridTemplateColumns: "0.8fr 1fr 1.4fr auto", gap: 6 }}
                >
                  <input
                    className="vad-input"
                    placeholder="Date"
                    value={step.date}
                    onChange={(e) => {
                      const next = [...block.steps];
                      next[sIdx] = { ...step, date: e.target.value };
                      updateBlock(index, { ...block, steps: next });
                    }}
                  />
                  <input
                    className="vad-input"
                    placeholder="Milestone"
                    value={step.title}
                    onChange={(e) => {
                      const next = [...block.steps];
                      next[sIdx] = { ...step, title: e.target.value };
                      updateBlock(index, { ...block, steps: next });
                    }}
                  />
                  <input
                    className="vad-input"
                    placeholder="Detail"
                    value={step.detail}
                    onChange={(e) => {
                      const next = [...block.steps];
                      next[sIdx] = { ...step, detail: e.target.value };
                      updateBlock(index, { ...block, steps: next });
                    }}
                  />
                  <button
                    type="button"
                    className="vad-btn vad-btn--danger vad-btn--sm"
                    onClick={() =>
                      updateBlock(index, {
                        ...block,
                        steps: block.steps.filter((_, idx) => idx !== sIdx),
                      })
                    }
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                style={{ width: "fit-content" }}
                onClick={() =>
                  updateBlock(index, {
                    ...block,
                    steps: [...block.steps, { date: "Phase", title: "Milestone", detail: "Action" }],
                  })
                }
              >
                + Add Timeline Milestone
              </button>
            </div>
          ) : null}

          {block.type === "image" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  className="vad-input"
                  placeholder="Image URL"
                  value={block.url}
                  onChange={(e) =>
                    updateBlock(index, { ...block, url: e.target.value })
                  }
                />
                <label className="vad-btn vad-btn--outline vad-btn--sm" style={{ cursor: "pointer" }}>
                  <Upload size={13} />
                  {uploadingId === block.id ? "Uploading..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void uploadBlockImage(index, f);
                    }}
                  />
                </label>
              </div>
              <input
                className="vad-input"
                placeholder="Alt description"
                value={block.alt}
                onChange={(e) =>
                  updateBlock(index, { ...block, alt: e.target.value })
                }
              />
              <input
                className="vad-input"
                placeholder="Optional caption"
                value={block.caption || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, caption: e.target.value })
                }
              />
            </div>
          ) : null}

          {block.type === "divider" ? (
            <select
              className="vad-select"
              value={block.style || "gold-flourish"}
              onChange={(e) =>
                updateBlock(index, {
                  ...block,
                  style: e.target.value as "hairline" | "gold-flourish" | "section-break",
                })
              }
            >
              <option value="gold-flourish">Champagne Gold Ornament</option>
              <option value="hairline">Subtle Hairline</option>
              <option value="section-break">Section Break</option>
            </select>
          ) : null}

          {block.type === "faq" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="FAQ section title"
                value={block.title || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, title: e.target.value })
                }
              />
              {block.items.map((faqItem, fIdx) => (
                <div key={`${block.id}_faq_${fIdx}`} style={{ display: "grid", gap: 6, padding: 10, background: "#f7f4ec", borderRadius: 8 }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <input
                      className="vad-input"
                      placeholder="Question"
                      value={faqItem.question}
                      onChange={(e) => {
                        const next = [...block.items];
                        next[fIdx] = { ...faqItem, question: e.target.value };
                        updateBlock(index, { ...block, items: next });
                      }}
                    />
                    <button
                      type="button"
                      className="vad-btn vad-btn--danger vad-btn--sm"
                      onClick={() =>
                        updateBlock(index, {
                          ...block,
                          items: block.items.filter((_, idx) => idx !== fIdx),
                        })
                      }
                    >
                      &times;
                    </button>
                  </div>
                  <textarea
                    className="vad-textarea"
                    rows={2}
                    placeholder="Answer"
                    value={faqItem.answer}
                    onChange={(e) => {
                      const next = [...block.items];
                      next[fIdx] = { ...faqItem, answer: e.target.value };
                      updateBlock(index, { ...block, items: next });
                    }}
                  />
                </div>
              ))}
              <button
                type="button"
                className="vad-btn vad-btn--outline vad-btn--sm"
                style={{ width: "fit-content" }}
                onClick={() =>
                  updateBlock(index, {
                    ...block,
                    items: [...block.items, { question: "Question?", answer: "Detailed guidance." }],
                  })
                }
              >
                + Add FAQ Pair
              </button>
            </div>
          ) : null}

          {block.type === "highlight-box" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Badge label"
                value={block.badge || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, badge: e.target.value })
                }
              />
              <input
                className="vad-input"
                placeholder="Highlight Heading"
                value={block.heading}
                onChange={(e) =>
                  updateBlock(index, { ...block, heading: e.target.value })
                }
              />
              <textarea
                className="vad-textarea"
                value={block.content}
                onChange={(e) =>
                  updateBlock(index, { ...block, content: e.target.value })
                }
              />
            </div>
          ) : null}

          {block.type === "source-reference" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Notification / Circular Label"
                value={block.label}
                onChange={(e) =>
                  updateBlock(index, { ...block, label: e.target.value })
                }
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <input
                  className="vad-input"
                  placeholder="Reference code"
                  value={block.referenceCode || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, referenceCode: e.target.value })
                  }
                />
                <input
                  className="vad-input"
                  placeholder="Official URL (e.g. https://cbic-gst.gov.in/)"
                  value={block.url || ""}
                  onChange={(e) =>
                    updateBlock(index, { ...block, url: e.target.value })
                  }
                />
              </div>
              <input
                className="vad-input"
                placeholder="Context note"
                value={block.note || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, note: e.target.value })
                }
              />
            </div>
          ) : null}

          {block.type === "cta-block" ? (
            <div style={{ display: "grid", gap: 8 }}>
              <input
                className="vad-input"
                placeholder="Eyebrow"
                value={block.eyebrow || ""}
                onChange={(e) =>
                  updateBlock(index, { ...block, eyebrow: e.target.value })
                }
              />
              <input
                className="vad-input"
                placeholder="CTA Heading"
                value={block.heading}
                onChange={(e) =>
                  updateBlock(index, { ...block, heading: e.target.value })
                }
              />
              <textarea
                className="vad-textarea"
                rows={2}
                placeholder="CTA Description"
                value={block.description}
                onChange={(e) =>
                  updateBlock(index, { ...block, description: e.target.value })
                }
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <input
                  className="vad-input"
                  placeholder="Button Label"
                  value={block.buttonLabel}
                  onChange={(e) =>
                    updateBlock(index, { ...block, buttonLabel: e.target.value })
                  }
                />
                <input
                  className="vad-input"
                  placeholder="Target Path (/contact)"
                  value={block.buttonHref}
                  onChange={(e) =>
                    updateBlock(index, { ...block, buttonHref: e.target.value })
                  }
                />
              </div>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
