export type ArticleStatus =
  | "draft"
  | "scheduled"
  | "published"
  | "unpublished"
  | "archived";

export type CardLayoutVariant =
  | "standard-card"
  | "horizontal-card"
  | "featured-hero"
  | "minimal-typographic"
  | "bordered-executive"
  | "image-overlay"
  | "compact-update";

export type PresentationPreset =
  | "image-first"
  | "headline-first"
  | "split-editorial"
  | "magazine-cover"
  | "minimal-editorial"
  | "storytelling"
  | "regulatory-brief";

export interface CardLayoutOption {
  value: CardLayoutVariant;
  label: string;
  subtitle: string;
  bestFor: string;
}

export interface PresentationPresetOption {
  value: PresentationPreset;
  label: string;
  subtitle: string;
  bestFor: string;
}

export const CARD_LAYOUT_OPTIONS: CardLayoutOption[] = [
  {
    value: "standard-card",
    label: "Clean Editorial Card",
    subtitle: "Crisp ivory surface, 16:10 image top, refined serif headline",
    bestFor: "General briefings & regular weekly perspectives",
  },
  {
    value: "horizontal-card",
    label: "Horizontal Split Card",
    subtitle: "Wide editorial split with image thumbnail alongside summary",
    bestFor: "Playbooks, operational guides & deep tax briefs",
  },
  {
    value: "featured-hero",
    label: "Featured Full-Width Card",
    subtitle: "Dark midnight navy surface with gold border accent & showcase framing",
    bestFor: "Flagship monthly releases & macroeconomic analysis",
  },
  {
    value: "minimal-typographic",
    label: "Minimal Typographic Card",
    subtitle: "Image-free architectural type card focused on headline weight",
    bestFor: "ICAI guidance notes, committee representations & memos",
  },
  {
    value: "bordered-executive",
    label: "Bordered Executive Card",
    subtitle: "Fine double hairline rule, gold monogram strip & formal cadence",
    bestFor: "Compliance advisories, circulars & portal changes",
  },
  {
    value: "image-overlay",
    label: "Dark Image Overlay Card",
    subtitle: "Full-bleed dark duotone photograph with luminous ivory typography",
    bestFor: "Feature reforms, Finance Act amendments & policy shifts",
  },
  {
    value: "compact-update",
    label: "Compact Regulatory Card",
    subtitle: "Condensed alert-style digest with quick reference metadata",
    bestFor: "Rapid statutory notifications & deadline alerts",
  },
];

export const PRESENTATION_PRESET_OPTIONS: PresentationPresetOption[] = [
  {
    value: "image-first",
    label: "Image-First Editorial",
    subtitle: "Refined headline above wide 16:9 architectural cover frame",
    bestFor: "Flagship commentary, policy reforms & Firm perspectives",
  },
  {
    value: "headline-first",
    label: "Headline-First Executive",
    subtitle: "Large typographic statement led by category, abstract & clean column",
    bestFor: "ICAI circulars, committee notes & analytical memos",
  },
  {
    value: "split-editorial",
    label: "Split 50/50 Hero",
    subtitle: "Balanced two-column header pairing portrait visual with summary",
    bestFor: "Operational playbooks & step-by-step client guidance",
  },
  {
    value: "magazine-cover",
    label: "Magazine Dark Cover",
    subtitle: "Full-width midnight navy editorial cover with gold hairline framing",
    bestFor: "Major macroeconomic data releases & annual tax roundups",
  },
  {
    value: "minimal-editorial",
    label: "Minimalist Research Note",
    subtitle: "Quiet typography-forward reading column with minimal chrome",
    bestFor: "Cross-border taxation, advisory notes & NRI checklists",
  },
  {
    value: "storytelling",
    label: "Wide Cinematic Storytelling",
    subtitle: "Expansive photographic banner with centered editorial pacing",
    bestFor: "Long-form strategic studies & structural transformation pieces",
  },
  {
    value: "regulatory-brief",
    label: "Structured Regulatory Brief",
    subtitle: "Numbered dossier header with compliance status & summary strip",
    bestFor: "CBIC notifications, portal advisories & statutory compliance",
  },
];

