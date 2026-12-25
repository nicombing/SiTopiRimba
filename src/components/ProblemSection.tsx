"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Trees, ClipboardList } from "lucide-react";
import { SectionBeans } from "./CoffeeBeanParallax";

const PAIN_POINTS = [
  {
    number: "01",
    icon: Clock,
    title: "Sibuk & Jauh dari Lokasi",
    description:
      "Punya lahan di pegunungan tapi tidak punya waktu mengawasi perawatan rutin.",
    note: "Umum dialami pemilik lahan asal Jakarta, Jabodetabek, dan Bandung.",
  },
  {
    number: "02",
    icon: Trees,
    title: "Pohon Tua & Tidak Terurus",
    description:
      "Tajuk rimbun tidak dipangkas, gulma menumpuk, dan hasil panen terus menurun.",
    note: "Tanpa pemangkasan terukur, nutrisi habis untuk tunas air dan gulma.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Bingung Mulai dari Mana",
    description:
      "Tidak punya SOP pemupukan, pemangkasan (pruning), dan penyemaian yang tepat.",
    note: "Perawatan tanpa standar membuat biaya keluar terus tanpa arah hasil.",
  },
];

export function ProblemSection() {
  return (
    <section
      id="masalah-kebun"
      className="topo-pattern relative overflow-hidden border-b border-[#1C1510]/10 bg-[#FAF7F2] py-16 sm:py-24"
    >
      <SectionBeans variant="roasted-right" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9E6B3B] uppercase">
            Realita Pemilik Lahan Pegunungan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1510] sm:text-4xl">
            Kebun Kopi Berubah Jadi Semak Belukar?
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Banyak pemilik kebun kopi di kawasan Lembang hingga Cisarua
            menghadapi tiga kendala yang sama saat mencoba mengelola lahan dari
            jauh.
          </p>
        </div>

        {/* 3 Clean Editorial Pain-Point Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-[#9E6B3B]/12 bg-white p-7 shadow-[0_2px_12px_rgba(28,21,16,0.04)] transition-shadow hover:shadow-[0_8px_24px_rgba(28,21,16,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1510]/8 text-[#1C1510]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-sm font-semibold text-[#9E6B3B]/60">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-semibold text-[#1C1510]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#9E6B3B]/10 pt-4 text-xs leading-relaxed text-[#4B5563]">
                  {item.note}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
