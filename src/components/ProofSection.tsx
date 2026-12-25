"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Sprout,
  Users,
  ShieldCheck,
  MoveHorizontal,
} from "lucide-react";
import { SectionBeans } from "./CoffeeBeanParallax";

const CREDENTIALS = [
  {
    icon: ShieldCheck,
    title: "Praktisi Berpengalaman di Lapangan",
    description:
      "Pendekatan berbasis kerja kebun nyata—mulai dari sanitasi lahan, pemangkasan bentuk, hingga manajemen naungan kopi pegunungan.",
  },
  {
    icon: Sprout,
    title: "Dokumentasi Pembibitan Kopi di BPVP",
    description:
      "Standar seleksi biji, media tanam polybag, dan perawatan bibit Arabika yang terukur sebelum turun ke lahan.",
  },
  {
    icon: Award,
    title: "Sertifikasi Pelatihan Resmi Pertanian & Kopi",
    description:
      "Didukung kompetensi pelatihan resmi budidaya dan pengelolaan kebun kopi sesuai kaidah pertanian berkelanjutan.",
  },
  {
    icon: Users,
    title: "Pemberdayaan Petani Lokal Bersama KTH",
    description:
      "Bekerja berdampingan dengan Kelompok Tani Hutan (KTH) setempat agar perawatan kebun berkelanjutan dan berdampak bagi warga sekitar.",
  },
];

export function ProofSection() {
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="dokumentasi"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-16 sm:py-24"
    >
      <SectionBeans variant="roasted-left" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
            Dokumentasi Lapangan Jujur — Tanpa Klaim Berlebihan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Dokumentasi Perawatan &amp; Kredibilitas
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Kami tidak menjanjikan angka panen instan yang muluk-muluk. Fokus
            kami adalah kerja lapangan yang rapi, terukur, dan bisa Anda pantau
            perkembangannya dari bulan ke bulan.
          </p>
        </div>

        {/* Interactive Before / After Comparison Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-[#F8F6F0] shadow-md"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-[#1B3B2B]/10 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#1B3B2B] sm:text-xl">
                Transformasi Lahan Semak Menjadi Kebun Terawat
              </h3>
              <p className="mt-0.5 text-xs text-[#4B5563] sm:text-sm">
                Geser tuas di tengah untuk membandingkan kondisi sebelum dan
                sesudah rehabilitasi.
              </p>
            </div>

            {/* Accessible Quick View Buttons */}
            <div
              className="inline-flex self-start rounded-full border border-[#1B3B2B]/15 bg-white p-1 text-xs font-medium"
              role="group"
              aria-label="Pilih tampilan perbandingan"
            >
              <button
                type="button"
                onClick={() => setSliderPos(88)}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  sliderPos >= 75
                    ? "bg-[#4A3525] text-[#F8F6F0]"
                    : "text-[#4B5563] hover:text-[#1B3B2B]"
                }`}
              >
                Sebelum
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(50)}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  sliderPos > 25 && sliderPos < 75
                    ? "bg-[#1B3B2B] text-[#F8F6F0]"
                    : "text-[#4B5563] hover:text-[#1B3B2B]"
                }`}
              >
                50 / 50
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(12)}
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  sliderPos <= 25
                    ? "bg-[#1B3B2B] text-[#F8F6F0]"
                    : "text-[#4B5563] hover:text-[#1B3B2B]"
                }`}
              >
                Sesudah
              </button>
            </div>
          </div>

          {/* Draggable Comparison Viewport */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden bg-[#11261C] sm:aspect-[16/9]"
          >
            {/* Base Layer: AFTER (Rehabilitated) */}
            <Image
              src="/images/after-rehabilitated.jpg"
              alt="Kondisi kebun kopi setelah rehabilitasi: barisan bersih, pohon terpangkas rapi, daun hijau segar"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="pointer-events-none object-cover"
            />

            {/* Clipped Overlay: BEFORE (Neglected) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <Image
                src="/images/before-neglected.jpg"
                alt="Kondisi kebun kopi sebelum rehabilitasi: semak belukar padat, cabang tidak terawat dan berlumut"
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
              />
            </div>

            {/* Corner Labels */}
            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#4A3525]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#F8F6F0] backdrop-blur-sm">
              Sebelum — Lahan Semak
            </span>
            <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#1B3B2B]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#F8F6F0] backdrop-blur-sm">
              Sesudah — Kebun Terawat
            </span>

            {/* Vertical Divider & Drag Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F8F6F0] shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F8F6F0] bg-[#1B3B2B] text-[#F8F6F0] shadow-lg">
                <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            {/* Keyboard-accessible range slider overlay */}
            <input
              type="range"
              min={5}
              max={95}
              value={Math.round(sliderPos)}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Geser perbandingan sebelum dan sesudah rehabilitasi kebun"
              className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-1/2 focus:-translate-x-1/2 focus:rounded-lg focus:bg-[#1B3B2B] focus:px-3 focus:py-2"
            />
          </div>

          {/* Grounded Field Notes Strip */}
          <div className="grid gap-4 bg-[#F8F6F0] px-5 py-4 text-xs text-[#4B5563] sm:grid-cols-2 sm:px-7 sm:text-sm">
            <div className="flex items-start gap-2.5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#4A3525]" />
              <p>
                <strong className="font-semibold text-[#1F2937]">
                  Kondisi Awal:
                </strong>{" "}
                Gulma menutup piringan pohon, tunas air rimbun, sirkulasi udara
                dan cahaya matahari terhambat.
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#1B3B2B]" />
              <p>
                <strong className="font-semibold text-[#1F2937]">
                  Setelah Perawatan 3 Bulan:
                </strong>{" "}
                Jalur perawatan bersih, mulsa organik tertata, tajuk terbuka
                sehat untuk merangsang pembungaan berikutnya.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Credentials & Field Nursery Documentation */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Nursery Photo Card */}
          <div className="relative overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-[#1B3B2B] lg:col-span-5">
            <div className="relative h-64 w-full lg:h-full lg:min-h-[360px]">
              <Image
                src="/collection/pembibitan-polybag.jpeg"
                alt="Dokumentasi pembibitan kopi: praktisi menyiram bibit dalam polybag di bawah naungan paranet"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#11261C]/95 via-[#11261C]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-0 bottom-0 left-0 p-6 text-[#F8F6F0]">
                <span className="inline-block rounded-full border border-[#F8F6F0]/25 bg-[#11261C]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase backdrop-blur-sm">
                  Dokumentasi Pembibitan &amp; Lapangan
                </span>
                <p className="mt-3 font-serif text-lg leading-snug font-medium">
                  Seleksi bibit yang tepat menentukan daya tahan kebun untuk
                  5–10 tahun ke depan.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Honest Credential Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CREDENTIALS.map((cred) => {
              const Icon = cred.icon;
              return (
                <article
                  key={cred.title}
                  className="flex flex-col rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#1B3B2B]">
                    {cred.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {cred.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
