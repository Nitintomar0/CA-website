import type { Metadata } from "next";
import { CareersPageClient } from "@/components/careers/CareersPageClient";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Careers | VRA Associates",
  description:
    "Explore career paths, professional disciplines, work culture and submit an expression of interest with VRA Associates — Chartered Accountants.",
};

export default function CareersPage() {
  return (
    <>
      <Header />
      <CareersPageClient />
      <Footer />
    </>
  );
}
