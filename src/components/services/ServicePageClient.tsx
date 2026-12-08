"use client";

import { useRef } from "react";
import { ContactExperience } from "@/components/home/ContactExperience";
import { servicePages } from "@/data/service-pages";
import { services } from "@/data/site";
import { AccountingServicePage } from "./pages/AccountingServicePage";
import { AuditServicePage } from "./pages/AuditServicePage";
import { CorporateComplianceServicePage } from "./pages/CorporateComplianceServicePage";
import { DirectTaxServicePage } from "./pages/DirectTaxServicePage";
import { IndirectTaxServicePage } from "./pages/IndirectTaxServicePage";
import { RegistrationServicePage } from "./pages/RegistrationServicePage";
import { RiskAdvisoryServicePage } from "./pages/RiskAdvisoryServicePage";

export function ServicePageClient({ slug }: { slug: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const page = servicePages[slug];
  const service = services.find((item) => item.slug === slug);

  if (!page || !service) return null;

  const renderPageContent = () => {
    switch (page.variant) {
      case "accounting":
        return <AccountingServicePage service={service} page={page} />;
      case "registration":
        return <RegistrationServicePage service={service} page={page} />;
      case "indirect-tax":
        return <IndirectTaxServicePage service={service} page={page} />;
      case "audit":
        return <AuditServicePage service={service} page={page} />;
      case "direct-tax":
        return <DirectTaxServicePage service={service} page={page} />;
      case "risk":
        return <RiskAdvisoryServicePage service={service} page={page} />;
      case "corporate":
        return <CorporateComplianceServicePage service={service} page={page} />;
    }
  };

  return (
    <main
      ref={rootRef}
      id="main-content"
      className={`service-experience service-experience--${page.variant}`}
    >
      {renderPageContent()}
      <ContactExperience />
    </main>
  );
}
