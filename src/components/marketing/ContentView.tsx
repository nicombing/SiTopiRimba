"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  LayoutGrid,
  List,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { PILLAR_META } from "@/lib/marketing/seed";
import type {
  ContentItem,
  ContentPillar,
  ContentStage,
  PlatformName,
} from "@/lib/marketing/types";

interface ContentViewProps {
  contents: ContentItem[];
  onStageChange: (id: string, stage: ContentStage) => void;
  onAddContent: (item: Omit<ContentItem, "id">) => void;
  onDeleteContent: (id: string) => void;
}

const STAGES: ContentStage[] = ["Ide", "Naskah AI", "Produksi", "Tayang"];
const ALL_PLATFORMS: PlatformName[] = [
  "Instagram",
  "TikTok",
  "Shorts",
  "GBP",
  "LinkedIn",
  "SEO",
];
const ALL_PILLARS = Object.keys(PILLAR_META) as ContentPillar[];

export function ContentView({
  contents,
  onStageChange,
  onAddContent,
  onDeleteContent,
}: ContentViewProps) {
  const [layout, setLayout] = useState<"board" | "table">("board");
  const [pillarFilter, setPillarFilter] = useState<"all" | ContentPillar>(
    "all"
  );
  const [showAdd, setShowAdd] = useState(false);

  const [title, setTitle] = useState("");
  const [pillar, setPillar] = useState<ContentPillar>("Transformasi Kebun");
  const [format, setFormat] = useState("Reel / Video 30 dtk");
  const [scheduledDay, setScheduledDay] = useState("Selasa");
  const [hook, setHook] = useState("");
  const [platforms, setPlatforms] = useState<PlatformName[]>([
    "Instagram",
    "TikTok",
  ]);

  const togglePlatform = (p: PlatformName) => {
    setPlatforms((cur) =>
      cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddContent({
      title: title.trim(),
      pillar,
      format: format.trim() || "Post",
      platforms: platforms.length > 0 ? platforms : ["Instagram"],
      stage: "Ide",
      scheduledDay,
      hook: hook.trim() || "Cerita lapangan SiTopiRimba.",
    });
    setTitle("");
    setHook("");
    setShowAdd(false);
  };

  const filtered = contents.filter(
    (c) => pillarFilter === "all" || c.pillar === pillarFilter
  );

  const nextStage = (current: ContentStage): ContentStage | null => {
    const idx = STAGES.indexOf(current);
    return idx >= 0 && idx < STAGES.length - 1 ? STAGES[idx + 1] : null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#4A3525] uppercase">
            Produksi Berbasis Dokumentasi Asli
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
            Pipeline Konten
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[#1B3B2B]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setLayout("board")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                layout === "board"
                  ? "bg-[#1B3B2B] text-[#F8F6F0]"
                  : "text-[#4B5563]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Board
            </button>
            <button
              type="button"
              onClick={() => setLayout("table")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                layout === "table"
                  ? "bg-[#1B3B2B] text-[#F8F6F0]"
                  : "text-[#4B5563]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Tabel
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowAdd((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-semibold text-[#F8F6F0] hover:bg-[#11261C]"
          >
            {showAdd ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{showAdd ? "Tutup" : "Konten Baru"}</span>
          </button>
        </div>
      </div>

      {/* Add Content Form */}
      {showAdd && (
        <form
          onSubmit={submit}
          className="grid gap-4 rounded-2xl border border-[#1B3B2B]/20 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Judul konten
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Mis. Reels: Pemangkasan tajuk tua di Lembang"
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Pilar
            </label>
            <select
              value={pillar}
              onChange={(e) => setPillar(e.target.value as ContentPillar)}
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            >
              {ALL_PILLARS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Hari Tayang
            </label>
            <select
              value={scheduledDay}
              onChange={(e) => setScheduledDay(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            >
              {["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"].map(
                (d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                )
              )}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Hook / Sudut Cerita
            </label>
            <input
              type="text"
              value={hook}
              onChange={(e) => setHook(e.target.value)}
              placeholder="Kalimat pembuka 3 detik pertama"
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Format
            </label>
            <input
              type="text"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <span className="text-xs font-semibold text-[#1B3B2B]">Kanal</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {ALL_PLATFORMS.map((pl) => (
                <button
                  key={pl}
                  type="button"
                  onClick={() => togglePlatform(pl)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    platforms.includes(pl)
                      ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0]"
                      : "border-[#1B3B2B]/20 text-[#4B5563]"
                  }`}
                >
                  {pl}
                </button>
              ))}
            </div>
          </div>
          <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
            <button
              type="submit"
              className="rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-[#11261C] hover:bg-[#1EBE5B]"
            >
              Simpan ke Ide
            </button>
          </div>
        </form>
      )}

      {/* Pillar Filter Strip */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPillarFilter("all")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            pillarFilter === "all"
              ? "bg-[#1B3B2B] text-[#F8F6F0]"
              : "border border-[#1B3B2B]/15 bg-white text-[#4B5563]"
          }`}
        >
          Semua Pilar ({contents.length})
        </button>
        {ALL_PILLARS.map((p) => {
          const count = contents.filter((c) => c.pillar === p).length;
          return (
            <button
              key={p}
              type="button"
              onClick={() => setPillarFilter(p)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                pillarFilter === p
                  ? "bg-[#1B3B2B] text-[#F8F6F0]"
                  : "border border-[#1B3B2B]/15 bg-white text-[#4B5563]"
              }`}
            >
              {p} ({count})
            </button>
          );
        })}
      </div>

      {/* Kanban Board vs Table */}
      {layout === "board" ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STAGES.map((stage) => {
            const items = filtered.filter((c) => c.stage === stage);
            return (
              <section
                key={stage}
                aria-label={`Tahap ${stage}`}
                className="flex flex-col rounded-2xl border border-[#1B3B2B]/12 bg-[#EFECE3]/65 p-3.5"
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold tracking-wider text-[#1B3B2B] uppercase">
                    {stage}
                  </h2>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#4A3525] tabular-nums">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {items.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-[#1B3B2B]/20 p-4 text-center text-xs text-[#4B5563]">
                      Kosong
                    </p>
                  ) : (
                    items.map((item) => {
                      const next = nextStage(item.stage);
                      return (
                        <article
                          key={item.id}
                          className="rounded-xl border border-[#4A3525]/12 bg-white p-4 shadow-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                              style={{
                                backgroundColor: PILLAR_META[item.pillar].bg,
                              }}
                            >
                              {item.pillar}
                            </span>
                            <button
                              type="button"
                              onClick={() => onDeleteContent(item.id)}
                              aria-label={`Hapus ${item.title}`}
                              className="rounded p-1 text-[#4B5563]/60 hover:bg-[#9A3412]/10 hover:text-[#9A3412]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <h3 className="mt-2.5 text-sm leading-snug font-semibold text-[#1F2937]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                            &ldquo;{item.hook}&rdquo;
                          </p>

                          <div className="mt-3 flex flex-wrap gap-1">
                            {item.platforms.map((pl) => (
                              <span
                                key={pl}
                                className="rounded bg-[#F8F6F0] px-1.5 py-0.5 text-[10px] font-medium text-[#4A3525]"
                              >
                                {pl}
                              </span>
                            ))}
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-[#4A3525]/10 pt-2.5 text-[11px]">
                            <span className="font-medium text-[#4B5563]">
                              {item.scheduledDay}
                            </span>
                            {next ? (
                              <button
                                type="button"
                                onClick={() => onStageChange(item.id, next)}
                                className="inline-flex items-center gap-1 font-semibold text-[#1B3B2B] hover:underline"
                              >
                                <span>{next}</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            ) : (
                              <span className="font-semibold text-[#16A34A]">
                                Terbit
                              </span>
                            )}
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#1B3B2B]/15 bg-white">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-[#1B3B2B]/10 bg-[#EFECE3]/70 text-xs font-semibold text-[#1B3B2B] uppercase">
              <tr>
                <th className="px-4 py-3">Konten</th>
                <th className="px-4 py-3">Pilar</th>
                <th className="px-4 py-3">Hari</th>
                <th className="px-4 py-3">Kanal</th>
                <th className="px-4 py-3">Tahap</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4A3525]/10">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8F6F0]/60">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#1F2937]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#4B5563]">
                      {item.format}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white"
                      style={{ backgroundColor: PILLAR_META[item.pillar].bg }}
                    >
                      {item.pillar}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#4B5563]">
                    {item.scheduledDay}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#4A3525]">
                    {item.platforms.join(", ")}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Ubah tahap untuk ${item.title}`}
                      value={item.stage}
                      onChange={(e) =>
                        onStageChange(item.id, e.target.value as ContentStage)
                      }
                      className="min-w-[104px] whitespace-nowrap rounded-lg border border-[#1B3B2B]/20 bg-[#F8F6F0] px-2.5 py-1.5 text-xs font-semibold text-[#1B3B2B]"
                    >
                      {STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteContent(item.id)}
                      aria-label={`Hapus ${item.title}`}
                      className="rounded p-1.5 text-[#4B5563] hover:bg-[#9A3412]/10 hover:text-[#9A3412]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
