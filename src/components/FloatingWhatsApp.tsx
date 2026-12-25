"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { DEFAULT_ASSESSMENT_WA_URL } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <div className="fixed right-4 bottom-4 z-40 md:hidden">
      <a
        href={DEFAULT_ASSESSMENT_WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi Gratis via WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#1F140A] shadow-[0_8px_24px_rgba(47,30,14,0.35)] ring-2 ring-[#F4F2EA]/90 transition-transform active:scale-95"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>Konsultasi WA</span>
      </a>
    </div>
  );
}
