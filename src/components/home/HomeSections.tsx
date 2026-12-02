import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { getHomepageInsightsCached } from "@/lib/news-db";
import { formatPublicationDate } from "@/lib/news-types";
import { AboutFirmSection } from "./AboutFirmSection";
import BranchesSectionClient from "./BranchesSectionClient";
import { FoundingPartnersSection } from "./FoundingPartnersSection";
import { HeadOfficesSection } from "./HeadOfficesSection";
import {
  NewsInsightsSection,
  type HomeFeaturedInsight,
  type LatestInsightCard,
} from "./NewsInsightsSection";

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Professional services overview">
      <div className="container trust-strip__inner">
        <p>Measured work. Clear thinking. A reliable view forward.</p>
        <div><span>Accounting</span><span>Taxation</span><span>Assurance</span><span>Advisory</span></div>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return <AboutFirmSection />;
}

export function WhyChooseUsSection() {
  const principles = [
    ["01", "Integrity", "A professional approach rooted in care, discretion and responsibility."],
    ["02", "Attention to detail", "Disciplined work on the details that shape the larger picture."],
    ["03", "Clear communication", "Complex obligations explained in a way that supports confident action."],
    ["04", "Confidentiality", "A considered, respectful approach to the information entrusted to us."],
    ["05", "Business-focused guidance", "Advice grounded in the reality, direction and priorities of your work."],
    ["06", "Long-term relationships", "Professional support designed to stay useful as your needs evolve."],
  ];
  return (
    <section className="principles" aria-labelledby="principles-title">
      <div className="container principles__grid">
        <div className="principles__intro">
          <p className="eyebrow eyebrow--light">Why choose us</p>
          <h2 className="section-heading section-heading--light" id="principles-title">A professional relationship built on clarity.</h2>
          <p>Technical care works best when paired with a genuine understanding of the people and businesses it serves.</p>
        </div>
        <div className="principles__list">
          {principles.map(([number, title, copy]) => <article className="principle" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight aria-hidden="true" size={18} /></article>)}
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return <FoundingPartnersSection />;
}

export function BranchesSection() {
  return <BranchesSectionClient />;
}

export function OfficesSection() {
  return <HeadOfficesSection />;
}

export function ApproachSection() {
  const steps = [["01", "Understand", "Start with the context, priorities and objective."], ["02", "Assess", "Review the relevant information and practical requirements."], ["03", "Advise", "Set out options and next steps with clarity."], ["04", "Execute", "Deliver the agreed work with care and momentum."]];
  return <section className="approach section-padding" aria-labelledby="approach-title"><div className="container"><div className="section-intro"><div><p className="eyebrow">Our approach</p><h2 className="section-heading" id="approach-title">Good advice has a clear sequence.</h2></div><p className="body-copy">A simple process that keeps the work purposeful and the conversation open.</p></div><ol className="approach__steps">{steps.map(([number, title, copy]) => <li key={number}><span>{number}</span><Check aria-hidden="true" size={18} /><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div></section>;
}

export async function InsightsSection() {
  const { featured, latest } = await getHomepageInsightsCached();

  const featuredInsight: HomeFeaturedInsight | null = featured
    ? {
        badge: "FEATURED INSIGHT",
        title: featured.title,
        description: featured.excerpt || featured.subtitle,
        date: formatPublicationDate(featured.published_at || featured.created_at),
        dateIso: (featured.published_at || featured.created_at).slice(0, 10),
        category: featured.category_name || featured.category_slug,
        image: featured.cover_image,
        imageAlt: featured.cover_alt || featured.title,
        href: `/news/${featured.slug}`,
      }
    : null;

  const latestInsights: LatestInsightCard[] = latest.map((article) => ({
    id: article.id,
    category: (article.category_name || article.category_slug).toUpperCase(),
    title: article.title,
    image: article.cover_image,
    imageAlt: article.cover_alt || article.title,
    href: `/news/${article.slug}`,
  }));

  return (
    <NewsInsightsSection
      featuredInsight={featuredInsight}
      latestInsights={latestInsights}
    />
  );
}

