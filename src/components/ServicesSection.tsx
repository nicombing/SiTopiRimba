"use client";

import React from "react";
import {
  MapPin,
  BookOpen,
  Handshake,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SectionBeans } from "./CoffeeBeanParallax";
import { Reveal } from "./MotionPrimitives";

export function ServicesSection() {
  const mainServiceWa = buildWhatsAppUrl(
    "Halo tim SiTopiRimba, saya tertarik berdiskusi mengenai Jasa Pendampingan & Rehabilitasi Kebun (Jabodetabek & Bandung)."
  );
  const sopServiceWa = buildWhatsAppUrl(
    "Halo tim SiTopiRimba, saya ingin informasi lebih lanjut mengenai Kelas & Modul SOP Jarak Jauh."
  );
  const partnerServiceWa = buildWhatsAppUrl(
    "Halo tim SiTopiRimba, saya ingin tahu lebih lanjut tentang skema Kemitraan Bagi Hasil Panen green bean."
  );

  return (
    <section
      id="layanan"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-16 sm:py-24"
    >
      {/* Right-gutter beans stay cleanly opposite left-aligned heading */}
      <SectionBeans variant="green-right" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4A3525]" aria-hidden="true" />
            Tanpa Paket Kaku — Disesuaikan Kondisi Lahan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Skema Kerja Sama
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Setiap kebun memiliki kontur, umur pohon, dan tingkat semak yang
            berbeda. Pilih jalur kolaborasi yang paling sesuai dengan lokasi dan
            kebutuhan lahan Anda.
          </p>
        </Reveal>

        {/* Asymmetric Hierarchy: Primary Service stands out in Deep Forest Green */}
        <div className="mt-11 grid gap-6 lg:grid-cols-12">
          {/* 1. Primary Service */}
          <Reveal className="lg:col-span-6">
            <article className="forest-sheen relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#25D366]/20 bg-[#1B3B2B] p-7 text-[#F8F6F0] shadow-[0_18px_44px_rgba(17,38,28,0.22)] transition-transform duration-300 hover:-translate-y-1 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1 text-xs font-bold tracking-wide text-[#11261C] shadow-sm">
                    Layanan Utama
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F8F6F0]/18 bg-[#11261C]/50 px-3 py-1 text-xs font-medium text-[#C8B69E]">
                    <MapPin className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                    Area: Jabodetabek &amp; Bandung
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl leading-snug font-semibold text-[#F8F6F0]">
                  1. Jasa Pendampingan &amp; Rehabilitasi Kebun
                </h3>

                <p className="mt-3.5 text-sm leading-relaxed text-[#EFECE3]/90 sm:text-[15px]">
                  Pengerjaan langsung oleh tim lapangan (pruning, pemupukan,
                  semai) dengan sistem per kunjungan atau kontrak perawatan 3
                  bulan.
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#F8F6F0]/15 pt-5 text-sm text-[#EFECE3]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D366]/18 text-[#25D366]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Survei kondisi tanah, naungan, dan kepadatan pohon langsung
                      ke kebun.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D366]/18 text-[#25D366]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Eksekusi lapangan bertahap: pembersihan gulma, pemangkasan
                      bentuk/pemeliharaan, pemupukan, dan penyulaman bibit.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D366]/18 text-[#25D366]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Laporan dokumentasi foto rutin via WhatsApp &amp; Portal
                      Klien untuk pemilik lahan yang sibuk di kota.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={mainServiceWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#11261C] shadow-[0_8px_22px_rgba(37,211,102,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F0] sm:w-auto"
                >
                  <span>Diskusikan Skema Pendampingan</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>

          {/* 2 & 3 Complementary Pathways */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* 2. Kelas & Modul SOP Jarak Jauh */}
            <Reveal delay={0.07} className="flex-1">
              <article className="organic-card group flex h-full flex-col justify-between border border-[#4A3525]/15 bg-white p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4A3525]/10 text-[#4A3525] transition-colors duration-200 group-hover:bg-[#4A3525] group-hover:text-[#F8F6F0]">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#EFECE3] px-3 py-1 text-xs font-semibold text-[#4A3525]">
                      Untuk Luar Jangkauan Survei
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#1B3B2B]">
                    2. Kelas &amp; Modul SOP Jarak Jauh
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    Panduan SOP terstruktur, video praktik, dan grup WhatsApp
                    konsultasi bagi pemilik kebun di luar jangkauan survei.
                  </p>
                </div>

                <div className="mt-5 border-t border-[#4A3525]/10 pt-3">
                  <a
                    href={sopServiceWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] transition-colors hover:text-[#4A3525]"
                  >
                    <span>Tanyakan Jadwal &amp; Materi SOP</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* 3. Kemitraan Bagi Hasil Panen */}
            <Reveal delay={0.13} className="flex-1">
              <article className="organic-card group flex h-full flex-col justify-between border border-[#4A3525]/15 bg-white p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B3B2B]/10 text-[#1B3B2B] transition-colors duration-200 group-hover:bg-[#1B3B2B] group-hover:text-[#F8F6F0]">
                      <Handshake className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#1B3B2B]/8 px-3 py-1 text-xs font-semibold text-[#1B3B2B]">
                      Tahap Pasca-Rehabilitasi
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#1B3B2B]">
                    3. Kemitraan Bagi Hasil Panen
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    Setelah kebun pulih dan panen stabil, SiTopiRimba membantu
                    pemasaran hasil green bean dengan skema komisi penjualan yang
                    transparan.
                  </p>
                </div>

                <div className="mt-5 border-t border-[#4A3525]/10 pt-3">
                  <a
                    href={partnerServiceWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] transition-colors hover:text-[#4A3525]"
                  >
                    <span>Pelajari Skema Kemitraan Green Bean</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
