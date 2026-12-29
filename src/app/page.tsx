import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProfileSection } from "@/components/ProfileSection";
import { ProofSection } from "@/components/ProofSection";
import { WhatsAppBuilderSection } from "@/components/WhatsAppBuilderSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "Si Topi Rimba",
      description:
        "Layanan survei, rehabilitasi, dan pendampingan perawatan kebun kopi pegunungan berkelanjutan di Jawa Barat.",
      inLanguage: "id-ID",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      slogan: SITE_TAGLINE,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/images/after-rehabilitated.jpg`,
      description:
        "Layanan survei, rehabilitasi, pembibitan (1A), dan pendampingan perawatan kebun kopi pegunungan skala 0,5 – 2 hektar (1B) di Jawa Barat.",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Lembang, Jawa Barat" },
        { "@type": "AdministrativeArea", name: "Cisarua, Jawa Barat" },
        { "@type": "AdministrativeArea", name: "Cipanas, Jawa Barat" },
        { "@type": "AdministrativeArea", name: "Sukajaya, Jawa Barat" },
        { "@type": "AdministrativeArea", name: "Bandung, Jawa Barat" },
        { "@type": "AdministrativeArea", name: "Jabodetabek" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan Rehabilitasi & Pengelolaan Kebun Kopi",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Layanan 1A — Pembibitan & Persiapan Lahan Kopi",
              description:
                "Pemilihan bibit unggul, semai polybag, perawatan bibit, persiapan lahan, dan pindah tanam terukur.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Layanan 1B — Rehabilitasi & Perawatan Kebun Kopi Sampai Panen",
              description:
                "Pembersihan lahan, pemupukan berkala, pemangkasan, pengendalian hama/penyakit, hingga panen cherry merah.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Kelas & Modul SOP Perawatan Kopi Jarak Jauh",
              description:
                "Panduan SOP budidaya, video praktik, dan grup konsultasi bagi pemilik kebun di luar jangkauan survei.",
            },
          },
        ],
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1B3B2B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F8F6F0]"
      >
        Langsung ke konten utama
      </a>

      <Navbar />

      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <ProblemSection />
        <WorkflowSection />
        <ServicesSection />
        <ProfileSection />
        <ProofSection />
        <WhatsAppBuilderSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
