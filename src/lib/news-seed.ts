import type {
  ArticleBlock,
  ArticleUpsertInput,
  NewsCategoryRecord,
} from "./news-types";
import { calculateReadingTime } from "./news-types";

export const SEED_CATEGORIES: Omit<
  NewsCategoryRecord,
  "id" | "created_at" | "updated_at" | "article_count"
>[] = [
  {
    slug: "gst-indirect-tax",
    name: "GST & Indirect Tax",
    description:
      "Goods & Services Tax collections, CBIC notifications, GSTN advisories, e-invoicing and refund compliance.",
    sort_order: 1,
    is_active: true,
  },
  {
    slug: "income-tax",
    name: "Income Tax",
    description:
      "Direct tax planning, residential status, TDS rules, cross-border obligations and Finance Act reforms.",
    sort_order: 2,
    is_active: true,
  },
  {
    slug: "corporate-business",
    name: "Corporate & Business",
    description:
      "Commercial discounting structures, MCA governance, entity structuring and working-capital advisory.",
    sort_order: 3,
    is_active: true,
  },
  {
    slug: "audit-assurance",
    name: "Audit & Assurance",
    description:
      "Statutory audit standards, reconciliation controls, internal control frameworks and reporting readiness.",
    sort_order: 4,
    is_active: true,
  },
  {
    slug: "icai-updates",
    name: "ICAI Updates",
    description:
      "Technical guides, Indirect Taxes Committee representations, guidance notes and member publications.",
    sort_order: 5,
    is_active: true,
  },
  {
    slug: "regulatory-updates",
    name: "Regulatory Updates",
    description:
      "Rule amendments, portal workflows, statutory deadlines and enforcement cutover mandates.",
    sort_order: 6,
    is_active: true,
  },
  {
    slug: "finance-economy",
    name: "Finance & Economy",
    description:
      "Macroeconomic revenue trends, trade flows, domestic consumption indicators and fiscal commentary.",
    sort_order: 7,
    is_active: true,
  },
];

function withReadingTime(
  draft: Omit<ArticleUpsertInput, "reading_time">
): ArticleUpsertInput {
  return {
    ...draft,
    reading_time: calculateReadingTime(draft.blocks, [
      draft.title,
      draft.subtitle,
      draft.excerpt,
    ]),
  };
}

const seedArticle1Blocks: ArticleBlock[] = [
  {
    id: "a1_lead",
    type: "lead",
    content:
      "Provisional Ministry of Finance data shows India’s gross GST collections jumping 27.2% year-on-year to ₹2,16,548 crore in November 2026—signalling broad-based festive and industrial momentum alongside heightened refund velocity across export corridors.",
  },
  {
    id: "a1_stats",
    type: "stats-grid",
    title: "November 2026 Provisional Revenue Snapshot",
    stats: [
      { value: "₹2,16,548 Cr", label: "Gross GST Revenue", delta: "+27.2% YoY" },
      { value: "₹1,77,682 Cr", label: "Net GST Revenue", delta: "+16.8% YoY" },
      { value: "₹38,865 Cr", label: "Total Refunds Disbursed", delta: "+113.6% YoY" },
      { value: "₹16.94L Cr", label: "Apr–Nov FY27 Gross", delta: "+14.8% YoY" },
    ],
  },
  {
    id: "a1_takeaways",
    type: "key-takeaways",
    title: "What Finance Leaders Should Note",
    items: [
      "Gross collections surged 27.2% over November 2025 (₹1,70,276 crore), driven by both domestic activity (+22.2% YoY) and import IGST inflows (+40.7% YoY).",
      "Total refunds more than doubled to ₹38,865 crore (+113.6% YoY), keeping net GST growth measured at 16.8% YoY (₹1,77,682 crore).",
      "IGST accounted for ₹1,25,702 crore of the monthly tally, reinforcing heightened scrutiny on interstate supply reconciliations and IMS credit matching.",
      "Cumulative FY 2026–27 gross collections (April–November) reached ₹16.94 lakh crore (+14.8% YoY), with net cumulative inflows at ₹14.47 lakh crore (+13.1% YoY).",
    ],
  },
  {
    id: "a1_h2_breakdown",
    type: "heading2",
    content: "Component-Wise Revenue Architecture",
    anchorId: "component-breakdown",
  },
  {
    id: "a1_p1",
    type: "paragraph",
    dropCap: true,
    content:
      "A closer inspection of the November 2026 component split underscores how evenly India’s indirect tax base is expanding across domestic manufacturing, services and cross-border imports. Domestic gross receipts reached ₹1,51,850 crore—a 22.2% advance over the prior year—while import-linked GST collections rose 40.7% to ₹64,697 crore, reflecting resilient capital goods and input procurement ahead of the Q4 cycle.",
  },
  {
    id: "a1_table",
    type: "comparison-table",
    caption: "November 2026 vs November 2025 GST Collection Split (Provisional, in ₹ Crore)",
    headers: ["Revenue Metric", "Nov 2026 (Provisional)", "YoY Change", "Operational Signal"],
    rows: [
      ["Gross GST Collection", "₹2,16,548 Cr", "+27.2%", "Strong Q3 transaction velocity"],
      ["CGST / SGST / IGST Split", "₹40,925 / ₹49,921 / ₹1,25,702 Cr", "Broad-based expansion", "High interstate & import share"],
      ["Domestic GST Gross", "₹1,51,850 Cr", "+22.2%", "Healthy domestic consumption"],
      ["Import GST Gross", "₹64,697 Cr", "+40.7%", "Elevated customs IGST throughput"],
      ["Total Refunds Issued", "₹38,865 Cr", "+113.6%", "Domestic ₹26,813 Cr; Export/ICEGATE ₹12,053 Cr"],
      ["Net GST Revenue", "₹1,77,682 Cr", "+16.8%", "Sustained fiscal headroom"],
    ],
  },
  {
    id: "a1_h2_audit",
    type: "heading2",
    content: "Why Refund Acceleration Matters for Working Capital & Compliance",
    anchorId: "refund-acceleration",
  },
  {
    id: "a1_p2",
    type: "paragraph",
    content:
      "The standout operational signal in November’s data is the 113.6% year-on-year surge in total refunds to ₹38,865 crore—split between ₹26,813 crore in domestic refunds and ₹12,053 crore routed through export and ICEGATE channels. With the Finance Act, 2026 provisional refund reforms now active alongside stricter item-level RFD-01 statement validation, revenue authorities are pairing faster legitimate liquidity release with tighter automated anomaly screening.",
  },
  {
    id: "a1_callout",
    type: "callout",
    variant: "gold",
    title: "VRA Associates Practice Advisory",
    content:
      "High import IGST volumes and expanded provisional refunds mean GSTR-2B / IMS mismatches and ICEGATE Bill of Entry discrepancies attract immediate system flags. CFOs should enforce monthly BoE-to-GSTR-2B tie-outs prior to filing GSTR-3B.",
  },
  {
    id: "a1_h3_actions",
    type: "heading3",
    content: "Year-End Fiscal Readiness Priorities",
  },
  {
    id: "a1_list",
    type: "bullet-list",
    items: [
      "Audit November–December GSTR-1 vs GSTR-3B outward tax liabilities against e-way bill and IRN registries.",
      "Track ICEGATE scroll status for zero-rated shipments to prevent silent refund hold-ups.",
      "Prepare internal tax provisions for FY 2026–27 Q3 advance tax and indirect tax working-capital forecasts.",
    ],
  },
  {
    id: "a1_quote",
    type: "quote",
    content:
      "A 27% gross jump paired with a 114% expansion in refunds confirms two structural truths: transaction formalisation continues to deepen, and clean digital documentation now directly governs how quickly capital returns to exporters and domestic taxpayers.",
    attribution: "VRA Associates Indirect Tax Desk",
    role: "Chartered Accountants — Noida & Greater Noida West",
  },
  {
    id: "a1_cta",
    type: "cta-block",
    eyebrow: "INDIRECT TAX & REFUND ADVISORY",
    heading: "Optimise Your GST Working Capital & Reconciliation Controls",
    description:
      "Our indirect tax specialists conduct comprehensive GSTR-2B, ICEGATE, and refund-readiness health checks tailored to your ERP workflows.",
    buttonLabel: "Consult Our GST Desk",
    buttonHref: "/contact",
  },
];

