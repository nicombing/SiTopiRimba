"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sprout,
  CalendarClock,
} from "lucide-react";
import { DEFAULT_ASSESSMENT_WA_URL } from "@/lib/whatsapp";

export function HeroSection() {
  return (
    <section
      aria-label="Pengantar SiTopiRimba"
      className="relative overflow-hidden bg-[#1C1510]"
    >
      {/* Background Highland Plantation Visual */}
      <div className="absolute inset-0">
        <Image
          src="/images/after-rehabilitated.jpg"
          alt="Perkebunan kopi Arabika pegunungan Jawa Barat yang terawat di bawah naungan pohon"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        {/* Grounded specialty dark-roast scrim with warm golden crema glow */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#120D0A]/94 via-[#1C1510]/82 to-[#1C1510]/48"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#120D0A]/90 via-transparent to-[#120D0A]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 55% 45% at 75% 25%, rgba(176,125,75,0.28), transparent 70%)",
          }}
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-8"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#120D0A]/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F1EAE0] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              <span>Rehabilitasi &amp; Pengelolaan Kebun Kopi Jawa Barat</span>
            </div>

            <h1 className="font-serif text-3xl leading-[1.18] font-semibold tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-[2.85rem]">
              Punya Kebun Kopi Pegunungan yang Terbengkalai? Kami Bantu Pulihkan
              Hingga Berproduksi Berkelanjutan.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F1EAE0]/90 sm:text-lg">
              Layanan survei, rehabilitasi, dan pendampingan perawatan kebun kopi
              skala 0,5 – 2 hektar di kawasan{" "}
              <span className="font-semibold text-[#FAF7F2]">
                Lembang, Cisarua, Cipanas, dan Sukajaya.
              </span>
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={DEFAULT_ASSESSMENT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-base font-bold text-[#120D0A] shadow-[0_8px_24px_rgba(37,211,102,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B] hover:shadow-[0_12px_28px_rgba(37,211,102,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Cek Kondisi Kebunmu, Gratis</span>
              </a>

              <a
                href="#dokumentasi"
                className="inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-medium text-[#F1EAE0] underline-offset-4 transition-colors hover:text-[#FAF7F2] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
              >
                <span>Lihat Dokumentasi Perawatan</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mt-9 border-t border-[#FAF7F2]/15 pt-5">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium tracking-wide text-[#F1EAE0]/85 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  Survei Area Jabodetabek &amp; Bandung
                </span>
                <span className="text-[#FAF7F2]/35" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  Pendampingan Terukur 3 Bulan
                </span>
                <span className="text-[#FAF7F2]/35" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  Praktisi Tersertifikasi
                </span>
              </p>
            </div>
          </motion.div>

          {/* Grounded Field Scope Summary Card (Desktop & Tablet) */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            aria-label="Ringkasan Cakupan Lapangan"
            className="rounded-2xl border border-[#FAF7F2]/15 bg-[#120D0A]/80 p-6 text-[#FAF7F2] shadow-xl backdrop-blur-md lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-[#FAF7F2]/12 pb-4">
              <span className="text-xs font-semibold tracking-widest text-[#DFBC94] uppercase">
                Fokus Pendampingan
              </span>
              <Sprout className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            </div>

            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-xs text-[#F1EAE0]/65">Skala Lahan Ideal</dt>
                <dd className="mt-0.5 font-serif text-lg font-medium text-[#FAF7F2]">
                  0,5 – 2 Hektar
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#F1EAE0]/65">Wilayah Survei Langsung</dt>
                <dd className="mt-0.5 font-medium text-[#FAF7F2]">
                  Lembang, Cisarua, Cipanas &amp; Sukajaya
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#F1EAE0]/65">Langkah Awal (Gratis)</dt>
                <dd className="mt-0.5 text-[#F1EAE0]/90">
                  Kirim lokasi kecamatan, luas lahan, &amp; 3 foto kebun via WhatsApp
                  untuk diagnosa awal 15 menit.
                </dd>
              </div>
            </dl>

            <a
              href="#konsultasi"
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-[#FAF7F2]/25 bg-[#FAF7F2]/10 px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/20"
            >
              Siapkan Data Kebun dalam 30 Detik →
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
