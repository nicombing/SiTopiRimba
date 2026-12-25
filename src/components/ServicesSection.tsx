"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  BookOpen,
  Handshake,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SectionBeans } from "./CoffeeBeanParallax";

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
      className="relative overflow-hidden border-b border-[#1C1510]/10 bg-[#FAF7F2] py-16 sm:py-24"
    >
      <SectionBeans variant="green-left" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9E6B3B] uppercase">
            Tanpa Paket Kaku — Disesuaikan Kondisi Lahan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1510] sm:text-4xl">
            Skema Kerja Sama
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Setiap kebun memiliki kontur, umur pohon, dan tingkat semak yang
            berbeda. Pilih jalur kolaborasi yang paling sesuai dengan lokasi dan
            kebutuhan lahan Anda.
          </p>
        </div>

        {/* Asymmetric Hierarchy: Primary Service stands out in Deep Forest Green */}
        <div className="mt-11 grid gap-6 lg:grid-cols-12">
          {/* 1. Primary Service */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl bg-[#1C1510] p-7 text-[#FAF7F2] shadow-lg sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1 text-xs font-bold tracking-wide text-[#120D0A]">
                  Layanan Utama
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFBC94]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Area: Jabodetabek &amp; Bandung
                </span>
              </div>

              <h3 className="mt-6 font-serif text-2xl leading-snug font-semibold text-[#FAF7F2]">
                1. Jasa Pendampingan &amp; Rehabilitasi Kebun
              </h3>

              <p className="mt-3.5 text-sm leading-relaxed text-[#F1EAE0]/90 sm:text-[15px]">
                Pengerjaan langsung oleh tim lapangan (pruning, pemupukan,
                semai) dengan sistem per kunjungan atau kontrak perawatan 3
                bulan.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#FAF7F2]/15 pt-5 text-sm text-[#F1EAE0]">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span>
                    Survei kondisi tanah, naungan, dan kepadatan pohon langsung
                    ke kebun.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span>
                    Eksekusi lapangan bertahap: pembersihan gulma, pemangkasan
                    bentuk/pemeliharaan, pemupukan, dan penyulaman bibit.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span>
                    Laporan dokumentasi foto rutin via WhatsApp untuk pemilik
                    lahan yang sibuk di kota.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={mainServiceWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#120D0A] transition-colors hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2] sm:w-auto"
              >
                <span>Diskusikan Skema Pendampingan</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* 2 & 3 Complementary Pathways */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* 2. Kelas & Modul SOP Jarak Jauh */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex flex-1 flex-col justify-between rounded-2xl border border-[#9E6B3B]/15 bg-white p-7 shadow-[0_2px_12px_rgba(28,21,16,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#9E6B3B]/10 text-[#9E6B3B]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[#9E6B3B]">
                    Untuk Luar Jangkauan Survei
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-[#1C1510]">
                  2. Kelas &amp; Modul SOP Jarak Jauh
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  Panduan SOP terstruktur, video praktik, dan grup WhatsApp
                  konsultasi bagi pemilik kebun di luar jangkauan survei.
                </p>
              </div>

              <div className="mt-6 border-t border-[#9E6B3B]/10 pt-4">
                <a
                  href={sopServiceWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1510] transition-colors hover:text-[#9E6B3B]"
                >
                  <span>Tanyakan Jadwal &amp; Materi SOP</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>

            {/* 3. Kemitraan Bagi Hasil Panen */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="flex flex-1 flex-col justify-between rounded-2xl border border-[#9E6B3B]/15 bg-white p-7 shadow-[0_2px_12px_rgba(28,21,16,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1510]/10 text-[#1C1510]">
                    <Handshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[#1C1510]">
                    Tahap Pasca-Rehabilitasi
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-[#1C1510]">
                  3. Kemitraan Bagi Hasil Panen
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  Setelah kebun pulih dan panen stabil, SiTopiRimba membantu
                  pemasaran hasil green bean dengan skema komisi penjualan yang
                  transparan.
                </p>
              </div>

              <div className="mt-6 border-t border-[#9E6B3B]/10 pt-4">
                <a
                  href={partnerServiceWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1510] transition-colors hover:text-[#9E6B3B]"
                >
                  <span>Pelajari Skema Kemitraan Green Bean</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