const seedArticle2Blocks: ArticleBlock[] = [
  {
    id: "a2_lead",
    type: "lead",
    content:
      "December 1, 2026 ushers in two major operational transitions on the GST Common Portal: automated registration cancellation workflows under Notification No. 08/2026–CT (FORM GST REG-38) and comprehensive item-level validations across FORM GST RFD-01.",
  },
  {
    id: "a2_src1",
    type: "source-reference",
    label: "CBIC Notification No. 08/2026–Central Tax & GSTN Advisory No. 691",
    referenceCode: "Rule 20 Amendment | FORM GST REG-38 | FORM GST RFD-01",
    url: "https://cbic-gst.gov.in/",
    note: "Rule 20 portal automation and Notification No. 05/2026–CT refund portal rollouts effective December 1, 2026.",
  },
  {
    id: "a2_h2_reg38",
    type: "heading2",
    content: "1. Automated GST Cancellation & FORM GST REG-38",
    anchorId: "reg-38-automation",
  },
  {
    id: "a2_p1",
    type: "paragraph",
    dropCap: true,
    content:
      "Through Notification No. 08/2026–Central Tax amending Rule 20 of the CGST Rules, taxpayers seeking voluntary cancellation of GST registration no longer wait indefinitely for officer queue clearance when their statutory slate is clean. Where all due returns up to the effective date are filed and no outward tax, interest, penalty or late-fee liabilities remain pending, the Common Portal now processes cancellation automatically and issues formal intimation in FORM GST REG-38.",
  },
  {
    id: "a2_callout",
    type: "callout",
    variant: "navy",
    title: "Critical Exception Rule",
    content:
      "If any return gap, pending demand, ongoing adjudication, or unreversed Electronic Credit Ledger anomaly exists at the time of application, the portal routes the case directly to the jurisdictional proper officer for verification—eliminating automatic closure.",
  },
  {
    id: "a2_h2_rfd01",
    type: "heading2",
    content: "2. Upgraded FORM GST RFD-01 Architecture (Advisory No. 691)",
    anchorId: "rfd-01-upgrade",
  },
  {
    id: "a2_p2",
    type: "paragraph",
    content:
      "In parallel with Notification No. 05/2026–Central Tax, GSTN Advisory No. 691 deploys structural enhancements inside FORM GST RFD-01 designed to support new statutory refund categories while tightening statement integrity. Two specialised refund tracks—accumulated ITC refunds for merchant exporters and IGST refunds stemming from upward post-export price revisions—are now natively supported with dedicated validation logic.",
  },
  {
    id: "a2_table",
    type: "comparison-table",
    caption: "Summary of December 1, 2026 Portal Workflow Transitions",
    headers: ["Compliance Area", "Prior Behaviour", "Post Dec 1, 2026 Requirement", "Action Needed"],
    rows: [
      ["Voluntary Registration Closure", "Manual proper officer order in all cases", "Automated portal approval via REG-38 if returns & dues are zero", "Close all nil/final returns & ITC reversals pre-application"],
      ["RFD-01 Refund Statements", "Summary / legacy JSON structure", "Mandatory item-level HSN/SAC & individual tax-rate validation", "Upgrade ERP JSON export templates"],
      ["Refund Categories", "General exporter / IDS flows", "Added merchant exporter ITC & upward price-revision IGST tracks", "Select accurate ground before uploading"],
      ["Saved Drafts in RFD-01", "Legacy draft schemas persisted", "Old unsubmitted drafts incompatible with updated validations", "Re-generate & file under new schema"],
    ],
  },
  {
    id: "a2_checklist",
    type: "checklist",
    title: "Immediate Compliance Checklist for Finance Teams",
    items: [
      { label: "Audit all unsubmitted FORM GST RFD-01 drafts saved before Dec 1", note: "Re-enter details on upgraded JSON schemas", checked: false },
      { label: "Enforce HSN/SAC & line-level tax-rate capture in refund workpapers", note: "Avoid individual JSON upload rejections", checked: true },
      { label: "Clear legacy pending returns for dormant GSTINs before cancellation", note: "Qualify for instant FORM GST REG-38 route", checked: false },
      { label: "Map merchant exporter procurement & export price revisions cleanly", note: "Align with Notification No. 05/2026–CT rules", checked: true },
    ],
  },
  {
    id: "a2_faq",
    type: "faq",
    title: "Frequently Asked Questions on December 2026 GST Rules",
    items: [
      {
        question: "Does FORM GST REG-38 waive GSTR-10 (Final Return) obligations?",
        answer: "No. Automated portal cancellation completes registration deactivation without prolonged officer bottlenecks, but statutory final return (GSTR-10) timelines within three months of cancellation order remain mandatory unless exempted.",
      },
      {
        question: "Will pending RFD-01 claims submitted before December 1, 2026 be invalidated?",
        answer: "No. Claims already submitted with generated ARN prior to cutover continue processing under transitional logic; only unsubmitted drafts saved in the portal require re-creation using the new HSN/SAC-level JSON format.",
      },
    ],
  },
];

