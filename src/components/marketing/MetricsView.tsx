"use client";

import React, { useState } from "react";
import { Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import { FUNNEL_BENCHMARKS } from "@/lib/marketing/seed";
import type { WeeklyMetric } from "@/lib/marketing/types";

interface MetricsViewProps {
  metrics: WeeklyMetric[];
  isSample: boolean;
  onAddMetric: (metric: Omit<WeeklyMetric, "id">) => void;
  onUpdateMetric: (id: string, patch: Partial<Omit<WeeklyMetric, "id">>) => void;
  onDeleteMetric: (id: string) => void;
  onLoadSample: () => void;
  onClearMetrics: () => void;
}

function pct(num: number, den: number): number | null {
  if (den <= 0) return null;
  return Math.round((num / den) * 1000) / 10;
}

export function MetricsView({
  metrics,
  isSample,
  onAddMetric,
  onUpdateMetric,
  onDeleteMetric,
  onLoadSample,
  onClearMetrics,
}: MetricsViewProps) {
  const [weekLabel, setWeekLabel] = useState(`Minggu ${metrics.length + 1}`);
  const [visitors, setVisitors] = useState(0);
  const [waClicks, setWaClicks] = useState(0);
  const [qualifiedPhotos, setQualifiedPhotos] = useState(0);
  const [surveys, setSurveys] = useState(0);
  const [contracts, setContracts] = useState(0);
  const [note, setNote] = useState("");

  const totals = metrics.reduce(
    (acc, m) => ({
      visitors: acc.visitors + m.visitors,
      waClicks: acc.waClicks + m.waClicks,
      qualifiedPhotos: acc.qualifiedPhotos + m.qualifiedPhotos,
      surveys: acc.surveys + m.surveys,
      contracts: acc.contracts + m.contracts,
    }),
    { visitors: 0, waClicks: 0, qualifiedPhotos: 0, surveys: 0, contracts: 0 }
  );

  const rates = {
    waRate: pct(totals.waClicks, totals.visitors),
    photoRate: pct(totals.qualifiedPhotos, totals.waClicks),
    surveyRate: pct(totals.surveys, totals.qualifiedPhotos),
    closeRate: pct(totals.contracts, totals.surveys),
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMetric({
      weekLabel: weekLabel.trim() || `Minggu ${metrics.length + 1}`,
      visitors: Math.max(0, Number(visitors) || 0),
      waClicks: Math.max(0, Number(waClicks) || 0),
      qualifiedPhotos: Math.max(0, Number(qualifiedPhotos) || 0),
      surveys: Math.max(0, Number(surveys) || 0),
      contracts: Math.max(0, Number(contracts) || 0),
      note: note.trim(),
    });
    setWeekLabel(`Minggu ${metrics.length + 2}`);
    setVisitors(0);
    setWaClicks(0);
    setQualifiedPhotos(0);
    setSurveys(0);
    setContracts(0);
    setNote("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#9E6B3B] uppercase">
            Pengukuran Jujur — Tanpa Klaim Palsu
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1C1510] sm:text-3xl">
            KPI &amp; Logger Funnel Mingguan
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onLoadSample}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1510]/20 bg-white px-4 py-2 text-xs font-semibold text-[#1C1510] hover:bg-[#F1EAE0]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#16A34A]" />
            Muat Simulasi
          </button>
          <button
            type="button"
            onClick={onClearMetrics}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#9E6B3B]/20 bg-white px-4 py-2 text-xs font-semibold text-[#9E6B3B] hover:bg-[#F1EAE0]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset ke 0
          </button>
        </div>
      </div>

      {isSample && (
        <div className="rounded-xl border border-[#9E6B3B]/25 bg-[#F1EAE0] px-4 py-3 text-xs text-[#9E6B3B]">
          <strong>Mode Simulasi Aktif:</strong> Angka di bawah hanya contoh
          ilustrasi untuk menguji tampilan funnel &amp; grafik. Klik{" "}
          <strong>Reset ke 0</strong> atau catat data aktual dari GA4 dan WA
          Business untuk menggantinya.
        </div>
      )}

      {/* Benchmark Comparison Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FUNNEL_BENCHMARKS.map((b) => {
          const val = rates[b.key];
          const ok = val !== null && val >= b.minTarget;
          return (
            <article
              key={b.key}
              className="flex flex-col justify-between rounded-2xl border border-[#1C1510]/12 bg-white p-5"
            >
              <div>
                <p className="text-xs font-medium text-[#4B5563]">{b.label}</p>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#1C1510] tabular-nums">
                  {val === null ? "—" : `${val}%`}
                </p>
              </div>
              <div>
                <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[#9E6B3B]">Target: {b.targetText}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-semibold whitespace-nowrap ${
                      val === null
                        ? "bg-[#F1EAE0] text-[#4B5563]"
                        : ok
                          ? "bg-[#25D366]/20 text-[#120D0A]"
                          : "bg-[#9A3412]/10 text-[#9A3412]"
                    }`}
                  >
                    {val === null ? "Kosong" : ok ? "On Track" : "Optimasi"}
                  </span>
                </div>
                <p className="mt-2 text-[10px] text-[#4B5563]/80">{b.formula}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add Weekly Row Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[#1C1510]/15 bg-white p-5 sm:p-6"
      >
        <h2 className="font-serif text-lg font-semibold text-[#1C1510]">
          Catat Laporan Mingguan Baru
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <div>
            <label className="text-[11px] font-semibold text-[#1C1510]">
              Label Minggu
            </label>
            <input
              type="text"
              value={weekLabel}
              onChange={(e) => setWeekLabel(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#1C1510]">
              Pengunjung
            </label>
            <input
              type="number"
              min={0}
              value={visitors}
              onChange={(e) => setVisitors(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#1C1510]">
              Klik WA
            </label>
            <input
              type="number"
              min={0}
              value={waClicks}
              onChange={(e) => setWaClicks(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#1C1510]">
              Lead 3 Foto
            </label>
            <input
              type="number"
              min={0}
              value={qualifiedPhotos}
              onChange={(e) => setQualifiedPhotos(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#1C1510]">
              Survei
            </label>
            <input
              type="number"
              min={0}
              value={surveys}
              onChange={(e) => setSurveys(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#1C1510]">
              Kontrak
            </label>
            <input
              type="number"
              min={0}
              value={contracts}
              onChange={(e) => setContracts(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm tabular-nums"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Catatan sumber trafik terbaik pekan ini (mis. Reels pruning Cisarua)"
            className="flex-1 rounded-xl border border-[#1C1510]/20 bg-[#FAF7F2]/60 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1C1510] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#120D0A]"
          >
            <Plus className="h-4 w-4" />
            Simpan Minggu
          </button>
        </div>
      </form>

      {/* Editable Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#1C1510]/15 bg-white">
        <table className="w-full min-w-[740px] text-left text-sm">
          <thead className="border-b border-[#1C1510]/10 bg-[#F1EAE0]/70 text-xs font-semibold text-[#1C1510] uppercase">
            <tr>
              <th className="px-4 py-3">Minggu</th>
              <th className="px-3 py-3 text-right">Pengunjung</th>
              <th className="px-3 py-3 text-right">Klik WA</th>
              <th className="px-3 py-3 text-right">3 Foto</th>
              <th className="px-3 py-3 text-right">Survei</th>
              <th className="px-3 py-3 text-right">Kontrak</th>
              <th className="px-4 py-3">Catatan</th>
              <th className="px-3 py-3 text-right">Hapus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#9E6B3B]/10">
            {metrics.map((m) => (
              <tr key={m.id} className="hover:bg-[#FAF7F2]/50">
                <td className="px-4 py-2.5 font-semibold whitespace-nowrap text-[#1C1510]">
                  {m.weekLabel}
                </td>
                {(
                  [
                    "visitors",
                    "waClicks",
                    "qualifiedPhotos",
                    "surveys",
                    "contracts",
                  ] as const
                ).map((field) => (
                  <td key={field} className="px-2 py-2 text-right">
                    <input
                      type="number"
                      min={0}
                      aria-label={`${m.weekLabel} ${field}`}
                      value={m[field]}
                      onChange={(e) =>
                        onUpdateMetric(m.id, {
                          [field]: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-18 rounded-lg border border-transparent bg-transparent px-2 py-1 text-right text-sm tabular-nums hover:border-[#1C1510]/20 focus:border-[#1C1510] focus:bg-white focus:outline-none"
                    />
                  </td>
                ))}
                <td className="px-4 py-2.5 text-xs text-[#4B5563]">
                  {m.note || "—"}
                </td>
                <td className="px-3 py-2.5 text-right">
                  {metrics.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteMetric(m.id)}
                      aria-label={`Hapus ${m.weekLabel}`}
                      className="rounded p-1.5 text-[#4B5563] hover:bg-[#9A3412]/10 hover:text-[#9A3412]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
