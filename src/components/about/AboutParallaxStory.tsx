"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  Award,
  Check,
  Circle,
  CircleDot,
  ExternalLink,
  Eye,
  MessageCircle,
  Printer,
  ShieldCheck,
  Smartphone,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SectionBeans } from "@/components/CoffeeBeanParallax";
import {
  BotanicalAura,
  ORGANIC_EASE,
  ParallaxFrame,
  Reveal,
} from "@/components/MotionPrimitives";

type ServiceTab = "1A" | "1B";

const SERVICE_STEPS: Record<
  ServiceTab,
  {
    label: string;
    pct: number;
    doneLabel: string;
    steps: { n: number; title: string; state: "done" | "active" | "next" }[];
  }
> = {
  "1A": {
    label: "Pembibitan & Persiapan Lahan",
    pct: 40,
    doneLabel: "2 / 5 selesai",
    steps: [
      { n: 1, title: "Bibit unggul", state: "done" },
      { n: 2, title: "Semai di polybag", state: "done" },
      { n: 3, title: "Rawat bibit", state: "active" },
      { n: 4, title: "Siapkan lahan (60×60 cm)", state: "next" },
      { n: 5, title: "Pindah tanam", state: "next" },
    ],
  },
  "1B": {
    label: "Perawatan Kebun Sampai Panen",
    pct: 20,
    doneLabel: "1 / 5 selesai",
    steps: [
      { n: 1, title: "Pembersihan & piringan", state: "done" },
      { n: 2, title: "Pemupukan per 3 bulan", state: "active" },
      { n: 3, title: "Pemangkasan", state: "next" },
      { n: 4, title: "Hama & penyakit", state: "next" },
      { n: 5, title: "Panen cherry merah", state: "next" },
    ],
  },
};