const seedArticle3Blocks: ArticleBlock[] = [
  {
    id: "a3_lead",
    type: "lead",
    content:
      "Effective January 1, 2027, CBIC Notification Nos. 04/2026–CT and 05/2026–CT mandate Invoice Registration Portal (IRP) IRN generation for Reverse Charge Mechanism (RCM) self-invoices—with a live voluntary testing window opening December 15, 2026.",
  },
  {
    id: "a3_stats",
    type: "stats-grid",
    title: "Key RCM E-Invoicing Thresholds & Milestones",
    stats: [
      { value: "Jan 1, 2027", label: "Mandatory Cutover", delta: "Rule 48(4) Mandate" },
      { value: "> ₹5 Crore", label: "AATO Applicability", delta: "Any FY since 2017–18" },
      { value: "Dec 15–31", label: "Voluntary Live Window", delta: "Production Sandboxing" },
      { value: "30 Days", label: "Self-Invoice Deadline", delta: "CGST Rule 47A" },
    ],
  },
  {
    id: "a3_h2_scope",
    type: "heading2",
    content: "Regulatory Mandate & Covered Transaction Types",
    anchorId: "mandate-scope",
  },
  {
    id: "a3_p1",
    type: "paragraph",
    dropCap: true,
    content:
      "Under Notification Nos. 04/2026–Central Tax and 05/2026–Central Tax dated October 26, 2026 amending Rule 48(4) and upgrading FORM GST INV-01 to Schema v1.2, GST-registered recipients whose aggregate annual turnover (AATO) exceeded ₹5 crore in any preceding financial year from FY 2017–18 onwards must report RCM self-invoices to the IRP to secure a valid Invoice Reference Number (IRN) and QR code.",
  },
  {
    id: "a3_highlight",
    type: "highlight-box",
    badge: "TWO NEW IRP SUPPLY CATEGORIES",
    heading: "RCMDOM & RCMIMP Schema Codes Explained",
    content:
      "IRP Schema v1.2 introduces two distinct supply codes strictly for recipient self-invoicing: RCMDOM governs notified reverse-charge supplies procured domestically from unregistered suppliers (under Section 31(3)(f)), whereas RCMIMP captures imports of services liable under IGST reverse charge.",
  },
  {
    id: "a3_timeline",
    type: "timeline",
    title: "Cutover Schedule & Operational Milestones",
    steps: [
      {
        date: "Oct 26, 2026",
        title: "CBIC Notifications 04 & 05/2026–CT Issued",
        detail: "Amended Rule 48(4) and notified FORM GST INV-01 v1.2 specifications covering recipient self-invoices.",
      },
      {
        date: "Dec 15 – Dec 31, 2026",
        title: "Voluntary Live Production Testing Window",
        detail: "Eligible taxpayers with AATO > ₹5 crore can generate live IRNs voluntarily for RCMDOM & RCMIMP entries.",
      },
      {
        date: "Jan 1, 2027",
        title: "Mandatory Enforcement Begins",
        detail: "Self-invoices issued on or after Jan 1, 2027 without a valid IRN risk invalidity for GST ITC substantiation.",
      },
    ],
  },
  {
    id: "a3_h2_risks",
    type: "heading2",
    content: "The 30-Day Rule 47A & ITC Validity Trap",
    anchorId: "rule-47a-risk",
  },
  {
    id: "a3_p2",
    type: "paragraph",
    content:
      "Traditionally, finance teams discovered unregistered-vendor RCM exposures—such as director sitting fees, legal retainers, residential rent for business use, sponsorship or overseas SaaS subscriptions—during month-end closure or statutory audit. With mandatory IRP e-invoicing anchored alongside Rule 47A’s strict 30-day issuance limit from the date of receipt of supply, delayed accounting creates two compounding problems: interest on late RCM discharge and potential loss or challenge of Input Tax Credit where self-invoices miss timely IRN validation.",
  },
  {
    id: "a3_checklist",
    type: "checklist",
    title: "December Preparation Playbook for ERP & Accounts Payable",
    items: [
      { label: "Confirm AATO > ₹5 crore across any year since FY 2017–18 at PAN level", note: "Threshold applies across all GSTINs", checked: true },
      { label: "Update ERP & GSP connectors to FORM GST INV-01 Schema v1.2", note: "Map RCMDOM and RCMIMP transaction tags", checked: false },
      { label: "Configure Accounts Payable gate checks on unregistered vendor & foreign wire GL codes", note: "Trigger self-invoice workflow within 30 days", checked: false },
      { label: "Run live production trials between Dec 15 and Dec 31, 2026", note: "Prevent Jan 1 month-start posting disruptions", checked: false },
    ],
  },
  {
    id: "a3_cta",
    type: "cta-block",
    eyebrow: "ERP & E-INVOICING READINESS",
    heading: "Prepare Your AP Workflows Before January 1, 2027",
    description:
      "VRA Associates helps mid-market enterprises map RCM GL accounts, test Schema v1.2 payloads, and safeguard Rule 47A credit eligibility.",
    buttonLabel: "Book an Implementation Review",
    buttonHref: "/contact",
  },
];

