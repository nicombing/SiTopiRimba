"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Printer } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function AboutCta() {
  const partnershipWaUrl = buildWhatsAppUrl(
    [
      "Halo tim SiTopiRimba, saya telah membaca halaman Profil Resmi (About SiTopiRimba).",
      "Saya tertarik menjadwalkan diskusi strategis terkait:",
      "• Nama / Institusi:",
      "• Topik (Kemitraan / Pendanaan / Pengelolaan Lahan):",
      "• Perkiraan Jadwal Diskusi:",
    ].join("\n")
  );

  return (
    <section
      id="kolaborasi"
      className="topo-pattern bg-[#F8F6F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#11261C] p-8 text-[#F8F6F0] shadow-xl sm:p-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#25D366] uppercase">
            05 • Undangan Kolaborasi &amp; Kemitraan
          </p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight font-semibold sm:text-4xl">
            Tertarik Berkolaborasi, Mendukung Pengembangan, atau Memulihkan
            Lahan Kopi?
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#EFECE3]/85 sm:text-base">
            Kami terbuka berdiskusi dengan pemilik lahan, mitra strategis,
            institusi pertanian, maupun investor yang memiliki visi serupa:
            pengelolaan kebun kopi pegunungan yang jujur, terukur, dan
            berkelanjutan.
          </p>

          <div className="no-print mt-8 flex flex-wrap items-center gap-3">
            <a
              href={partnershipWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B2418] transition-colors hover:bg-[#1EBE5B]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Jadwalkan Diskusi Strategis</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F8F6F0]/30 bg-[#1B3B2B] px-5 py-3.5 text-sm font-semibold text-[#F8F6F0] transition-colors hover:bg-[#1B3B2B]/80"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#EFECE3] underline-offset-4 hover:text-[#F8F6F0] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