function ChapterBackground() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const mainImgY = useTransform(smooth, [0, 1], [28, -28]);
  const accentImgY = useTransform(smooth, [0, 1], [-22, 30]);

  return (
    <section
      ref={ref}
      id="latar-belakang"
      className="topo-pattern relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-20 sm:py-28"
    >
      {/* Outer-gutter roasted bean (never touches copy) */}
      <SectionBeans variant="roasted-right" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Dual Parallax Layered Visual */}
          <div className="relative mx-auto w-full max-w-md pb-8 lg:col-span-6 lg:max-w-none lg:pb-0">
            <motion.figure
              style={reduced ? undefined : { y: mainImgY }}
              className="relative w-[78%] overflow-hidden rounded-[26px] border border-[#1B3B2B]/15 bg-[#11261C] shadow-2xl will-change-transform"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/collection/sertifikasi-kemnaker.jpeg"
                  alt="Praktisi SiTopiRimba memegang dokumen sertifikasi pelatihan resmi"
                  fill
                  sizes="(max-width: 1024px) 75vw, 420px"
                  className="object-cover object-[58%_24%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#11261C]/70 via-transparent to-transparent" />
                <figcaption className="absolute top-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-[#F8F6F0]/20 bg-[#11261C]/82 px-3 py-1.5 text-[11px] font-semibold text-[#F8F6F0] backdrop-blur-md">
                  <Award className="h-3.5 w-3.5 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span>Praktik &amp; Sertifikasi Resmi</span>
                </figcaption>
              </div>
            </motion.figure>

            <motion.figure
              style={reduced ? undefined : { y: accentImgY }}
              className="absolute right-0 bottom-0 w-[46%] overflow-hidden rounded-2xl border-4 border-[#F8F6F0] bg-[#EFECE3] shadow-xl will-change-transform lg:-bottom-6"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src="/collection/profil-siluet.jpeg"
                  alt="Siluet Si Topi Rimba sebagai simbol orang lapangan"
                  fill
                  sizes="(max-width: 1024px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
            </motion.figure>
          </div>

          {/* Concise Key Points */}
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#4A3525] uppercase">
              01 • Latar Belakang
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
              Dari Lapangan Nyata, Bukan Sekadar Konsep
            </h2>

            <ul className="mt-7 space-y-4">
              <li className="organic-card flex items-start gap-3.5 border border-[#1B3B2B]/10 bg-white p-4.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0]">
                  <Sprout className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#1B3B2B]">
                    Filosofi &ldquo;Si Topi Rimba&rdquo;
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#4B5563]">
                    Turun langsung ke lahan pegunungan—merawat kopi dari hutan
                    sampai ke cangkir.
                  </p>
                </div>
              </li>

              <li className="organic-card flex items-start gap-3.5 border border-[#1B3B2B]/10 bg-white p-4.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4A3525] text-[#F8F6F0]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#1B3B2B]">
                    Kompetensi Tersertifikasi
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#4B5563]">
                    Didukung pelatihan resmi pertanian kopi &amp; praktik
                    pembibitan terstandar.
                  </p>
                </div>
              </li>

              <li className="organic-card flex items-start gap-3.5 border border-[#1B3B2B]/10 bg-white p-4.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#1B3B2B]">
                    Kolaborasi Bersama KTH
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#4B5563]">
                    Menjawab masalah kebun terbengkalai bersama petani lokal
                    Jawa Barat.
                  </p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChapterVisionMission() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 26 });

  const bgY = useTransform(smooth, [0, 1], [-48, 48]);
  const bgScale = useTransform(smooth, [0, 0.5, 1], [1.14, 1.07, 1.14]);

  return (
    <section
      ref={ref}
      id="visi-misi"
      className="relative overflow-hidden bg-[#11261C] py-20 text-[#F8F6F0] sm:py-28"
    >
      {/* Full-bleed Parallax Highland Plantation Backdrop */}
      <motion.div
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/after-rehabilitated.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
      </motion.div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#11261C]/92 via-[#1B3B2B]/82 to-[#11261C]/96"
        aria-hidden="true"
      />

      {/* Crisp Dark-Surface Biophilic Topographic Parallax (Zero raster shadow halo) */}
      <BotanicalAura variant="forest" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#11261C]/75 px-4 py-1.5 text-xs font-bold tracking-wider text-[#25D366] uppercase backdrop-blur-md">
            02 • Visi &amp; Misi
          </span>

          {/* Punchy Vision Card */}
          <div className="forest-sheen mx-auto mt-8 max-w-3xl rounded-[28px] border border-[#F8F6F0]/18 bg-[#11261C]/72 p-7 shadow-2xl backdrop-blur-md sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#C8B69E] uppercase">
              <Eye className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>Visi</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl leading-snug font-semibold text-[#F8F6F0] sm:text-4xl">
              Mitra pengelolaan kebun kopi pegunungan paling tepercaya—memadukan
              disiplin lapangan &amp; transparansi digital.
            </h2>
          </div>

          {/* 4 Crisp Mission Points */}
          <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
            {[
              {
                n: "01",
                text: "Pulihkan kebun kopi terbengkalai menjadi produktif berkelanjutan.",
              },
              {
                n: "02",
                text: "Terapkan SOP terukur lewat alur 1A & 1B.",
              },
              {
                n: "03",
                text: "Berikan bukti kerja & tagihan transparan secara digital.",
              },
              {
                n: "04",
                text: "Berdayakan petani lokal & KTH secara adil.",
              },
            ].map((item) => (
              <div
                key={item.n}
                className="flex items-center gap-4 rounded-2xl border border-[#F8F6F0]/15 bg-[#11261C]/70 px-5 py-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/45"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-xs font-bold text-[#0B2418] shadow-xs">
                  {item.n}
                </span>
                <div className="flex items-center gap-2.5">
                  <Target
                    className="hidden h-4 w-4 shrink-0 text-[#C8B69E] sm:block"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-[#EFECE3] sm:text-[15px]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ChapterManagement() {
  const [tab, setTab] = useState<ServiceTab>("1A");
  const reduced = useReducedMotion();
  const current = SERVICE_STEPS[tab];

  return (
    <section
      id="kapabilitas"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-20 sm:py-28"
    >
      {/* Bottom-right outer gutter bean: never overlaps top-left 03 pill */}
      <SectionBeans variant="green-bottom-right" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Concise Key Points + Interactive 1A/1B Card */}
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B]/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#4A3525] uppercase">
              03 • Kapabilitas Manajemen
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
              Dikelola Rapi, Dipantau Digital dari Mana Saja
            </h2>

            {/* 3 ultra-crisp capability pills */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                { icon: Smartphone, label: "Foto Lapangan", sub: "Upload dari HP" },
                { icon: Check, label: "5 Tahap SOP", sub: "Jelas & terukur" },
                { icon: ShieldCheck, label: "Tagihan Rapi", sub: "Status real-time" },
              ].map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.label}
                    className="rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] p-3 text-center shadow-xs sm:p-3.5"
                  >
                    <Icon className="mx-auto h-5 w-5 text-[#1B3B2B]" aria-hidden="true" />
                    <p className="mt-1.5 text-xs font-bold text-[#1B3B2B]">
                      {cap.label}
                    </p>
                    <p className="text-[11px] text-[#4B5563]">{cap.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Compact Interactive Portal Preview with >= 44px Tabs */}
            <div className="mt-6 overflow-hidden rounded-[24px] border border-[#1B3B2B]/15 bg-white shadow-[0_14px_38px_rgba(17,38,28,0.1)]">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1B3B2B] px-5 py-3.5 text-[#F8F6F0]">
                <div>
                  <p className="text-sm font-bold">{current.label}</p>
                  <p className="text-xs text-[#C8B69E]">{current.doneLabel}</p>
                </div>
                <div
                  role="tablist"
                  aria-label="Pilih alur layanan"
                  className="inline-flex rounded-full bg-[#11261C] p-1"
                >
                  {(["1A", "1B"] as ServiceTab[]).map((t) => {
                    const active = tab === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setTab(t)}
                        className={`relative min-h-[44px] min-w-[48px] cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                          active ? "text-[#0B2418]" : "text-[#EFECE3] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={reduced ? undefined : "aboutServiceTab"}
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-full bg-[#25D366]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{t}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-5">
                <div className="h-2.5 overflow-hidden rounded-full bg-[#EFECE3]">
                  <motion.div
                    initial={false}
                    animate={{ width: `${current.pct}%` }}
                    transition={{ duration: 0.4, ease: ORGANIC_EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1B3B2B] to-[#25D366]"
                  />
                </div>

                <ol className="mt-4 space-y-2.5">
                  {current.steps.map((s) => (
                    <li
                      key={`${tab}-${s.n}`}
                      className="flex items-center gap-2.5 text-sm text-[#1F2937]"
                    >
                      {s.state === "done" ? (
                        <Check className="h-4 w-4 shrink-0 text-[#16A34A]" aria-hidden="true" />
                      ) : s.state === "active" ? (
                        <CircleDot className="h-4 w-4 shrink-0 text-[#4A3525]" aria-hidden="true" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-[#1B3B2B]/25" aria-hidden="true" />
                      )}
                      <span
                        className={
                          s.state === "done"
                            ? "font-medium text-[#1B3B2B]"
                            : s.state === "active"
                              ? "font-semibold text-[#4A3525]"
                              : "text-[#4B5563]"
                        }
                      >
                        {s.n}. {s.title}
                      </span>
                    </li>
                  ))}
                </ol>

                <Link
                  href="/portal/login"
                  rel="nofollow"
                  prefetch={false}
                  className="no-print mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-3 text-xs font-bold text-[#F8F6F0] transition-all hover:bg-[#11261C]"
                >
                  <span>Buka Demo Portal Klien</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Dual Parallax Real Nursery Documentation Stack (Zero mobile overlap!) */}
          <div className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
            <div className="grid grid-cols-12 items-start gap-4">
              <figure className="organic-card col-span-7 overflow-hidden border border-[#1B3B2B]/15 bg-white">
                <ParallaxFrame speed={18} className="aspect-[4/5] w-full">
                  <Image
                    src="/collection/pembibitan-menyiram.jpeg"
                    alt="Tim mengisi media tanam dan menata polybag bibit kopi"
                    fill
                    sizes="(max-width: 1024px) 55vw, 320px"
                    className="object-cover"
                  />
                </ParallaxFrame>
                <figcaption className="px-4 py-3 text-[11px] font-semibold text-[#4A3525]">
                  Persiapan Media &amp; Polybag
                </figcaption>
              </figure>

              <figure className="organic-card col-span-5 overflow-hidden border border-[#1B3B2B]/15 bg-white sm:mt-10">
                <ParallaxFrame speed={22} className="aspect-[3/4] w-full">
                  <Image
                    src="/collection/pembibitan-polybag.jpeg"
                    alt="Praktisi menyiram bibit kopi di bawah naungan paranet"
                    fill
                    sizes="(max-width: 1024px) 40vw, 240px"
                    className="object-cover"
                  />
                </ParallaxFrame>
                <figcaption className="px-3 py-3 text-[11px] font-semibold text-[#1B3B2B]">
                  Perawatan Rutin
                </figcaption>
              </figure>
            </div>

            <div className="mt-5 rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] px-5 py-4 text-center text-xs text-[#4B5563] shadow-xs">
              <strong className="text-[#1B3B2B]">Cakupan Area:</strong> Lembang
              • Cisarua • Cipanas • Sukajaya
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutParallaxStory() {
  const reduced = useReducedMotion();
  const partnershipWaUrl = buildWhatsAppUrl(
    "Halo tim SiTopiRimba, saya ingin menjadwalkan diskusi kolaborasi atau pengelolaan kebun kopi."
  );

  return (
    <>
      {/* Editorial Biophilic Header */}
      <section className="relative overflow-hidden bg-[#1B3B2B] py-16 text-[#F8F6F0] sm:py-24">
        <BotanicalAura variant="hero" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <motion.div
            initial={reduced ? false : { opacity: 0.15, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ORGANIC_EASE }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/20 bg-[#11261C]/65 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-[#C8B69E] uppercase backdrop-blur-sm">
              Tentang SiTopiRimba • Dari Hutan ke Cangkir
            </p>
            <h1 className="mt-5 font-serif text-3xl leading-tight font-semibold sm:text-5xl">
              Tiga Hal yang Menjadi Fondasi Kami
            </h1>

            <nav
              aria-label="Tiga Poin Utama"
              className="no-print mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
              {[
                { href: "#latar-belakang", label: "01. Latar Belakang" },
                { href: "#visi-misi", label: "02. Visi & Misi" },
                { href: "#kapabilitas", label: "03. Kapabilitas Manajemen" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 bg-[#11261C]/65 px-4 py-2 text-xs font-semibold text-[#F8F6F0] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#11261C]"
                >
                  <span>{item.label}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </motion.div>
        </div>

        {/* Organic curve into cream section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -bottom-px left-0 h-5 bg-[#F8F6F0] sm:h-7"
          style={{
            clipPath: "ellipse(62% 100% at 50% 100%)",
          }}
        />
      </section>

      <ChapterBackground />
      <ChapterVisionMission />
      <ChapterManagement />

      {/* Closing Strip with Symmetric Mobile Horizontal Padding */}
      <section className="bg-[#F8F6F0] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="forest-sheen flex flex-col items-center justify-between gap-6 rounded-[28px] border border-[#1B3B2B]/15 bg-[#11261C] px-6 py-9 text-center text-[#F8F6F0] shadow-xl sm:flex-row sm:px-10 sm:text-left">
              <div>
                <p className="font-serif text-2xl font-semibold">
                  Siap Diskusi Lebih Lanjut?
                </p>
                <p className="mt-1.5 text-sm text-[#EFECE3]/82">
                  Terbuka untuk kemitraan, dukungan pengembangan, dan pengelolaan
                  lahan.
                </p>
              </div>
              <div className="no-print flex flex-wrap items-center justify-center gap-3">
                <a
                  href={partnershipWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#0B2418] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#F8F6F0]/25 px-5 py-3 text-xs font-semibold text-[#F8F6F0] transition-colors hover:bg-[#1B3B2B]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>PDF</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