const seedArticle4Blocks: ArticleBlock[] = [
  {
    id: "a4_lead",
    type: "lead",
    content:
      "The Indirect Taxes Committee (IDTC) of the Institute of Chartered Accountants of India has published revised flagship editions of its GSTR-9 and GSTR-9C Technical Guides alongside structured policy feedback on GSTR-3B amendments and IMS integration.",
  },
  {
    id: "a4_key",
    type: "key-takeaways",
    title: "Summary of Recent ICAI IDTC Releases",
    items: [
      "4th Edition of the Technical Guide on GST Annual Return (Form GSTR-9) released in November 2026.",
      "3rd Edition of the Technical Guide on GST Reconciliation Statement (Form GSTR-9C) updated for latest portal tables.",
      "19-page institutional feedback submitted on the proposed alternate GSTR-3B amendment mechanism and Invoice Management System (IMS).",
      "Continued monthly GST E-Newsletter briefings supporting practitioners through FY 2025–26 annual filings and FY 2026–27 transitions.",
    ],
  },
  {
    id: "a4_h2_guides",
    type: "heading2",
    content: "Practical Enhancements in the 4th & 3rd Edition Annual Guides",
    anchorId: "annual-guides",
  },
  {
    id: "a4_p1",
    type: "paragraph",
    dropCap: true,
    content:
      "With statutory annual return and reconciliation scrutiny steadily tightening around Table 6 ITC classifications, Table 8 GSTR-2B auto-population differences, and multi-year credit re-availment reporting, the November 2026 editions of ICAI’s Technical Guides provide granular table-by-table mapping tailored to contemporary GSTN validations.",
  },
  {
    id: "a4_list",
    type: "bullet-list",
    title: "Core Areas Emphasised for Practitioners & Controllers",
    items: [
      "Accurate demarcation between Table 4/5 outward supply adjustments and subsequent-year credit notes.",
      "Reconciling Rule 37 / Rule 37A creditor ageing reversals and Rule 42/43 proportionate common credit computations.",
      "Auditing Electronic Credit Reversal and Re-claimed Statement balances cleanly across annual closures.",
      "Cross-checking IMS-accepted vs pending invoices prior to finalising Form GSTR-9C turnover & tax paid tables.",
    ],
  },
  {
    id: "a4_h2_gstr3b",
    type: "heading2",
    content: "ICAI’s Representation on the Alternate GSTR-3B Amendment Mechanism",
    anchorId: "gstr3b-representation",
  },
  {
    id: "a4_p2",
    type: "paragraph",
    content:
      "Responding to tax administration proposals exploring a structured amendment return (sometimes styled after GSTR-3BA concepts) integrated with IMS, ICAI’s 19-page representation advocates clear cut-off rules, avoidance of duplicative interest exposure during bona fide clerical rectifications, and transparent audit trails so working-capital credits are not stalled across tax periods.",
  },
  {
    id: "a4_quote",
    type: "quote",
    content:
      "Annual return preparation is no longer a year-end spreadsheet exercise—it is the final reconciliation stress test of every monthly GSTR-1, IMS action, and GSTR-3B disclosure made throughout the year.",
    attribution: "VRA Associates Assurance & GST Practice",
    role: "Practice Briefing Note",
  },
  {
    id: "a4_faq",
    type: "faq",
    title: "Where Can Finance Teams Reference ICAI Publications?",
    items: [
      {
        question: "Where are the official Technical Guides and E-Newsletters published?",
        answer: "They are maintained officially under Knowledge Sharing on the ICAI Indirect Taxes Committee portal (idtc.icai.org) and ICAI main resources.",
      },
      {
        question: "Should corporate finance teams align internal workpapers with GSTR-9/9C 2026 guidance now?",
        answer: "Yes. Aligning trial balance groupings, HSN summaries, and IMS accept/reject logs early substantially reduces audit-season queries.",
      },
    ],
  },
];

