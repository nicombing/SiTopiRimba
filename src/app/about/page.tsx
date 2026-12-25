import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutHero } from "@/components/about/AboutHero";
import { StoryTimeline } from "@/components/about/StoryTimeline";
import { VisionMission } from "@/components/about/VisionMission";
import { DigitalSystemShowcase } from "@/components/about/DigitalSystemShowcase";
import { CredentialsProof } from "@/components/about/CredentialsProof";
import { AboutCta } from "@/components/about/AboutCta";

export default function AboutPage() {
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
        <AboutHero />
        <StoryTimeline />
        <VisionMission />
        <DigitalSystemShowcase />
        <CredentialsProof />
        <AboutCta />
      </main>

      <Footer />
    </div>
  );
}
