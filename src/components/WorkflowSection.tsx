"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { MessageSquareText, Compass, Wrench, Coffee } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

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
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });

  return (
    <section
      ref={sectionRef}
      id="cara-kerja"
      className="relative overflow-hidden border-b border-[#1B3B2B]/10 bg-[#EFECE3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1B3B2B]" aria-hidden="true" />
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
        </Reveal>

        {/* 4-Step Flow with Scroll-Driven Progress Track */}
        <ol className="relative mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Desktop horizontal track + live scroll progress fill */}
          <div
            className="pointer-events-none absolute top-7 right-12 left-12 hidden h-[2px] overflow-hidden rounded-full bg-[#1B3B2B]/15 lg:block"
            aria-hidden="true"
          >
            <motion.div
              style={reduced ? { scaleX: 1 } : { scaleX: lineProgress }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#1B3B2B] via-[#25D366] to-[#4A3525]"
            />
          </div>

          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className="relative flex gap-4 lg:flex-col lg:gap-5">
                {/* Mobile vertical connector */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div
                    className="pointer-events-none absolute top-14 bottom-[-1.75rem] left-6.5 w-[2px] bg-gradient-to-b from-[#1B3B2B]/35 to-[#1B3B2B]/12 lg:hidden"
                    aria-hidden="true"
                  />
                )}

                <Reveal
                  delay={idx * 0.06}
                  className="group flex w-full gap-4 lg:flex-col lg:gap-5"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#1B3B2B] bg-[#F8F6F0] text-[#1B3B2B] shadow-md transition-all duration-300 group-hover:border-[#25D366] group-hover:bg-[#1B3B2B] group-hover:text-[#F8F6F0]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#1B3B2B] text-[11px] font-bold text-[#F8F6F0] ring-2 ring-[#EFECE3] transition-colors duration-300 group-hover:bg-[#25D366] group-hover:text-[#11261C]">
                      {item.step}
                    </span>
                  </div>

                  <div className="organic-card flex-1 border border-[#1B3B2B]/10 bg-[#F8F6F0] p-5 lg:p-6">
                    <h3 className="font-serif text-lg leading-snug font-semibold text-[#1B3B2B]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