const seedArticle5Blocks: ArticleBlock[] = [
  {
    id: "a5_lead",
    type: "lead",
    content:
      "Via Notification No. 03/2026–Central Tax (effective November 1, 2026), Sections 153 to 155 of the Finance Act, 2026 overhaul Section 15(3)(b), Section 34(1), and GST refund rules—removing rigid pre-supply discount preconditions for commercial enterprises.",
  },
  {
    id: "a5_src",
    type: "source-reference",
    label: "CBIC Notification No. 03/2026–Central Tax (Oct 26, 2026)",
    referenceCode: "Finance Act, 2026 Sections 153–155 | Effective Nov 1, 2026",
    url: "https://cbic-gst.gov.in/",
    note: "Amends CGST Section 15(3)(b), Section 34(1), Section 54(6) & Section 54(14).",
  },
  {
    id: "a5_h2_discounts",
    type: "heading2",
    content: "Ending Years of Litigation on Trade & Volume Discounts",
    anchorId: "discount-reforms",
  },
  {
    id: "a5_p1",
    type: "paragraph",
    dropCap: true,
    content:
      "Historically, suppliers seeking to exclude post-supply commercial, turnover, or secondary scheme discounts from taxable value faced stringent hurdles under Section 15(3)(b): proving the discount existed strictly under an agreement executed prior to or at the time of supply, and linking every discount specifically to original tax invoices. Under the revised framework active from November 1, 2026, those twin procedural bottlenecks have been simplified.",
  },
  {
    id: "a5_table",
    type: "comparison-table",
    caption: "Before vs After: Finance Act, 2026 Post-Supply Discount Mechanics",
    headers: ["Statutory Dimension", "Prior Section 15(3)(b) Rule", "Amended Rule (Nov 1, 2026 Onwards)"],
    rows: [
      ["Pre-Supply Agreement", "Strict agreement executed on or before supply mandatory", "Removed; commercial credit notes governed via Section 34(1) mechanism"],
      ["Invoice-Level Linking", "Explicit one-to-one invoice trail compulsory", "Streamlined GST Credit Note reporting linked to recipient reversal"],
      ["Recipient ITC Control", "Department disputes over proportionate credit", "Explicit reversal by recipient tracked transparently via IMS"],
      ["IDS 90% Provisional Refund", "Restricted only to zero-rated export claims", "Extended to Inverted Duty Structure claims under Section 54(6)"],
      ["₹1,000 Refund Floor", "Micro export refunds under ₹1,000 blocked", "Removed for exports with tax payment under Section 54(14)"],
    ],
  },
  {
    id: "a5_h2_ims",
    type: "heading2",
    content: "The New Condition: Section 34 Credit Notes & Recipient ITC Reversal",
    anchorId: "ims-credit-notes",
  },
  {
    id: "a5_p2",
    type: "paragraph",
    content:
      "Relief on documentation does not weaken revenue protection. Suppliers may reduce their output tax liability by issuing a valid Section 34 GST Credit Note, provided the corresponding Input Tax Credit attributable to that discount is reversed by the recipient. With the Invoice Management System (IMS) embedded directly into GSTR-2B generation, distributors and B2B buyers must actively review and accept supplier credit notes so reverse adjustments flow cleanly.",
  },
  {
    id: "a5_callout",
    type: "callout",
    variant: "alert",
    title: "Distributor & Dealer Agreement Check",
    content:
      "Where an enterprise continues issuing pure commercial (non-GST) financial credit notes without reducing GST, ensure commercial terms distinguish them cleanly from Section 34 GST Credit Notes so dealers do not unintentionally reject IMS adjustments.",
  },
  {
    id: "a5_h2_refunds",
    type: "heading2",
    content: "Bonus Liquidity Relief: Section 155 Refund Reforms",
    anchorId: "section-155-refunds",
  },
  {
    id: "a5_p3",
    type: "paragraph",
    content:
      "Alongside valuation simplification, Section 155 expands the 90% provisional refund facility under Section 54(6)—earlier limited to zero-rated supplies—to Inverted Duty Structure (IDS) refund claims under Section 54(3), easing chronic cash blockages for textiles, footwear, chemicals, and capital equipment manufacturers. Additionally, lifting the ₹1,000 minimum threshold in Section 54(14) clears small-ticket e-commerce and courier export refunds paid with IGST.",
  },
  {
    id: "a5_cta",
    type: "cta-block",
    eyebrow: "COMMERCIAL & DISTRIBUTION TAX PLANNING",
    heading: "Restructure Trade Discount Policies Under New Section 15 Rules",
    description:
      "Let VRA Associates review your dealer schemes, IMS acceptance workflows, and IDS provisional refund eligibility.",
    buttonLabel: "Speak With Our Advisory Team",
    buttonHref: "/contact",
  },
];

