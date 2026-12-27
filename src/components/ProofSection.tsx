"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Award,
  Sprout,
  Users,
  ShieldCheck,
  MoveHorizontal,
} from "lucide-react";
import { SectionBeans } from "./CoffeeBeanParallax";
import { ParallaxFrame, Reveal } from "./MotionPrimitives";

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
  const [isDragging, setIsDragging] = useState(false);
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
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="dokumentasi"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-16 sm:py-24"
    >
      <SectionBeans variant="roasted-bottom-right" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1B3B2B]" aria-hidden="true" />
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
        </Reveal>

        {/* Interactive Before / After Comparison Card */}
        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-[24px] border border-[#1B3B2B]/15 bg-[#F8F6F0] shadow-[0_14px_40px_rgba(17,38,28,0.1)]">
            <div className="flex flex-col justify-between gap-4 border-b border-[#1B3B2B]/10 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1B3B2B] sm:text-xl">
                  Transformasi Lahan Semak Menjadi Kebun Terawat
                </h3>
                <p className="mt-0.5 text-xs text-[#4B5563] sm:text-sm">
                  Geser tuas di tengah untuk membandingkan kondisi sebelum dan
                  sesudah rehabilitasi.
                </p>
              </div>

              {/* Accessible Quick View Buttons (>= 44px touch targets) */}
              <div
                className="inline-flex self-start rounded-full border border-[#1B3B2B]/15 bg-white p-1 text-xs font-semibold shadow-xs"
                role="group"
                aria-label="Pilih tampilan perbandingan"
              >
                <button
                  type="button"
                  onClick={() => setSliderPos(88)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 transition-all ${
                    sliderPos >= 75
                      ? "bg-[#4A3525] text-[#F8F6F0] shadow-xs"
                      : "text-[#4B5563] hover:text-[#1B3B2B]"
                  }`}
                >
                  Sebelum
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(50)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 transition-all ${
                    sliderPos > 25 && sliderPos < 75
                      ? "bg-[#1B3B2B] text-[#F8F6F0] shadow-xs"
                      : "text-[#4B5563] hover:text-[#1B3B2B]"
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPos(12)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 transition-all ${
                    sliderPos <= 25
                      ? "bg-[#1B3B2B] text-[#F8F6F0] shadow-xs"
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
              onPointerCancel={handlePointerUp}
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

              {/* Mobile-Safe Responsive Corner Labels (Never collide at 390px) */}
              <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-[#F8F6F0]/20 bg-[#4A3525]/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#F8F6F0] shadow-sm backdrop-blur-md sm:top-4 sm:left-4 sm:px-3.5 sm:text-xs">
                <span className="sm:hidden">Sebelum</span>
                <span className="hidden sm:inline">Sebelum — Lahan Semak</span>
              </span>
              <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-[#F8F6F0]/20 bg-[#1B3B2B]/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#F8F6F0] shadow-sm backdrop-blur-md sm:top-4 sm:right-4 sm:px-3.5 sm:text-xs">
                <span className="sm:hidden">Sesudah</span>
                <span className="hidden sm:inline">Sesudah — Kebun Terawat</span>
              </span>

              {/* Vertical Divider & Tactile Drag Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F8F6F0] shadow-[0_0_16px_rgba(0,0,0,0.55)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div
                  className={`absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F8F6F0] bg-[#1B3B2B] text-[#F8F6F0] shadow-[0_6px_22px_rgba(0,0,0,0.4)] transition-transform duration-150 ${
                    isDragging ? "scale-110 ring-4 ring-[#25D366]/45" : "ring-2 ring-[#11261C]/30"
                  }`}
                >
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
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#4A3525]" />
                <p>
                  <strong className="font-semibold text-[#1F2937]">
                    Kondisi Awal:
                  </strong>{" "}
                  Gulma menutup piringan pohon, tunas air rimbun, sirkulasi udara
                  dan cahaya matahari terhambat.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#1B3B2B]" />
                <p>
                  <strong className="font-semibold text-[#1F2937]">
                    Setelah Perawatan 3 Bulan:
                  </strong>{" "}
                  Jalur perawatan bersih, mulsa organik tertata, tajuk terbuka
                  sehat untuk merangsang pembungaan berikutnya.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Credentials & Field Nursery Documentation */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Nursery Photo Card with subtle parallax */}
          <Reveal className="lg:col-span-5">
            <div className="organic-card relative h-full overflow-hidden border border-[#1B3B2B]/15 bg-[#1B3B2B]">
              <ParallaxFrame
                speed={18}
                className="h-64 w-full lg:h-full lg:min-h-[360px]"
              >
                <Image
                  src="/collection/pembibitan-polybag.jpeg"
                  alt="Dokumentasi pembibitan kopi: praktisi menyiram bibit dalam polybag di bawah naungan paranet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />
              </ParallaxFrame>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11261C]/95 via-[#11261C]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-0 bottom-0 left-0 p-6 text-[#F8F6F0]">
                <span className="inline-block rounded-full border border-[#F8F6F0]/25 bg-[#11261C]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase backdrop-blur-md">
                  Dokumentasi Pembibitan &amp; Lapangan
                </span>
                <p className="mt-3 font-serif text-lg leading-snug font-medium">
                  Seleksi bibit yang tepat menentukan daya tahan kebun untuk
                  5–10 tahun ke depan.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Honest Credential Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CREDENTIALS.map((cred, idx) => {
              const Icon = cred.icon;
              return (
                <Reveal key={cred.title} delay={idx * 0.05} className="h-full">
                  <article className="organic-card group flex h-full flex-col border border-[#1B3B2B]/12 bg-[#F8F6F0] p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3B2B] text-[#F8F6F0] transition-colors duration-200 group-hover:bg-[#25D366] group-hover:text-[#11261C]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-[#1B3B2B]">
                      {cred.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {cred.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
