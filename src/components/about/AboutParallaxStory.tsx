"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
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

  const mainImgY = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const accentImgY = useTransform(scrollYProgress, [0, 1], [-36, 48]);
  const beanY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const beanRotate = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      ref={ref}
      id="latar-belakang"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-20 sm:py-28"
    >
      {/* Parallax floating bean */}
      <motion.img
        src="/images/roasted-beans.webp"
        alt=""
        style={reduced ? undefined : { y: beanY, rotate: beanRotate }}
        className="no-print pointer-events-none absolute top-4 -right-20 hidden w-48 opacity-35 select-none will-change-transform lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Parallax Layered Visual */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
            <motion.figure
              style={reduced ? undefined : { y: mainImgY }}
              className="relative w-[78%] overflow-hidden rounded-3xl border border-[#1B3B2B]/15 bg-[#11261C] shadow-2xl will-change-transform"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/collection/sertifikasi-kemnaker.jpeg"
                  alt="Praktisi SiTopiRimba memegang dokumen sertifikasi pelatihan resmi"
                  fill
                  sizes="(max-width: 1024px) 75vw, 420px"
                  className="object-cover object-[58%_24%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#11261C]/65 via-transparent to-transparent" />
                <figcaption className="absolute top-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-[#11261C]/80 px-3 py-1.5 text-[11px] font-semibold text-[#F8F6F0] backdrop-blur-sm">
                  <Award className="h-3.5 w-3.5 shrink-0 text-[#25D366]" />
                  <span>Praktik &amp; Sertifikasi Resmi</span>
                </figcaption>
              </div>
            </motion.figure>

            <motion.figure
              style={reduced ? undefined : { y: accentImgY }}
              className="absolute right-0 -bottom-6 w-[48%] overflow-hidden rounded-2xl border-4 border-[#F8F6F0] bg-[#EFECE3] shadow-xl will-change-transform"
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
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="pt-4 lg:col-span-6 lg:pt-0"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B]/8 px-3.5 py-1 text-xs font-bold tracking-wider text-[#4A3525] uppercase">
              01 • Latar Belakang
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
              Dari Lapangan Nyata, Bukan Sekadar Konsep
            </h2>

            <ul className="mt-7 space-y-4">
              <li className="flex items-start gap-3.5 rounded-2xl border border-[#1B3B2B]/10 bg-white p-4 shadow-xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0]">
                  <Sprout className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3B2B]">
                    Filosofi &ldquo;Si Topi Rimba&rdquo;
                  </p>
                  <p className="mt-0.5 text-sm text-[#4B5563]">
                    Turun langsung ke lahan pegunungan—merawat kopi dari hutan
                    sampai ke cangkir.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-2xl border border-[#1B3B2B]/10 bg-white p-4 shadow-xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4A3525] text-[#F8F6F0]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3B2B]">
                    Kompetensi Tersertifikasi
                  </p>
                  <p className="mt-0.5 text-sm text-[#4B5563]">
                    Didukung pelatihan resmi pertanian kopi &amp; praktik
                    pembibitan terstandar.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3.5 rounded-2xl border border-[#1B3B2B]/10 bg-white p-4 shadow-xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0]">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3B2B]">
                    Kolaborasi Bersama KTH
                  </p>
                  <p className="mt-0.5 text-sm text-[#4B5563]">
                    Menjawab masalah kebun terbengkalai bersama petani lokal
                    Jawa Barat.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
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

  const bgY = useTransform(scrollYProgress, [0, 1], [-55, 55]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.06, 1.14]);
  const greenBeanY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const roastedBeanY = useTransform(scrollYProgress, [0, 1], [-55, 65]);
  const greenRotate = useTransform(scrollYProgress, [0, 1], [12, -24]);
  const roastedRotate = useTransform(scrollYProgress, [0, 1], [-16, 18]);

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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#11261C]/90 via-[#1B3B2B]/80 to-[#11261C]/95"
        aria-hidden="true"
      />

      {/* Floating Green & Roasted Coffee Beans in Parallax */}
      <motion.img
        src="/images/green-beans.webp"
        alt=""
        style={reduced ? undefined : { y: greenBeanY, rotate: greenRotate }}
        className="no-print pointer-events-none absolute top-12 -left-20 hidden w-48 opacity-35 brightness-90 select-none will-change-transform md:block lg:-left-10 lg:w-52"
        aria-hidden="true"
      />
      <motion.img
        src="/images/roasted-beans.webp"
        alt=""
        style={reduced ? undefined : { y: roastedBeanY, rotate: roastedRotate }}
        className="no-print pointer-events-none absolute -right-20 bottom-10 hidden w-48 opacity-35 brightness-90 select-none will-change-transform md:block lg:-right-10 lg:w-56"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/35 bg-[#11261C]/70 px-4 py-1 text-xs font-bold tracking-wider text-[#25D366] uppercase backdrop-blur-sm">
            02 • Visi &amp; Misi
          </span>

          {/* Punchy Vision */}
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-[#F8F6F0]/18 bg-[#11261C]/65 p-7 shadow-2xl backdrop-blur-md sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#C8B69E] uppercase">
              <Eye className="h-4 w-4 text-[#25D366]" />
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
                className="flex items-center gap-4 rounded-2xl border border-[#F8F6F0]/15 bg-[#11261C]/65 px-5 py-4 backdrop-blur-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-xs font-bold text-[#0B2418]">
                  {item.n}
                </span>
                <div className="flex items-center gap-2">
                  <Target className="hidden h-4 w-4 shrink-0 text-[#C8B69E] sm:block" />
                  <p className="text-sm font-medium text-[#EFECE3] sm:text-[15px]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ChapterManagement() {
  const [tab, setTab] = useState<ServiceTab>("1A");
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftPhotoY = useTransform(scrollYProgress, [0, 1], [50, -40]);
  const rightPhotoY = useTransform(scrollYProgress, [0, 1], [-45, 50]);
  const beanY = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const beanRotate = useTransform(scrollYProgress, [0, 1], [8, -20]);

  const current = SERVICE_STEPS[tab];

  return (
    <section
      ref={ref}
      id="kapabilitas"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-20 sm:py-28"
    >
      {/* Floating green bean accent */}
      <motion.img
        src="/images/green-beans.webp"
        alt=""
        style={reduced ? undefined : { y: beanY, rotate: beanRotate }}
        className="no-print pointer-events-none absolute top-12 -left-14 hidden w-52 opacity-40 select-none will-change-transform lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Concise Key Points + Interactive 1A/1B Card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#1B3B2B]/10 px-3.5 py-1 text-xs font-bold tracking-wider text-[#4A3525] uppercase">
              03 • Kapabilitas Manajemen
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
              Dikelola Rapi, Dipantau Digital dari Mana Saja
            </h2>

            {/* 3 ultra-crisp capability pills */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Smartphone, label: "Foto Lapangan", sub: "Upload dari HP" },
                { icon: Check, label: "5 Tahap SOP", sub: "Jelas & terukur" },
                { icon: ShieldCheck, label: "Tagihan Rapi", sub: "Status real-time" },
              ].map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.label}
                    className="rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] p-3.5 text-center"
                  >
                    <Icon className="mx-auto h-5 w-5 text-[#1B3B2B]" />
                    <p className="mt-1.5 text-xs font-bold text-[#1B3B2B]">
                      {cap.label}
                    </p>
                    <p className="text-[11px] text-[#4B5563]">{cap.sub}</p>
                  </div>
                );
              })}
            </div>

            {/* Compact Interactive Portal Preview */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-white shadow-lg">
              <div className="flex items-center justify-between gap-2 bg-[#1B3B2B] px-4 py-3 text-[#F8F6F0]">
                <div>
                  <p className="text-xs font-bold">{current.label}</p>
                  <p className="text-[11px] text-[#C8B69E]">
                    {current.doneLabel}
                  </p>
                </div>
                <div
                  role="tablist"
                  aria-label="Pilih alur layanan"
                  className="inline-flex rounded-full bg-[#11261C] p-0.5"
                >
                  {(["1A", "1B"] as ServiceTab[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="tab"
                      aria-selected={tab === t}
                      onClick={() => setTab(t)}
                      className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                        tab === t
                          ? "bg-[#25D366] text-[#0B2418]"
                          : "text-[#EFECE3]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4">
                <div className="h-2 overflow-hidden rounded-full bg-[#EFECE3]">
                  <div
                    className="h-full rounded-full bg-[#25D366] transition-all duration-300"
                    style={{ width: `${current.pct}%` }}
                  />
                </div>

                <ol className="mt-4 space-y-2">
                  {current.steps.map((s) => (
                    <li
                      key={s.n}
                      className="flex items-center gap-2.5 text-sm text-[#1F2937]"
                    >
                      {s.state === "done" ? (
                        <Check className="h-4 w-4 shrink-0 text-[#16A34A]" />
                      ) : s.state === "active" ? (
                        <CircleDot className="h-4 w-4 shrink-0 text-[#4A3525]" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-[#1B3B2B]/25" />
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
                  className="no-print mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-xs font-bold text-[#F8F6F0] transition-colors hover:bg-[#11261C]"
                >
                  <span>Buka Demo Portal Klien</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Dual Parallax Real Nursery Documentation Stack */}
          <div className="relative mx-auto grid w-full max-w-md grid-cols-12 items-start gap-4 lg:col-span-6 lg:max-w-none">
            <motion.figure
              style={reduced ? undefined : { y: leftPhotoY }}
              className="col-span-7 overflow-hidden rounded-3xl border border-[#1B3B2B]/15 bg-white shadow-xl will-change-transform"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/collection/pembibitan-menyiram.jpeg"
                  alt="Tim mengisi media tanam dan menata polybag bibit kopi"
                  fill
                  sizes="(max-width: 1024px) 55vw, 320px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-[11px] font-semibold text-[#4A3525]">
                Persiapan Media &amp; Polybag
              </figcaption>
            </motion.figure>

            <motion.figure
              style={reduced ? undefined : { y: rightPhotoY }}
              className="col-span-5 mt-14 overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-white shadow-xl will-change-transform"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/collection/pembibitan-polybag.jpeg"
                  alt="Praktisi menyiram bibit kopi di bawah naungan paranet"
                  fill
                  sizes="(max-width: 1024px) 40vw, 240px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-3 py-2 text-[11px] font-semibold text-[#1B3B2B]">
                Perawatan Rutin
              </figcaption>
            </motion.figure>

            <div className="col-span-12 rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] px-5 py-3.5 text-center text-xs text-[#4B5563]">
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
      {/* Minimal Visual Header */}
      <section className="relative overflow-hidden bg-[#1B3B2B] py-16 text-[#F8F6F0] sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 55% at 20% 25%, rgba(37,211,102,0.3), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 75%, rgba(200,182,158,0.25), transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs font-bold tracking-[0.2em] text-[#C8B69E] uppercase">
              Tentang SiTopiRimba • Dari Hutan ke Cangkir
            </p>
            <h1 className="mt-4 font-serif text-3xl leading-tight font-semibold sm:text-5xl">
              Tiga Hal yang Menjadi Fondasi Kami
            </h1>

            <nav
              aria-label="Tiga Poin Utama"
              className="no-print mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {[
                { href: "#latar-belakang", label: "01. Latar Belakang" },
                { href: "#visi-misi", label: "02. Visi & Misi" },
                { href: "#kapabilitas", label: "03. Kapabilitas Manajemen" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 bg-[#11261C]/60 px-4 py-2 text-xs font-semibold text-[#F8F6F0] transition-colors hover:border-[#25D366] hover:bg-[#11261C]"
                >
                  <span>{item.label}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-[#25D366]" />
                </a>
              ))}
            </nav>
          </motion.div>
        </div>
      </section>

      <ChapterBackground />
      <ChapterVisionMission />
      <ChapterManagement />

      {/* Minimal Closing Strip */}
      <section className="bg-[#F8F6F0] py-14 sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#11261C] px-6 py-9 text-center text-[#F8F6F0] shadow-xl sm:flex-row sm:px-10 sm:text-left">
          <div>
            <p className="font-serif text-2xl font-semibold">
              Siap Diskusi Lebih Lanjut?
            </p>
            <p className="mt-1 text-sm text-[#EFECE3]/80">
              Terbuka untuk kemitraan, dukungan pengembangan, dan pengelolaan
              lahan.
            </p>
          </div>
          <div className="no-print flex flex-wrap items-center justify-center gap-3">
            <a
              href={partnershipWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#0B2418] hover:bg-[#1EBE5B]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Hubungi via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/25 px-4 py-3 text-xs font-semibold text-[#F8F6F0] hover:bg-[#1B3B2B]"
            >
              <Printer className="h-4 w-4" />
              <span>PDF</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