const seedArticle6Blocks: ArticleBlock[] = [
  {
    id: "a6_lead",
    type: "lead",
    content:
      "Transitioning to NRI status requires sequenced execution across Section 6 residential rules, FEMA bank account conversion (NRO/NRE), Form 10F TRC compliance, and Indian investment KYC well before departure.",
  },
  {
    id: "a6_h2_res",
    type: "heading2",
    content: "1. Determine Your Exact Residential Status Under Section 6",
    anchorId: "residential-status",
  },
  {
    id: "a6_p1",
    type: "paragraph",
    dropCap: true,
    content:
      "Residential status under Section 6 of the Income-tax Act governs whether global earnings become taxable in India during your departure year. Status depends strictly on cumulative physical presence days within a financial year (April 1 to March 31) and preceding years—and for individuals departing for employment abroad, the 60-day secondary threshold extends to 182 days subject to documentation.",
  },
  {
    id: "a6_callout",
    type: "callout",
    variant: "gold",
    title: "Deemed Resident & RNOR Window",
    content:
      "High-net-worth Indian citizens earning over ₹15 lakh from Indian sources who are not liable to tax in any other jurisdiction can qualify as 'Deemed Residents'—typically treated as RNOR (Resident but Not Ordinarily Resident), taxing only India-sourced or India-controlled income.",
  },
  {
    id: "a6_h2_fema",
    type: "heading2",
    content: "2. Banking Re-Designation Under FEMA: NRO, NRE & FCNR",
    anchorId: "fema-banking",
  },
  {
    id: "a6_p2",
    type: "paragraph",
    content:
      "Under FEMA regulations, holding a standard resident savings account once you depart for long-term overseas residence is non-compliant. Resident accounts must be re-designated as Non-Resident Ordinary (NRO) accounts prior to departure or immediately upon assuming NRI status, accompanied by a dedicated NRE account for tax-free repatriable foreign remittances.",
  },
  {
    id: "a6_checklist",
    type: "checklist",
    title: "Essential Pre-Departure Financial Checklist",
    items: [
      { label: "Re-designate resident savings accounts to NRO and open an NRE account", note: "Avoid FEMA contravention notices", checked: false },
      { label: "Link PAN–Aadhaar and register foreign mobile/email on Income Tax Portal", note: "Preserve OTP & e-verification access", checked: true },
      { label: "Convert equity/MF Demat accounts to NRO/PIS status before travel", note: "Avoid sudden brokerage freezes", checked: false },
      { label: "Download Form 26AS & AIS and retain flight boarding/passport stamps", note: "Establish exit-year physical day proof", checked: false },
      { label: "Plan Form 10F & Tax Residency Certificate (TRC) for DTAA benefits", note: "Prevent excess 30% NRO interest TDS", checked: false },
    ],
  },
  {
    id: "a6_h2_assets",
    type: "heading2",
    content: "3. Foreign Asset Disclosure & Black Money Act Caution",
    anchorId: "schedule-fa",
  },
  {
    id: "a6_p3",
    type: "paragraph",
    content:
      "If your cumulative stay keeps you Resident and Ordinarily Resident (ROR) in the departure financial year, global income remains taxable in India and Schedule FA (Foreign Assets) becomes mandatory in your ITR—even for RSUs, ESOPs, or overseas bank accounts opened in late Q4. Omissions carry ₹10 lakh per-year penalties under the Black Money Act.",
  },
  {
    id: "a6_cta",
    type: "cta-block",
    eyebrow: "CROSS-BORDER & NRI TAX DESK",
    heading: "Plan Your Relocation Without Tax or FEMA Surprises",
    description:
      "Book a structured departure audit with VRA Associates covering residential status modelling, DTAA planning, and asset re-designation.",
    buttonLabel: "Book a Departure Consultation",
    buttonHref: "/contact",
  },
];

