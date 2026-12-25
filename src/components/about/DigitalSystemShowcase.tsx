"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Circle,
  CircleDot,
  Database,
  ExternalLink,
  MessageSquareText,
  MonitorCheck,
  Smartphone,
} from "lucide-react";
import { SectionBeans } from "@/components/CoffeeBeanParallax";

type ServiceTab = "1A" | "1B";

const ARCHITECTURE_LAYERS = [
  {
    icon: MessageSquareText,
    step: "Lapisan 01",
    title: "Diagnosa Awal Digital",
    description:
      "Calon klien & mitra mengirim lokasi, luas lahan, umur pohon, dan 3 foto kebun melalui WA Builder 30 detik sebelum survei dijadwalkan.",
  },
  {
    icon: Smartphone,
    step: "Lapisan 02",
    title: "Pelaporan Lapangan & Portal Klien",
    description:
      "Tim lapangan mengunggah foto yang otomatis dikompresi langsung dari ponsel ke /admin. Pemilik & investor memantau progres real-time di /portal.",
  },
  {
    icon: Database,
    step: "Lapisan 03",
    title: "Operasi Data & Pertumbuhan Terukur",
    description:
      "Didukung Supabase dengan Row-Level Security (setiap klien hanya melihat datanya sendiri) serta workspace internal Marketing OS untuk eksekusi organik.",
  },
];

const PREVIEW_DATA: Record<
  ServiceTab,
  {
    name: string;
    plot: string;
    location: string;
    progressLabel: string;
    progressPct: number;
    photo: string;
    photoAlt: string;
    note: string;
    invoiceNumber: string;
    invoiceStatus: string;
    steps: { pos: number; title: string; desc: string; status: "done" | "in_progress" | "pending" }[];
  }
> = {
  "1A": {
    name: "Pembibitan & Persiapan Lahan",
    plot: "Contoh Alur Proyek 1A",
    location: "Sukajaya, Bogor • ±1.050 MDPL",
    progressLabel: "2 / 5 tahap selesai",
    progressPct: 40,
    photo: "/collection/pembibitan-menyiram.jpeg",
    photoAlt: "Tim mengisi media tanam dan menata polybag bibit kopi di bedengan berbingkai bambu",
    note: "Pengisian media tanam polybag dan penyemaian tahap awal selesai di bedengan naungan paranet.",
    invoiceNumber: "INV-1A-001",
    invoiceStatus: "Lunas",
    steps: [
      { pos: 1, title: "Bibit", desc: "Pilih bibit unggul.", status: "done" },
      { pos: 2, title: "Semai", desc: "Semai di bedengan atau polybag.", status: "done" },
      { pos: 3, title: "Rawat Bibit", desc: "Siram, pasang naungan, dan pupuk ringan.", status: "in_progress" },
      { pos: 4, title: "Siapkan Lahan", desc: "Bersihkan lahan, lubang 60×60 cm, isi kompos, diamkan 3 bulan.", status: "pending" },
      { pos: 5, title: "Pindah Tanam", desc: "Pindah setelah bibit kuat dan tanah matang.", status: "pending" },
    ],
  },
  "1B": {
    name: "Perawatan Kebun Sampai Panen",
    plot: "Contoh Alur Proyek 1B",
    location: "Cisarua, Bogor • ±1.200 MDPL",
    progressLabel: "1 / 5 tahap selesai",
    progressPct: 20,
    photo: "/collection/pembibitan-polybag.jpeg",
    photoAlt: "Praktisi menyiram bibit kopi dalam polybag secara rutin di bawah naungan paranet",
    note: "Contoh laporan foto berkala di Portal Klien: setiap kunjungan lapangan & perawatan bibit tercatat rapi dengan bukti visual bertanggal.",
    invoiceNumber: "INV-1B-001",
    invoiceStatus: "Menunggu Pembayaran",
    steps: [
      { pos: 1, title: "Pembersihan", desc: "Babat gulma dan bersihkan piringan pohon.", status: "done" },
      { pos: 2, title: "Pemupukan", desc: "Dilakukan secara terukur setiap 3 bulan.", status: "in_progress" },
      { pos: 3, title: "Pemangkasan", desc: "Pangkas tajuk dan tunas air.", status: "pending" },
      { pos: 4, title: "Hama & Penyakit", desc: "Pantau dan tangani serangan secara dini.", status: "pending" },
      { pos: 5, title: "Panen Cherry Merah", desc: "Panen selektif buah matang sempurna.", status: "pending" },
    ],
  },
};

