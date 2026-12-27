"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sprout,
  CalendarClock,
} from "lucide-react";
import { DEFAULT_ASSESSMENT_WA_URL } from "@/lib/whatsapp";
import { BotanicalAura, ORGANIC_EASE } from "./MotionPrimitives";

const TRUST_ITEMS = [
  { icon: MapPin, label: "Survei Jabodetabek & Bandung" },
  { icon: CalendarClock, label: "Pendampingan Terukur 3 Bulan" },
  { icon: ShieldCheck, label: "Praktisi Tersertifikasi" },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  const bgY = useTransform(smooth, [0, 1], [0, 90]);
  const bgScale = useTransform(smooth, [0, 1], [1.05, 1.15]);
  const cardY = useTransform(smooth, [0, 1], [0, -22]);

  return (
    <section
      ref={sectionRef}
      aria-label="Pengantar SiTopiRimba"
      className="relative overflow-hidden bg-[#11261C]"
    >
      {/* Multi-layer Parallax Highland Plantation Visual */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={reduced ? undefined : { y: bgY, scale: bgScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/after-rehabilitated.jpg"
            alt="Perkebunan kopi Arabika pegunungan Jawa Barat yang terawat di bawah naungan pohon"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </motion.div>

        {/* Grounded deep forest editorial scrim for guaranteed WCAG AAA/AA contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#11261C]/96 via-[#1B3B2B]/88 to-[#1B3B2B]/58"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#11261C]/92 via-transparent to-[#11261C]/40"
          aria-hidden="true"
        />
      </div>

      {/* Biophilic Topographic & Highland Mist Parallax Aura */}
      <BotanicalAura variant="hero" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-18 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Editorial Copy */}
          <motion.div
            initial={reduced ? false : { opacity: 0.15, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ORGANIC_EASE }}
            className="lg:col-span-8"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/22 bg-[#11261C]/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#EFECE3] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
              <span>Rehabilitasi &amp; Pengelolaan Kebun Kopi Jawa Barat</span>
            </div>

            <h1 className="font-serif text-3xl leading-[1.16] font-semibold tracking-tight text-[#F8F6F0] sm:text-4xl lg:text-[2.9rem]">
              Punya Kebun Kopi Pegunungan yang Terbengkalai? Kami Bantu Pulihkan
              Hingga Berproduksi Berkelanjutan.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EFECE3]/90 sm:text-lg">
              Layanan survei, rehabilitasi, dan pendampingan perawatan kebun kopi
              skala 0,5 – 2 hektar di kawasan{" "}
              <span className="font-semibold text-[#F8F6F0]">
                Lembang, Cisarua, Cipanas, dan Sukajaya.
              </span>
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
              <a
                href={DEFAULT_ASSESSMENT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-base font-bold text-[#11261C] shadow-[0_10px_28px_rgba(37,211,102,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5B] hover:shadow-[0_14px_32px_rgba(37,211,102,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Cek Kondisi Kebunmu, Gratis</span>
              </a>

              <a
                href="#dokumentasi"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F8F6F0]/22 bg-[#11261C]/45 px-5 py-2.5 text-sm font-semibold text-[#EFECE3] backdrop-blur-sm transition-all duration-200 hover:border-[#F8F6F0]/45 hover:bg-[#11261C]/70 hover:text-[#F8F6F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0]"
              >
                <span>Lihat Dokumentasi Perawatan</span>
                <ArrowDown className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              </a>
            </div>

            {/* Clean Pill Trust Strip (Zero dangling bullets on any screen size) */}
            <ul
              aria-label="Keunggulan Layanan"
              className="mt-9 flex flex-wrap gap-2.5 border-t border-[#F8F6F0]/15 pt-6"
            >
              {TRUST_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/16 bg-[#11261C]/65 px-3.5 py-2 text-xs font-medium text-[#EFECE3] backdrop-blur-sm sm:text-[13px]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[#25D366]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Grounded Field Scope Summary Card with Subtle Parallax Float */}
          <motion.aside
            initial={reduced ? false : { opacity: 0.15, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: ORGANIC_EASE }}
            style={reduced ? undefined : { y: cardY }}
            aria-label="Ringkasan Cakupan Lapangan"
            className="forest-sheen rounded-[24px] border border-[#F8F6F0]/18 bg-[#11261C]/82 p-6 text-[#F8F6F0] shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-lg will-change-transform lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-[#F8F6F0]/14 pb-4">
              <span className="text-xs font-bold tracking-[0.18em] text-[#C8B69E] uppercase">
                Fokus Pendampingan
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#C8B69E]/90">
                  Skala Lahan Ideal
                </dt>
                <dd className="mt-0.5 font-serif text-xl font-semibold text-[#F8F6F0]">
                  0,5 – 2 Hektar
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#C8B69E]/90">
                  Wilayah Survei Langsung
                </dt>
                <dd className="mt-0.5 font-medium text-[#F8F6F0]">
                  Lembang, Cisarua, Cipanas &amp; Sukajaya
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#C8B69E]/90">
                  Langkah Awal (Gratis)
                </dt>
                <dd className="mt-1 leading-relaxed text-[#EFECE3]/88">
                  Kirim lokasi kecamatan, luas lahan, &amp; 3 foto kebun via
                  WhatsApp untuk diagnosa awal 15 menit.
                </dd>
              </div>
            </dl>

            <a
              href="#konsultasi"
              className="group mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#F8F6F0]/25 bg-[#F8F6F0]/10 px-4 py-2.5 text-xs font-bold text-[#F8F6F0] transition-all duration-200 hover:border-[#25D366]/60 hover:bg-[#25D366]/18"
            >
              <span>Siapkan Data Kebun dalam 30 Detik</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#25D366] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.aside>
        </div>
      </div>

      {/* Organic curved transition into cream surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-px left-0 h-6 bg-[#F8F6F0] sm:h-8"
        style={{
          clipPath: "ellipse(62% 100% at 50% 100%)",
        }}
      />
    </section>
  );
}