export const SEED_ARTICLES: ArticleUpsertInput[] = [
  withReadingTime({
    slug: "india-gst-collections-november-2026-surge-to-2-16-lakh-crore",
    title:
      "India’s GST Revenue Climbs 27.2% Year-on-Year to ₹2.16 Lakh Crore in November 2026",
    subtitle:
      "Provisional Ministry of Finance figures show domestic and import collections accelerating alongside a 113.6% jump in exporter and domestic refunds.",
    excerpt:
      "Gross GST collections hit ₹2,16,548 crore in November 2026 (+27.2% YoY), while refunds surged to ₹38,865 crore—putting net receipts at ₹1,77,682 crore.",
    category_slug: "gst-indirect-tax",
    tags: ["GST Collections", "Nov 2026", "Refunds", "IGST", "Macro Fiscal"],
    cover_image: "/images/insights/featured-tax.webp",
    cover_alt: "Golden-hour architectural glass facade reflecting India GST fiscal collections report",
    author: "CA Abhishek Tiwari",
    author_role: "Managing Partner — Indirect Tax & Advisory",
    status: "published",
    featured: true,
    card_layout: "featured-hero",
    presentation_preset: "magazine-cover",
    show_toc: true,
    show_key_takeaways: true,
    show_sources: true,
    blocks: seedArticle1Blocks,
    sources: [
      {
        label: "Ministry of Finance / Press Information Bureau (PIB) GST Revenue Release",
        url: "https://pib.gov.in/",
        publisher: "Ministry of Finance, Government of India",
        publishedDate: "Dec 1, 2026",
      },
      {
        label: "Goods and Services Tax Common Portal",
        url: "https://www.gst.gov.in/",
        publisher: "GSTN",
      },
    ],
    seo_title: "November 2026 GST Collection Update: ₹2,16,548 Crore (+27.2% YoY) | VRA Associates",
    seo_description:
      "Detailed CA breakdown of November 2026 GST revenue of ₹2,16,548 crore, domestic vs import IGST trends, ₹38,865 crore refunds, and compliance priorities.",
    seo_keywords: ["GST collection November 2026", "216548 crore GST", "GST refunds 2026", "CA GST analysis"],
    published_at: "2026-12-01T09:30:00.000Z",
    scheduled_for: null,
  }),
  withReadingTime({
    slug: "gst-compliance-changes-december-2026-reg-38-rfd-01",
    title:
      "December 2026 GST Compliance Shift: Automated Cancellation (REG-38) and Upgraded RFD-01 Refunds",
    subtitle:
      "How Notification No. 08/2026–CT and GSTN Advisory No. 691 reshape registration closure and line-item HSN/SAC refund filing from December 1.",
    excerpt:
      "Two major portal overhauls take effect December 1, 2026: Rule 20 instant cancellation via FORM GST REG-38 and granular RFD-01 refund schemas.",
    category_slug: "gst-indirect-tax",
    tags: ["FORM GST REG-38", "RFD-01", "Notification 08/2026", "Advisory 691"],
    cover_image: "/images/services/03_indirect_tax_gst.webp",
    cover_alt: "Modern Indian tax analytics workspace displaying digital GST compliance systems",
    author: "CA Vipul Rastogi",
    author_role: "Senior Partner — Indirect Tax & Litigation",
    status: "published",
    featured: false,
    card_layout: "bordered-executive",
    presentation_preset: "regulatory-brief",
    show_toc: true,
    show_key_takeaways: true,
    show_sources: true,
    blocks: seedArticle2Blocks,
    sources: [
      {
        label: "CBIC Central Tax Notifications Portal (Notification No. 08/2026 & 05/2026)",
        url: "https://cbic-gst.gov.in/",
        publisher: "Central Board of Indirect Taxes and Customs",
      },
      {
        label: "GSTN Portal Advisories (Advisory No. 691 — FORM GST RFD-01)",
        url: "https://www.gst.gov.in/",
        publisher: "Goods and Services Tax Network",
      },
    ],
    seo_title: "GST Changes Effective Dec 1, 2026: REG-38 & RFD-01 Refunds | VRA Associates",
    seo_description:
      "Compliance guide to CBIC Notification No. 08/2026 (Rule 20 FORM GST REG-38) and Advisory 691 upgrades to FORM GST RFD-01.",
    seo_keywords: ["FORM GST REG-38", "Advisory 691 RFD-01", "December 2026 GST changes", "Notification 08/2026"],
    published_at: "2026-12-01T07:00:00.000Z",
    scheduled_for: null,
  }),
  withReadingTime({
    slug: "rcm-self-invoice-e-invoicing-mandate-january-2027",
    title:
      "Mandatory E-Invoicing for RCM Self-Invoices From January 1, 2027: Operational Playbook for CFOs",
    subtitle:
      "Preparing for CBIC Notification Nos. 04 & 05/2026–CT, the December 15 voluntary IRP window, and RCMDOM / RCMIMP reporting under Schema v1.2.",
    excerpt:
      "Taxpayers with AATO above ₹5 crore face mandatory IRN generation on reverse-charge self-invoices from January 1, 2027—testing starts December 15.",
    category_slug: "regulatory-updates",
    tags: ["RCM E-Invoicing", "RCMDOM", "RCMIMP", "Rule 48(4)", "Rule 47A"],
    cover_image: "/images/insights/regulatory-gavel.webp",
    cover_alt: "Law gavel and statutory volumes symbolising regulatory e-invoicing mandates",
    author: "VRA Regulatory Research Desk",
    author_role: "Indirect Tax & Automation Practice",
    status: "published",
    featured: false,
    card_layout: "horizontal-card",
    presentation_preset: "split-editorial",
    show_toc: true,
    show_key_takeaways: true,
    show_sources: true,
    blocks: seedArticle3Blocks,
    sources: [
      {
        label: "CBIC Notifications 04/2026–CT & 05/2026–CT (FORM GST INV-01 v1.2)",
        url: "https://cbic-gst.gov.in/",
        publisher: "CBIC",
        publishedDate: "Oct 26, 2026",
      },
      {
        label: "GST Portal & IRP Schema Guidance",
        url: "https://www.gst.gov.in/",
        publisher: "GSTN",
      },
    ],
    seo_title: "RCM Self-Invoice E-Invoicing From Jan 1, 2027: Complete Guide | VRA Associates",
    seo_description:
      "Understand RCMDOM & RCMIMP IRP codes, ₹5 crore turnover applicability, Rule 47A 30-day limits and Dec 15 live testing under CBIC Notification 04/2026-CT.",
    seo_keywords: ["RCM e-invoicing 2027", "RCMDOM RCMIMP", "Rule 47A self invoice", "Notification 04/2026 CT"],
    published_at: "2026-11-28T10:00:00.000Z",
    scheduled_for: null,
  }),
  withReadingTime({
    slug: "icai-technical-guides-gstr-9-9c-2026-updates",
    title:
      "ICAI Releases Updated GSTR-9 & GSTR-9C Technical Guides and Advances GSTR-3B Amendment Feedback",
    subtitle:
      "Key takeaways from the Indirect Taxes Committee’s 4th Edition GSTR-9 guide, 3rd Edition GSTR-9C manual, and 19-page IMS representation.",
    excerpt:
      "A concise synthesis of ICAI IDTC’s November 2026 Technical Guides on Form GSTR-9 / 9C and its detailed representation on GSTR-3B amendments.",
    category_slug: "icai-updates",
    tags: ["ICAI IDTC", "GSTR-9", "GSTR-9C", "GSTR-3B Amendment", "IMS"],
    cover_image: "/images/services/04_audit_assurance.webp",
    cover_alt: "Chartered accountant review desk examining annual audit and GST reconciliation guides",
    author: "CA Abhishek Tiwari",
    author_role: "Managing Partner — Audit & Assurance",
    status: "published",
    featured: false,
    card_layout: "minimal-typographic",
    presentation_preset: "headline-first",
    show_toc: true,
    show_key_takeaways: true,
    show_sources: true,
    blocks: seedArticle4Blocks,
    sources: [
      {
        label: "ICAI Indirect Taxes Committee — Knowledge Sharing & Technical Guides",
        url: "https://idtc.icai.org/",
        publisher: "Institute of Chartered Accountants of India (ICAI)",
      },
      {
        label: "ICAI Official Portal",
        url: "https://www.icai.org/",
        publisher: "ICAI",
      },
    ],
    seo_title: "ICAI Technical Guides GSTR-9 4th Ed & GSTR-9C 3rd Ed (Nov 2026) | VRA Associates",
    seo_description:
      "Summary of ICAI IDTC’s November 2026 Technical Guides on GSTR-9 and GSTR-9C plus institutional feedback on GSTR-3B amendments and IMS.",
    seo_keywords: ["ICAI GSTR-9 technical guide", "ICAI GSTR-9C 3rd edition", "ICAI IDTC November 2026"],
    published_at: "2026-11-24T08:15:00.000Z",
    scheduled_for: null,
  }),
  withReadingTime({
    slug: "gst-post-supply-discounts-finance-act-2026-section-15-34",
    title:
      "Simplifying Post-Supply Discounts Under GST: Sections 153–155 of Finance Act, 2026 Now in Force",
    subtitle:
      "What Notification No. 03/2026–CT means for commercial credit notes, Section 15(3)(b) documentation, IMS recipient reversals, and 90% IDS refunds.",
    excerpt:
      "Effective November 1, 2026, prior pre-supply agreement hurdles on post-supply GST discounts are lifted in favour of Section 34 credit notes and IMS ITC reversals.",
    category_slug: "corporate-business",
    tags: ["Finance Act 2026", "Post-Supply Discounts", "Section 15", "Section 34", "IDS Refunds"],
    cover_image: "/images/insights/business-advisory.webp",
    cover_alt: "Warm golden financial growth columns illustrating commercial distribution structuring",
    author: "VRA Corporate Tax Advisory",
    author_role: "Commercial Structuring & GST Group",
    status: "published",
    featured: false,
    card_layout: "image-overlay",
    presentation_preset: "image-first",
    show_toc: true,
    show_key_takeaways: true,
    show_sources: true,
    blocks: seedArticle5Blocks,
    sources: [
      {
        label: "CBIC Notification No. 03/2026–Central Tax (Finance Act 2026 Sec 153–155)",
        url: "https://cbic-gst.gov.in/",
        publisher: "Central Board of Indirect Taxes and Customs",
      },
      {
        label: "ICAI IDTC Legislative & Notification Briefs",
        url: "https://idtc.icai.org/",
        publisher: "ICAI Indirect Taxes Committee",
      },
    ],
    seo_title: "GST Post-Supply Discounts Finance Act 2026 (Notification 03/2026) | VRA Associates",
    seo_description:
      "Analysis of amended Section 15(3)(b), Section 34(1) GST credit notes, IMS recipient ITC reversals and Section 54(6) 90% IDS provisional refunds.",
    seo_keywords: ["Post supply discount GST 2026", "Notification 03/2026 CT", "Section 15(3)(b) amendment"],
    published_at: "2026-11-18T11:30:00.000Z",
    scheduled_for: null,
  }),
  withReadingTime({
    slug: "nri-finance-income-tax-rules-before-leaving-india",
    title:
      "Preparing to Relocate Abroad? Key Indian Tax, Banking and Compliance Checks Before Leaving",
    subtitle:
      "A practical cross-border briefing on Section 6 residential status, FEMA NRO/NRE conversion, Form 10F TRC benefits, and foreign-asset disclosures.",
    excerpt:
      "Before taking up overseas employment or residency, sequence Section 6 residential modelling, NRO/NRE bank conversion, and Demat KYC updates cleanly.",
    category_slug: "income-tax",
    tags: ["NRI Taxation", "Section 6", "FEMA NRO/NRE", "Form 10F", "Schedule FA"],
    cover_image: "/images/insights/taxation-itr.webp",
    cover_alt: "Structured cross-border tax forms and Indian regulatory planning documents",
    author: "VRA Direct Tax & FEMA Desk",
    author_role: "Private Client & Cross-Border Practice",
    status: "published",
    featured: false,
    card_layout: "standard-card",
    presentation_preset: "minimal-editorial",
    show_toc: true,
    show_key_takeaways: true,
    show_sources: true,
    blocks: seedArticle6Blocks,
    sources: [
      {
        label: "Income Tax Department — International Taxation & Residential Status Portal",
        url: "https://www.incometax.gov.in/",
        publisher: "Central Board of Direct Taxes (CBDT)",
      },
    ],
    seo_title: "Indian Tax & FEMA Compliance Checklist Before Moving Abroad (NRI Guide) | VRA Associates",
    seo_description:
      "Complete CA guide to residential status under Section 6, FEMA NRO/NRE account conversion, Schedule FA disclosure and DTAA Form 10F before relocating from India.",
    seo_keywords: ["NRI tax rules leaving India", "NRO NRE conversion FEMA", "Section 6 residential status"],
    published_at: "2026-11-10T09:00:00.000Z",
    scheduled_for: null,
  }),
];
