import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Contact | VRA Associates",
  description:
    "Connect with VRA Associates — Chartered Accountants. Call 7042218423, visit our primary office at Fusion Ufaria Mall, Greater Noida West, or submit a confidential enquiry.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <ContactPageClient />
      <Footer />
    </>
  );
}