export type ArticleBlock =
  | { id: string; type: "paragraph"; content: string; dropCap?: boolean }
  | { id: string; type: "heading2"; content: string; anchorId?: string }
  | { id: string; type: "heading3"; content: string }
  | { id: string; type: "lead"; content: string }
  | {
      id: string;
      type: "quote";
      content: string;
      attribution?: string;
      role?: string;
    }
  | {
      id: string;
      type: "callout";
      title?: string;
      content: string;
      variant?: "gold" | "navy" | "alert" | "neutral";
    }
  | { id: string; type: "bullet-list"; title?: string; items: string[] }
  | { id: string; type: "numbered-list"; title?: string; items: string[] }
  | {
      id: string;
      type: "checklist";
      title?: string;
      items: { label: string; note?: string; checked?: boolean }[];
    }
  | { id: string; type: "key-takeaways"; title?: string; items: string[] }
  | {
      id: string;
      type: "stats-grid";
      title?: string;
      stats: { value: string; label: string; delta?: string }[];
    }
  | {
      id: string;
      type: "comparison-table";
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      id: string;
      type: "timeline";
      title?: string;
      steps: { date: string; title: string; detail: string }[];
    }
  | {
      id: string;
      type: "image";
      url: string;
      alt: string;
      caption?: string;
      wide?: boolean;
    }
  | {
      id: string;
      type: "divider";
      style?: "hairline" | "gold-flourish" | "section-break";
    }
  | {
      id: string;
      type: "faq";
      title?: string;
      items: { question: string; answer: string }[];
    }
  | {
      id: string;
      type: "highlight-box";
      badge?: string;
      heading: string;
      content: string;
    }
  | {
      id: string;
      type: "source-reference";
      label: string;
      url?: string;
      referenceCode?: string;
      note?: string;
    }
  | {
      id: string;
      type: "cta-block";
      eyebrow?: string;
      heading: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
    };

export type ArticleBlockType = ArticleBlock["type"];

export const ARTICLE_BLOCK_CATALOG: {
  type: ArticleBlockType;
  label: string;
  description: string;
}[] = [
  { type: "lead", label: "Lead Paragraph", description: "Opening editorial deck" },
  { type: "paragraph", label: "Rich Paragraph", description: "Body prose (+ optional drop cap)" },
  { type: "heading2", label: "Section Heading (H2)", description: "Major section anchor" },
  { type: "heading3", label: "Subheading (H3)", description: "Sub-topic break" },
  { type: "key-takeaways", label: "Key Takeaways", description: "Executive bullet briefing box" },
  { type: "callout", label: "Editorial Callout", description: "Gold, Navy, or Compliance alert box" },
  { type: "stats-grid", label: "Stats / Metrics Grid", description: "2–4 headline numeric cards" },
  { type: "comparison-table", label: "Comparison Table", description: "Structured data & tax matrix" },
  { type: "timeline", label: "Compliance Timeline", description: "Chronological milestone ladder" },
  { type: "checklist", label: "Action Checklist", description: "Interactive verification steps" },
  { type: "bullet-list", label: "Bullet List", description: "Clean unordered points" },
  { type: "numbered-list", label: "Numbered List", description: "Sequential steps or rules" },
  { type: "quote", label: "Pull Quote", description: "Attributed partner or regulatory quote" },
  { type: "highlight-box", label: "Highlight Card", description: "Framed insight focal box" },
  { type: "image", label: "Embedded Visual", description: "Article photography + caption" },
  { type: "faq", label: "FAQ Accordion", description: "Common questions & guidance" },
  { type: "source-reference", label: "Notification Citation", description: "Inline statutory reference strip" },
  { type: "divider", label: "Section Divider", description: "Hairline or champagne gold ornament" },
  { type: "cta-block", label: "Advisory CTA", description: "Consultation banner to /contact" },
];

export interface NewsSourceRecord {
  label: string;
  url?: string;
  publisher?: string;
  publishedDate?: string;
}

export interface NewsCategoryRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  article_count?: number;
}

export interface NewsArticleRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category_slug: string;
  category_name?: string;
  tags: string[];
  cover_image: string;
  cover_alt: string;
  author: string;
  author_role: string;
  status: ArticleStatus;
  featured: boolean;
  card_layout: CardLayoutVariant;
  presentation_preset: PresentationPreset;
  show_toc: boolean;
  show_key_takeaways: boolean;
  show_sources: boolean;
  blocks: ArticleBlock[];
  sources: NewsSourceRecord[];
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
  reading_time: number;
  published_at: string | null;
  scheduled_for: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleUpsertInput {
  id?: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category_slug: string;
  tags: string[];
  cover_image: string;
  cover_alt: string;
  author: string;
  author_role?: string;
  status: ArticleStatus;
  featured: boolean;
  card_layout: CardLayoutVariant;
  presentation_preset: PresentationPreset;
  show_toc: boolean;
  show_key_takeaways: boolean;
  show_sources: boolean;
  blocks: ArticleBlock[];
  sources: NewsSourceRecord[];
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
  reading_time?: number;
  published_at?: string | null;
  scheduled_for?: string | null;
}

