"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  Upload,
} from "lucide-react";
import { AI_PROMPTS, ZERO_BUDGET_STACK } from "@/lib/marketing/seed";

interface ToolkitViewProps {
  onExport: () => void;
  onImport: (raw: string) => boolean;
  onResetAll: () => void;
  onNotify: (msg: string) => void;
}

export function ToolkitView({
  onExport,
  onImport,
  onResetAll,
  onNotify,
}: ToolkitViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const copyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onNotify("Prompt AI berhasil disalin.");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onNotify("Gagal menyalin ke clipboard.");
    }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = onImport(text);
    onNotify(
      ok ? "Data workspace berhasil dipulihkan." : "File JSON tidak valid."
    );
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-[#9E6B3B] uppercase">
          Infrastruktur Gratis &amp; Otomatisasi AI
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1C1510] sm:text-3xl">
          Stack Rp 0 &amp; Pustaka Prompt AI
        </h1>
      </div>

      {/* Zero-Budget Stack Table */}
      <section className="overflow-hidden rounded-2xl border border-[#1C1510]/15 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C1510]/10 bg-[#F1EAE0]/70 px-5 py-4 sm:px-6">
          <h2 className="font-serif text-xl font-semibold text-[#1C1510]">
            Alat &amp; Infrastruktur Departemen
          </h2>
          <span className="rounded-full bg-[#25D366] px-3 py-1 text-xs font-bold text-[#120D0A]">
            Total Biaya: Rp 0 / bulan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#1C1510]/10 text-xs font-semibold text-[#9E6B3B] uppercase">
              <tr>
                <th className="px-5 py-3">Kebutuhan</th>
                <th className="px-5 py-3">Alat Gratis / Aset Eksisting</th>
                <th className="px-5 py-3">Fungsi Utama</th>
                <th className="px-5 py-3 text-right">Biaya</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9E6B3B]/10">
              {ZERO_BUDGET_STACK.map((item) => (
                <tr key={item.category} className="hover:bg-[#FAF7F2]/60">
                  <td className="px-5 py-3.5 font-semibold text-[#1C1510]">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap hover:underline"
                      >
                        <span>{item.category}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </Link>
                    ) : (
                      item.category
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-medium text-[#1F2937]">
                    {item.tools}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#4B5563]">
                    {item.purpose}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-[#16A34A]">
                    {item.cost}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* AI Prompt Library */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#1C1510] sm:text-2xl">
            Pustaka Prompt AI Siap Pakai
          </h2>
          <p className="mt-1 text-xs text-[#4B5563]">
            Klik salin lalu tempel ke AI assistant pilihan Anda untuk membuat
            naskah, SEO, atau balasan WA dalam hitungan detik.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {AI_PROMPTS.map((tpl) => {
            const copied = copiedId === tpl.id;
            return (
              <article
                key={tpl.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1C1510]/12 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-[#F1EAE0] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E6B3B]">
                      {tpl.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyPrompt(tpl.id, tpl.prompt)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1510] px-3 py-1.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#120D0A]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#25D366]" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Salin
                        </>
                      )}
                    </button>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#1C1510]">
                    {tpl.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">{tpl.useCase}</p>
                  <p className="mt-3 rounded-xl border border-[#9E6B3B]/10 bg-[#FAF7F2] p-3 text-xs leading-relaxed text-[#1F2937]">
                    {tpl.prompt}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Workspace Backup & Reset */}
      <section className="rounded-2xl border border-[#9E6B3B]/15 bg-[#F1EAE0]/70 p-6">
        <h2 className="font-serif text-lg font-semibold text-[#1C1510]">
          Cadangkan &amp; Bagikan Data Workspace (JSON)
        </h2>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#4B5563]">
          Seluruh checklist, pipeline konten, dan log KPI tersimpan otomatis di
          browser perangkat ini (Rp 0 biaya server). Gunakan ekspor/impor JSON
          untuk memindahkan progres antar laptop tim.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-2 rounded-full bg-[#1C1510] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#120D0A]"
          >
            <Download className="h-4 w-4" />
            Ekspor Backup JSON
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full border border-[#1C1510]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#1C1510] hover:bg-[#1C1510]/5"
          >
            <Upload className="h-4 w-4" />
            Impor Backup JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleFile}
            className="sr-only"
          />

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Reset semua checklist, pipeline, dan metrik kembali ke rencana awal?"
                )
              ) {
                onResetAll();
                onNotify("Workspace dikembalikan ke template awal.");
              }
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#9A3412]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#9A3412] hover:bg-[#9A3412]/5"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Rencana Awal
          </button>
        </div>
      </section>
    </div>
  );
}
