"use client";

import React from "react";
import {
  CheckCircle2,
  Circle,
  MapPin,
  RotateCcw,
  Users,
} from "lucide-react";
import { TARGET_AREAS } from "@/lib/marketing/seed";
import type { ChannelSpec, RhythmDay } from "@/lib/marketing/types";

interface ChannelsRhythmViewProps {
  rhythm: RhythmDay[];
  channels: ChannelSpec[];
  onToggleRhythm: (id: string) => void;
  onResetRhythm: () => void;
  onToggleChannel: (id: string) => void;
}

export function ChannelsRhythmView({
  rhythm,
  channels,
  onToggleRhythm,
  onResetRhythm,
  onToggleChannel,
}: ChannelsRhythmViewProps) {
  const rhythmDone = rhythm.filter((r) => r.done).length;
  const channelsDone = channels.filter((c) => c.setupDone).length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-[#4A3525] uppercase">
          Sistem Operasi Mingguan
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
          Kanal Organik &amp; Ritme Mingguan
        </h1>
      </div>

      {/* Weekly Operating Rhythm */}
      <section className="overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B3B2B]/10 bg-[#EFECE3]/70 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1B3B2B]">
              Rutinitas Senin – Sabtu ({rhythmDone}/{rhythm.length})
            </h2>
            <p className="mt-0.5 text-xs text-[#4B5563]">
              Satu kunjungan lapangan menjadi bahan untuk seluruh minggu tanpa
              biaya iklan.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetRhythm}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1B3B2B]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1B3B2B] hover:bg-[#1B3B2B]/5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Pekan Baru
          </button>
        </div>

        <ul className="divide-y divide-[#4A3525]/10">
          {rhythm.map((day) => (
            <li
              key={day.id}
              className={`flex items-start gap-3.5 p-4 transition-colors sm:px-6 ${
                day.done ? "bg-[#F8F6F0]/70" : "hover:bg-[#F8F6F0]/40"
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleRhythm(day.id)}
                aria-label={`Tandai ${day.day} ${day.done ? "belum" : "selesai"}`}
                className="-m-1.5 shrink-0 p-2 text-[#1B3B2B]/50 hover:text-[#1B3B2B]"
              >
                {day.done ? (
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                ) : (
                  <Circle className="h-5 w-5" />
                )}
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#1B3B2B] px-2 py-0.5 text-[11px] font-bold text-[#F8F6F0]">
                    {day.day}
                  </span>
                  <h3
                    className={`text-sm font-semibold ${
                      day.done
                        ? "text-[#4B5563] line-through"
                        : "text-[#1F2937]"
                    }`}
                  >
                    {day.focus}
                  </h3>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                  {day.activity}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-[#4A3525]">
                  Alat (Rp 0): {day.tools}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Free Channel Matrix */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1B3B2B] sm:text-2xl">
              Matriks 7 Kanal Organik (Rp 0)
            </h2>
            <p className="mt-1 text-xs text-[#4B5563]">
              Centang setiap kanal yang sudah aktif dan diverifikasi.
            </p>
          </div>
          <span className="rounded-full bg-[#1B3B2B]/10 px-3 py-1 text-xs font-semibold text-[#1B3B2B]">
            {channelsDone}/{channels.length} aktif
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {channels.map((ch) => (
            <article
              key={ch.id}
              className={`rounded-2xl border p-5 transition-colors ${
                ch.setupDone
                  ? "border-[#25D366]/50 bg-[#F4FBF6]"
                  : "border-[#1B3B2B]/12 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1B3B2B]">
                    {ch.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4B5563]">{ch.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleChannel(ch.id)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    ch.setupDone
                      ? "bg-[#25D366] text-[#0B2418]"
                      : "border border-[#1B3B2B]/20 text-[#4B5563] hover:bg-[#EFECE3]"
                  }`}
                >
                  {ch.setupDone ? "Aktif" : "Tandai Aktif"}
                </button>
              </div>
              <dl className="mt-4 grid gap-2 border-t border-[#4A3525]/10 pt-3 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-[#4B5563]">Frekuensi</dt>
                  <dd className="font-medium text-[#1F2937]">{ch.cadence}</dd>
                </div>
                <div>
                  <dt className="text-[#4B5563]">Target Aksi</dt>
                  <dd className="font-medium text-[#1F2937]">
                    {ch.targetAction}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[#4B5563]">Peran AI</dt>
                  <dd className="font-medium text-[#4A3525]">{ch.aiRole}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* ICP & Regional Target Areas */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#1B3B2B]/15 bg-[#1B3B2B] p-6 text-[#F8F6F0] lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#25D366] uppercase">
            <Users className="h-4 w-4" />
            <span>Target Audiens (ICP)</span>
          </div>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <h3 className="font-serif text-lg font-semibold">
                Utama: Pemilik Lahan Urban Sibuk
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#EFECE3]/85">
                Usia 30–55 tahun di Jakarta/Jabodetabek &amp; Bandung. Punya
                lahan kopi 0,5–2 Ha di pegunungan yang terbengkalai, butuh
                transparansi lewat Portal Klien.
              </p>
            </div>
            <div className="border-t border-[#F8F6F0]/15 pt-4">
              <h3 className="font-serif text-lg font-semibold">
                Sekunder: Pemilik Luar Jawa Barat
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#EFECE3]/85">
                Menjadi pembeli potensial <strong>Kelas &amp; Modul SOP Jarak Jauh</strong>{" "}
                (Tier 2) agar trafik nasional organik tetap terkonversi.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#1B3B2B]/15 bg-white p-6 lg:col-span-7">
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#1B3B2B]">
            <MapPin className="h-5 w-5 text-[#4A3525]" />
            <span>Target Halaman SEO Kecamatan (Tahap Berikutnya)</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {TARGET_AREAS.map((area) => (
              <div
                key={area.name}
                className="rounded-xl border border-[#4A3525]/12 bg-[#F8F6F0]/70 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-base font-semibold text-[#1B3B2B]">
                    {area.name}
                  </span>
                  <span className="text-[11px] font-medium text-[#4A3525]">
                    {area.elevation}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  {area.focus}
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#1B3B2B]/80">
                  {area.seoSlug}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