export const STOCK_INSIGHT_IMAGES: { label: string; url: string }[] = [
  { label: "Tax & Regulatory Glass Tower", url: "/images/insights/featured-tax.webp" },
  { label: "Business Advisory & Finance", url: "/images/insights/business-advisory.webp" },
  { label: "Regulatory Gavel & Law", url: "/images/insights/regulatory-gavel.webp" },
  { label: "Taxation Compliance Desk", url: "/images/insights/taxation-itr.webp" },
  { label: "Indirect Tax & GST Systems", url: "/images/services/03_indirect_tax_gst.webp" },
  { label: "Audit & Assurance Architecture", url: "/images/services/04_audit_assurance.webp" },
  { label: "Direct Tax Advisory", url: "/images/services/05_direct_tax_advisory.webp" },
  { label: "Corporate Governance & Law", url: "/images/services/07_corporate_compliance.webp" },
  { label: "Accounting & Financial Reporting", url: "/images/services/01_accounting_financial_services.webp" },
];

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 96);
}

export function formatPublicationDate(isoDate?: string | null): string {
  if (!isoDate) return "Draft Briefing";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function formatIssueStamp(date = new Date()): string {
  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(date);
}

export function extractTextFromBlock(block: ArticleBlock): string {
  switch (block.type) {
    case "paragraph":
    case "heading2":
    case "heading3":
    case "lead":
      return block.content;
    case "quote":
      return [block.content, block.attribution, block.role].filter(Boolean).join(" ");
    case "callout":
      return [block.title, block.content].filter(Boolean).join(" ");
    case "bullet-list":
    case "numbered-list":
    case "key-takeaways":
      return [block.title, ...block.items].filter(Boolean).join(" ");
    case "checklist":
      return [
        block.title,
        ...block.items.map((item) => `${item.label} ${item.note ?? ""}`),
      ]
        .filter(Boolean)
        .join(" ");
    case "stats-grid":
      return [
        block.title,
        ...block.stats.map((s) => `${s.value} ${s.label} ${s.delta ?? ""}`),
      ]
        .filter(Boolean)
        .join(" ");
    case "comparison-table":
      return [
        block.caption,
        ...block.headers,
        ...block.rows.flatMap((row) => row),
      ]
        .filter(Boolean)
        .join(" ");
    case "timeline":
      return [
        block.title,
        ...block.steps.map((s) => `${s.date} ${s.title} ${s.detail}`),
      ]
        .filter(Boolean)
        .join(" ");
    case "image":
      return [block.caption, block.alt].filter(Boolean).join(" ");
    case "faq":
      return [
        block.title,
        ...block.items.map((item) => `${item.question} ${item.answer}`),
      ]
        .filter(Boolean)
        .join(" ");
    case "highlight-box":
      return [block.badge, block.heading, block.content].filter(Boolean).join(" ");
    case "source-reference":
      return [block.label, block.referenceCode, block.note].filter(Boolean).join(" ");
    case "cta-block":
      return [block.eyebrow, block.heading, block.description, block.buttonLabel]
        .filter(Boolean)
        .join(" ");
    case "divider":
      return "";
  }
}

export function calculateReadingTime(
  blocks: ArticleBlock[],
  extras: string[] = []
): number {
  const words = [
    ...extras,
    ...blocks.map((block) => extractTextFromBlock(block)),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 210));
}

export function extractHeadingAnchors(
  blocks: ArticleBlock[]
): { id: string; text: string }[] {
  const seen = new Map<string, number>();
  return blocks
    .filter((b): b is Extract<ArticleBlock, { type: "heading2" }> => b.type === "heading2")
    .map((b) => {
      const base = b.anchorId ? slugify(b.anchorId) : slugify(b.content) || "section";
      const count = (seen.get(base) ?? 0) + 1;
      seen.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      return { id, text: b.content };
    });
}

