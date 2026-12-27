"use client";

import React from "react";
import { Clock, Trees, ClipboardList } from "lucide-react";
import { SectionBeans } from "./CoffeeBeanParallax";
import { Reveal } from "./MotionPrimitives";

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
      className="topo-pattern relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#F8F6F0] py-16 sm:py-24"
    >
      <SectionBeans variant="roasted-right" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4A3525]" aria-hidden="true" />
            Realita Pemilik Lahan Pegunungan
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1B3B2B] sm:text-4xl">
            Kebun Kopi Berubah Jadi Semak Belukar?
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Banyak pemilik kebun kopi di kawasan Lembang hingga Cisarua
            menghadapi tiga kendala yang sama saat mencoba mengelola lahan dari
            jauh.
          </p>
        </Reveal>

        {/* 3 Organic Editorial Pain-Point Cards */}
        <div className="mt-11 grid gap-6 md:grid-cols-3">
          {PAIN_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.number} delay={idx * 0.07} className="h-full">
                <article className="organic-card group relative flex h-full flex-col justify-between overflow-hidden border border-[#4A3525]/12 bg-white p-7">
                  {/* Subtle organic top forest-to-sand hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 right-0 left-0 h-1 origin-left scale-x-35 bg-gradient-to-r from-[#1B3B2B] via-[#25D366] to-[#C8B69E] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B3B2B]/8 text-[#1B3B2B] transition-colors duration-200 group-hover:bg-[#1B3B2B] group-hover:text-[#F8F6F0]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-2xl font-semibold text-[#4A3525]/25 transition-colors duration-200 group-hover:text-[#4A3525]/55">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-xl font-semibold text-[#1B3B2B]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#4A3525]/10 pt-4 text-xs leading-relaxed text-[#4B5563]">
                    {item.note}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