export function DigitalSystemShowcase() {
  const [tab, setTab] = useState<ServiceTab>("1A");
  const current = PREVIEW_DATA[tab];

  return (
    <section
      id="manajemen-digital"
      className="topo-pattern relative overflow-hidden border-b border-[#1C1510]/10 bg-[#FAF7F2] py-16 sm:py-24"
    >
      <SectionBeans variant="mixed" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#9E6B3B] uppercase">
            03 • Manajemen Digital &amp; Transparansi
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#1C1510] sm:text-4xl">
            Bukan Sekadar Janji di Atas Kertas—Sistem Digitalnya Sudah Berjalan
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#4B5563]">
            Banyak bisnis agraria gagal meyakinkan investor atau pemilik lahan
            karena tidak ada visibilitas kerja lapangan. SiTopiRimba membangun
            ekosistem digital sendiri agar setiap tahap proyek, foto bukti, dan
            tagihan dapat dipantau secara langsung.
          </p>
        </div>

        {/* 3-Layer Digital Architecture */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.step}
                className="relative flex flex-col rounded-2xl border border-[#1C1510]/12 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1510] text-[#FAF7F2]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold tracking-wider text-[#9E6B3B] uppercase">
                    {layer.step}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#1C1510]">
                  {layer.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {layer.description}
                </p>
                {idx < ARCHITECTURE_LAYERS.length - 1 && (
                  <ArrowRight
                    className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-[#FAF7F2] p-0.5 text-[#1C1510]/50 md:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Portal Preview Card */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#1C1510]/20 bg-white shadow-md">
          {/* Top toolbar */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#1C1510]/10 bg-[#120D0A] px-5 py-4 text-[#FAF7F2] sm:flex-row sm:items-center sm:px-7">
            <div className="flex items-center gap-2.5">
              <MonitorCheck className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold tracking-wider text-[#25D366] uppercase">
                  Simulasi Tampilan Portal Klien
                </p>
                <p className="text-xs text-[#F1EAE0]/75">
                  Pilih layanan di bawah untuk melihat 5 tahap pelaporan yang
                  diterima pemilik lahan &amp; mitra.
                </p>
              </div>
            </div>

            {/* 1A / 1B interactive toggle */}
            <div
              role="tablist"
              aria-label="Pilih simulasi layanan"
              className="inline-flex self-start rounded-full border border-[#FAF7F2]/20 bg-[#1C1510] p-1 sm:self-auto"
            >
              {(["1A", "1B"] as ServiceTab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    tab === t
                      ? "bg-[#25D366] text-[#120D0A]"
                      : "text-[#F1EAE0] hover:text-[#FAF7F2]"
                  }`}
                >
                  Layanan {t}
                </button>
              ))}
            </div>
          </div>

          {/* Preview Body */}
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
            {/* Left: Progress + 5-step checklist */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-[#1C1510] p-5 text-[#FAF7F2]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#25D366] px-2.5 py-0.5 text-[11px] font-bold text-[#120D0A]">
                    Layanan {tab}
                  </span>
                  <span className="text-xs text-[#DFBC94]">
                    {current.location}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold">
                  {current.name}
                </h3>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-[#F1EAE0]/85">
                    <span>{current.plot}</span>
                    <span className="font-semibold text-[#FAF7F2]">
                      {current.progressLabel}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#FAF7F2]/15">
                    <div
                      className="h-full rounded-full bg-[#25D366] transition-all duration-300"
                      style={{ width: `${current.progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <ol className="mt-5 space-y-2.5">
                {current.steps.map((s) => {
                  const done = s.status === "done";
                  const active = s.status === "in_progress";
                  return (
                    <li
                      key={s.pos}
                      className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${
                        done
                          ? "border-[#1C1510]/20 bg-[#F6F1E9]"
                          : active
                            ? "border-[#9E6B3B]/30 bg-[#F1EAE0]/60"
                            : "border-[#1C1510]/10 bg-[#FAF7F2]/50"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          done
                            ? "bg-[#1C1510] text-[#FAF7F2]"
                            : active
                              ? "border border-[#9E6B3B] text-[#9E6B3B]"
                              : "text-[#1C1510]/35"
                        }`}
                      >
                        {done ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : active ? (
                          <CircleDot className="h-3.5 w-3.5" />
                        ) : (
                          <Circle className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#1C1510]">
                            {s.pos}. {s.title}
                          </span>
                          <span
                            className={`text-[11px] font-semibold ${
                              done
                                ? "text-[#16A34A]"
                                : active
                                  ? "text-[#9E6B3B]"
                                  : "text-[#4B5563]"
                            }`}
                          >
                            {done
                              ? "Selesai"
                              : active
                                ? "Sedang berjalan"
                                : "Terjadwal"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#4B5563]">{s.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right: Sample Dated Photo Report + Transparent Invoice */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#9E6B3B]/15 bg-[#FAF7F2]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={current.photo}
                    alt={current.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-[#9E6B3B] uppercase">
                    Contoh Laporan Foto Lapangan
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#1F2937]">
                    {current.note}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#1C1510]/15 bg-[#F1EAE0]/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#9E6B3B] uppercase">
                      Status Tagihan Transparan
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#1C1510]">
                      {current.invoiceNumber}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      current.invoiceStatus === "Lunas"
                        ? "bg-[#1C1510] text-[#FAF7F2]"
                        : "bg-[#9E6B3B]/15 text-[#9E6B3B]"
                    }`}
                  >
                    {current.invoiceStatus}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#4B5563]">
                  Setiap termin tercatat rapi beserta jatuh tempo dan status
                  pembayaran—selalu terhubung dengan tahap kerja yang selesai.
                </p>
              </div>

              <Link
                href="/portal/login"
                className="no-print inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1510] px-5 py-3 text-sm font-bold text-[#FAF7F2] transition-colors hover:bg-[#120D0A]"
              >
                <span>Buka Sistem Portal Klien</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
