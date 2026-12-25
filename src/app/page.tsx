import React from "react";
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

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#5C3D1E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F4F2EA]"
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