export function createDefaultBlock(type: ArticleBlockType): ArticleBlock {
  const id = `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  switch (type) {
    case "lead":
      return { id, type, content: "Concise executive framing explaining why this development matters now." };
    case "paragraph":
      return { id, type, content: "Add your analysis, practical interpretation, and client impact commentary here." };
    case "heading2":
      return { id, type, content: "Key Regulatory & Compliance Implications" };
    case "heading3":
      return { id, type, content: "Practical Implementation Steps" };
    case "quote":
      return {
        id,
        type,
        content: "Proactive reconciliation before statutory filing deadlines remains the strongest defence against downstream credit disputes.",
        attribution: "VRA Associates Practice Team",
        role: "Tax & Regulatory Desk",
      };
    case "callout":
      return {
        id,
        type,
        title: "Practice Advisory Note",
        content: "Ensure supporting documentation and ERP mappings are validated prior to period close.",
        variant: "gold",
      };
    case "bullet-list":
      return {
        id,
        type,
        title: "Key Action Items",
        items: [
          "Review impacted transactions across the relevant return period",
          "Reconcile books of account against portal statements",
        ],
      };
    case "numbered-list":
      return {
        id,
        type,
        title: "Sequential Verification Workflow",
        items: [
          "Identify eligible transactions",
          "Prepare documentary support",
          "File updated return disclosures",
        ],
      };
    case "checklist":
      return {
        id,
        type,
        title: "Pre-Filing Readiness Checklist",
        items: [
          { label: "Verify master GSTIN & HSN/SAC codes", note: "Cross-check ERP tables", checked: true },
          { label: "Confirm reconciliation sign-off", note: "Retain working papers", checked: false },
        ],
      };
    case "key-takeaways":
      return {
        id,
        type,
        title: "Executive Takeaways",
        items: [
          "Clear statutory effective date & applicability scope",
          "Direct impact on compliance workflows and working capital",
          "Immediate steps for finance and tax teams",
        ],
      };
    case "stats-grid":
      return {
        id,
        type,
        title: "Key Figures at a Glance",
        stats: [
          { value: "₹2.16L Cr", label: "Headline Volume", delta: "+27.2% YoY" },
          { value: "30 Days", label: "Statutory Window", delta: "Rule 47A" },
          { value: "100%", label: "Digital Verification", delta: "Portal Mandatory" },
        ],
      };
    case "comparison-table":
      return {
        id,
        type,
        caption: "Regulatory Transition Overview",
        headers: ["Parameter", "Earlier Requirement", "Updated Position"],
        rows: [
          ["Filing Mode", "Manual statement upload", "Automated portal validation"],
          ["Documentation", "Consolidated summary", "Item-level disclosure"],
        ],
      };
    case "timeline":
      return {
        id,
        type,
        title: "Implementation Roadmap",
        steps: [
          { date: "Phase 1", title: "Portal Readiness", detail: "Validate schemas & sandbox testing" },
          { date: "Phase 2", title: "Mandatory Cutover", detail: "Full production enforcement" },
        ],
      };
    case "image":
      return {
        id,
        type,
        url: "/images/insights/business-advisory.webp",
        alt: "Corporate financial review table at VRA Associates",
        caption: "Structured review workflows protect audit readiness across reporting cycles.",
      };
    case "divider":
      return { id, type, style: "gold-flourish" };
    case "faq":
      return {
        id,
        type,
        title: "Frequently Asked Questions",
        items: [
          {
            question: "Who does this regulatory update apply to?",
            answer: "Applicability depends on turnover thresholds and transaction nature; review the notification criteria above.",
          },
        ],
      };
    case "highlight-box":
      return {
        id,
        type,
        badge: "CRITICAL COMPLIANCE FOCUS",
        heading: "Strategic Takeaway for Management",
        content: "Align ERP masters and internal approval controls well ahead of cutover dates to prevent blocked credits.",
      };
    case "source-reference":
      return {
        id,
        type,
        label: "Official CBIC / GST Portal Circular Reference",
        url: "https://cbic-gst.gov.in/",
        referenceCode: "Notification / Circular",
        note: "Issued under the Central Goods and Services Tax framework",
      };
    case "cta-block":
      return {
        id,
        type,
        eyebrow: "VRA ASSOCIATES ADVISORY DESK",
        heading: "Need Tailored Implementation Support?",
        description: "Speak with our GST, direct tax, and regulatory specialists to assess impact on your organisation.",
        buttonLabel: "Schedule a Consultation",
        buttonHref: "/contact",
      };
  }
}
