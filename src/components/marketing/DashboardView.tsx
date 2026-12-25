"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PHASES, PILLAR_META, TARGET_AREAS } from "@/lib/marketing/seed";
import type {
  ContentPillar,
  MarketingState,
  MarketingView,
} from "@/lib/marketing/types";

interface DashboardViewProps {
  state: MarketingState;
  onNavigate: (view: MarketingView) => void;
  onToggleTask: (id: string) => void;
  onLoadSample: () => void;
}

export function DashboardView({
  state,
  onNavigate,
  onToggleTask,
  onLoadSample,
}: DashboardViewProps) {
  const totalTasks = state.tasks.length;
  const doneTasks = state.tasks.filter((t) => t.done).length;
  const overallPct =
    totalTasks === 0 ? 0 : Math.round((doneTasks / totalTasks) * 100);

  const totals = state.metrics.reduce(
    (acc, m) => ({
      visitors: acc.visitors + m.visitors,
      waClicks: acc.waClicks + m.waClicks,
      qualifiedPhotos: acc.qualifiedPhotos + m.qualifiedPhotos,
      surveys: acc.surveys + m.surveys,
      contracts: acc.contracts + m.contracts,
    }),
    { visitors: 0, waClicks: 0, qualifiedPhotos: 0, surveys: 0, contracts: 0 }
  );

  const hasMetricData = totals.visitors > 0 || totals.waClicks > 0;
  const publishedCount = state.contents.filter((c) => c.stage === "Tayang").length;
  const activeChannels = state.channels.filter((c) => c.setupDone).length;
  const rhythmDone = state.rhythm.filter((r) => r.done).length;

  const nextTasks = state.tasks.filter((t) => !t.done).slice(0, 4);

  const funnelSteps = [
    { label: "Pengunjung Organik", value: totals.visitors, color: "#1C1510" },
    { label: "Klik WA Builder", value: totals.waClicks, color: "#9E6B3B" },
    { label: "Lead 3 Foto (Qualified)", value: totals.qualifiedPhotos, color: "#9E6B3B" },
    { label: "Survei Lokasi", value: totals.surveys, color: "#6B4F39" },
    { label: "Kontrak 1A / 1B", value: totals.contracts, color: "#25D366" },
  ];
  const maxFunnel = Math.max(totals.visitors, 1);

  const maxWeeklyVisitors = Math.max(
    ...state.metrics.map((m) => m.visitors),
    1
  );
  const maxWeeklyQualified = Math.max(
    ...state.metrics.map((m) => m.qualifiedPhotos),
    1
  );

  const pillars = Object.keys(PILLAR_META) as ContentPillar[];

  return (
    <div className="space-y-6">
      {/* First-Read Hero Control Panel */}
      <section className="rounded-2xl bg-[#1C1510] p-6 text-[#FAF7F2] shadow-md sm:p-7">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#120D0A]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#25D366] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Operasi Rp 0 • Organik + AI</span>
            </div>
            <h1 className="mt-4 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              Pusat Komando Digital Marketing SiTopiRimba
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F1EAE0]/85">
              Rencana 90 hari, pipeline konten lapangan, dan funnel konversi
              untuk pemilik lahan kopi di Lembang, Cisarua, Cipanas, dan
              Sukajaya — tanpa anggaran iklan berbayar.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate("phases")}
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#120D0A] transition-colors hover:bg-[#1EBE5B]"
              >
                <span>Lanjutkan Fase 90 Hari</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("metrics")}
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#FAF7F2]/10 px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/20"
              >
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <span>Catat Metrik Pekan Ini</span>
              </button>
            </div>
          </div>

          {/* Live 90-Day Phase Readiness */}
          <div className="rounded-xl border border-[#FAF7F2]/15 bg-[#120D0A]/70 p-5 lg:col-span-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-[#DFBC94] uppercase">
                  Kesiapan Program 90 Hari
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-[#FAF7F2]">
                  {overallPct}%
                </p>
              </div>
              <p className="text-xs text-[#F1EAE0]/80">
                {doneTasks} / {totalTasks} tugas selesai
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {PHASES.map((phase) => {
                const pTasks = state.tasks.filter((t) => t.phaseId === phase.id);
                const pDone = pTasks.filter((t) => t.done).length;
                const pPct =
                  pTasks.length === 0
                    ? 0
                    : Math.round((pDone / pTasks.length) * 100);
                return (
                  <div key={phase.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F1EAE0]">
                        {phase.code}: {phase.timeframe.split(" • ")[0]}
                      </span>
                      <span className="tabular-nums text-[#DFBC94]">
                        {pDone}/{pTasks.length}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#FAF7F2]/15">
                      <div
                        className="h-full rounded-full bg-[#25D366] transition-all duration-300"
                        style={{ width: `${pPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Operational Strip (Supporting Signals) */}
      <section
        aria-label="Ringkasan Operasional"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        <button
          type="button"
          onClick={() => onNavigate("toolkit")}
          className="rounded-xl border border-[#9E6B3B]/12 bg-white p-4 text-left transition-colors hover:border-[#1C1510]/30"
        >
          <p className="text-xs font-medium text-[#4B5563]">Anggaran Bulanan</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1510]">
            Rp 0
          </p>
          <p className="mt-0.5 text-xs text-[#16A34A]">
            100% organik, laptop &amp; AI
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("content")}
          className="rounded-xl border border-[#9E6B3B]/12 bg-white p-4 text-left transition-colors hover:border-[#1C1510]/30"
        >
          <p className="text-xs font-medium text-[#4B5563]">Konten Tayang</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1510]">
            {publishedCount}
            <span className="ml-1 font-sans text-sm font-normal text-[#4B5563]">
              / {state.contents.length} item
            </span>
          </p>
          <p className="mt-0.5 text-xs text-[#9E6B3B]">
            {state.contents.filter((c) => c.stage === "Produksi").length} siap
            produksi
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("channels")}
          className="rounded-xl border border-[#9E6B3B]/12 bg-white p-4 text-left transition-colors hover:border-[#1C1510]/30"
        >
          <p className="text-xs font-medium text-[#4B5563]">Kanal Organik Aktif</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1510]">
            {activeChannels}
            <span className="ml-1 font-sans text-sm font-normal text-[#4B5563]">
              / {state.channels.length} kanal
            </span>
          </p>
          <p className="mt-0.5 text-xs text-[#4B5563]">
            SEO, GBP, IG, TikTok, WA
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("channels")}
          className="rounded-xl border border-[#9E6B3B]/12 bg-white p-4 text-left transition-colors hover:border-[#1C1510]/30"
        >
          <p className="text-xs font-medium text-[#4B5563]">Ritme Pekan Ini</p>
          <p className="mt-1 font-serif text-2xl font-semibold text-[#1C1510]">
            {rhythmDone}
            <span className="ml-1 font-sans text-sm font-normal text-[#4B5563]">
              / {state.rhythm.length} hari
            </span>
          </p>
          <p className="mt-0.5 text-xs text-[#4B5563]">Senin – Sabtu aktif</p>
        </button>
      </section>

      {/* Main Analytics Grid: Funnel + Weekly Trend */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Organic Funnel */}
        <section className="rounded-2xl border border-[#1C1510]/12 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1C1510]">
                Funnel Konversi Organik
              </h2>
              <p className="mt-1 text-xs text-[#4B5563]">
                {state.isSampleMetrics
                  ? "Menampilkan data simulasi untuk pratinjau visual."
                  : hasMetricData
                    ? "Total akumulasi dari log metrik mingguan aktual."
                    : "Belum ada data aktual dicatat. Catat dari GA4 & WA atau muat simulasi."}
              </p>
            </div>
            {state.isSampleMetrics ? (
              <span className="rounded-full bg-[#9E6B3B]/10 px-3 py-1 text-[11px] font-semibold text-[#9E6B3B]">
                Mode Simulasi
              </span>
            ) : !hasMetricData ? (
              <button
                type="button"
                onClick={onLoadSample}
                className="rounded-full border border-[#1C1510]/20 px-3 py-1 text-xs font-semibold text-[#1C1510] transition-colors hover:bg-[#1C1510]/5"
              >
                Pratinjau Simulasi
              </button>
            ) : null}
          </div>

          <div className="mt-6 space-y-4">
            {funnelSteps.map((step, idx) => {
              const widthPct = hasMetricData
                ? Math.max(step.value > 0 ? 6 : 2, (step.value / maxFunnel) * 100)
                : 4;
              const prevValue = idx > 0 ? funnelSteps[idx - 1].value : null;
              const conv =
                prevValue && prevValue > 0
                  ? `${Math.round((step.value / prevValue) * 100)}%`
                  : null;
              return (
                <div key={step.label}>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-[#1F2937]">
                      {step.label}
                    </span>
                    <div className="flex items-center gap-2">
                      {conv && (
                        <span className="rounded bg-[#F1EAE0] px-1.5 py-0.5 text-[11px] font-semibold text-[#9E6B3B] tabular-nums">
                          {conv}
                        </span>
                      )}
                      <span className="font-serif text-base font-semibold text-[#1C1510] tabular-nums">
                        {step.value}
                      </span>
                    </div>
                  </div>
                  <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#F1EAE0]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${widthPct}%`, backgroundColor: step.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Weekly Trend Chart */}
        <section className="flex flex-col rounded-2xl border border-[#1C1510]/12 bg-white p-6 lg:col-span-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1C1510]">
                Tren Mingguan
              </h2>
              <p className="mt-1 text-xs text-[#4B5563]">
                Pengunjung organik vs. lead 3 foto per minggu
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("metrics")}
              className="text-xs font-semibold text-[#1C1510] hover:underline"
            >
              Kelola →
            </button>
          </div>

          <div className="mt-6 flex flex-1 items-end justify-around gap-3 border-b border-[#1C1510]/12 pb-3 min-h-[188px]">
            {state.metrics.slice(-6).map((m) => {
              const vHeight = Math.max(
                m.visitors > 0 ? 16 : 4,
                Math.round((m.visitors / maxWeeklyVisitors) * 124)
              );
              const qHeight = Math.max(
                m.qualifiedPhotos > 0 ? 16 : 4,
                Math.round((m.qualifiedPhotos / maxWeeklyQualified) * 124)
              );
              return (
                <div
                  key={m.id}
                  className="flex flex-1 flex-col items-center gap-2"
                >
                  <div className="flex items-end gap-1.5">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] font-medium text-[#1C1510] tabular-nums">
                        {m.visitors}
                      </span>
                      <div
                        title={`Pengunjung: ${m.visitors}`}
                        className="w-5 rounded-t-md bg-[#1C1510] transition-all duration-300 sm:w-6"
                        style={{ height: `${vHeight}px` }}
                      />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] font-medium text-[#16A34A] tabular-nums">
                        {m.qualifiedPhotos}
                      </span>
                      <div
                        title={`Lead 3 Foto: ${m.qualifiedPhotos}`}
                        className="w-5 rounded-t-md bg-[#25D366] transition-all duration-300 sm:w-6"
                        style={{ height: `${qHeight}px` }}
                      />
                    </div>
                  </div>
                  <span className="max-w-[74px] truncate text-[11px] font-medium text-[#4B5563]">
                    {m.weekLabel}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] text-[#4B5563]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#1C1510]" />
              Pengunjung
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#25D366]" />
              Lead 3 Foto (skala terpisah)
            </span>
          </div>
        </section>
      </div>

      {/* Bottom Row: Next Priority Tasks + Pillar Mix */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#1C1510]/12 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-semibold text-[#1C1510]">
              Tugas Prioritas Berikutnya
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("phases")}
              className="text-xs font-semibold text-[#1C1510] hover:underline"
            >
              Semua ({totalTasks}) →
            </button>
          </div>

          {nextTasks.length === 0 ? (
            <p className="mt-4 rounded-xl bg-[#F1EAE0] p-4 text-sm text-[#1C1510]">
              Semua tugas roadmap 90 hari sudah selesai. Tambahkan target
              kuartal berikutnya di tab Fase &amp; Roadmap.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#9E6B3B]/10">
              {nextTasks.map((t) => (
                <li key={t.id} className="flex items-start gap-3 py-3">
                  <button
                    type="button"
                    onClick={() => onToggleTask(t.id)}
                    aria-label={`Tandai selesai: ${t.title}`}
                    className="-m-1.5 shrink-0 p-2 text-[#1C1510]/50 transition-colors hover:text-[#1C1510]"
                  >
                    {t.done ? (
                      <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#1F2937]">
                      {t.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#4B5563]">
                      <span className="font-semibold text-[#9E6B3B]">
                        {t.weekLabel}
                      </span>
                      <span>•</span>
                      <span>{t.owner}</span>
                      <span>•</span>
                      <span className="rounded bg-[#F1EAE0] px-1.5 py-0.5 text-[#1C1510]">
                        {t.channel}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Pillar Balance & Regions */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <section className="rounded-2xl border border-[#1C1510]/12 bg-white p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1C1510]">
              Komposisi 4 Pilar Konten
            </h2>
            <p className="mt-1 text-xs text-[#4B5563]">
              Target ideal vs. isi pipeline saat ini
            </p>
            <div className="mt-4 space-y-3">
              {pillars.map((pillar) => {
                const count = state.contents.filter(
                  (c) => c.pillar === pillar
                ).length;
                const actualPct =
                  state.contents.length === 0
                    ? 0
                    : Math.round((count / state.contents.length) * 100);
                const meta = PILLAR_META[pillar];
                return (
                  <div key={pillar}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#1F2937]">{pillar}</span>
                      <span className="tabular-nums text-[#4B5563]">
                        {actualPct}%{" "}
                        <span className="text-[#4B5563]/65">
                          (target {meta.targetPct}%)
                        </span>
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#F1EAE0]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${actualPct}%`,
                          backgroundColor: meta.bg,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-[#9E6B3B]/15 bg-[#F1EAE0] p-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#9E6B3B] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#1C1510]" aria-hidden="true" />
              <span>Area Fokus SEO Lokal</span>
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {TARGET_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="rounded-xl bg-[#FAF7F2] px-3 py-2.5 text-xs"
                >
                  <p className="font-semibold text-[#1C1510]">{area.name}</p>
                  <p className="mt-0.5 text-[11px] text-[#4B5563]">
                    {area.elevation}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
