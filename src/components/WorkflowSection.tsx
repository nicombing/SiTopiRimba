"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquareText, Compass, Wrench, Coffee } from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: MessageSquareText,
    title: "Ngobrol 15 Menit via WhatsApp (Gratis)",
    description:
      "Kirim lokasi kecamatan, luas lahan, dan 3 foto kondisi kebun untuk diagnosa awal.",
  },
  {
    step: "02",
    icon: Compass,
    title: "Survei Langsung ke Lokasi",
    description:
      "Tim kami mengecek kondisi tanah, naungan, dan kesehatan pohon (khusus Jabodetabek & Bandung).",
  },
  {
    step: "03",
    icon: Wrench,
    title: "Rencana & Eksekusi Perawatan 3 Bulan",
    description:
      "Penyusunan dan pengerjaan SOP pemupukan, pemangkasan, dan penyemaian bibit.",
  },
  {
    step: "04",
    icon: Coffee,
    title: "Panen Berkelanjutan",
    description:
      "Kebun kembali produktif dengan opsi kemitraan penjualan green bean.",
  },
];

export function WorkflowSection() {
  return (
    <section
      id="cara-kerja"
      className="border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#4A3525] uppercase">
              Proses Terukur &amp; Transparan
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
              Alur Kerja SiTopiRimba
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#4B5563]">
            Dimulai dari diagnosa foto sederhana tanpa komitmen, hingga kebun
            kembali memiliki ritme perawatan yang rapi.
          </p>
        </div>

        {/* 4-Step Flow: Vertical timeline on mobile, horizontal connected steps on desktop */}
        <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Desktop horizontal connector line */}
          <div
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-px bg-[#1B3B2B]/20 lg:block"
            aria-hidden="true"
          />

          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex gap-4 lg:flex-col lg:gap-5"
              >
                {/* Mobile vertical connector */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div
                    className="pointer-events-none absolute top-14 bottom-[-2rem] left-6 w-px bg-[#1B3B2B]/20 lg:hidden"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-2 border-[#1B3B2B] bg-[#F8F6F0] text-[#1B3B2B] shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#1B3B2B] text-[11px] font-bold text-[#F8F6F0]">
                    {item.step}
                  </span>
                </div>

                <div className="flex-1 rounded-2xl border border-[#1B3B2B]/10 bg-[#F8F6F0] p-5 lg:p-6">
                  <h3 className="font-serif text-lg leading-snug font-semibold text-[#1B3B2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
