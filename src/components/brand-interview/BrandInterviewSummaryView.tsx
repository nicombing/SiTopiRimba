"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  Copy,
  Database,
  Download,
  FileCode2,
  LayoutList,
  Link2,
  Loader2,
  PenLine,
  Printer,
  RefreshCw,
  User,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  INTERVIEW_QUESTIONS,
  INTERVIEW_SECTIONS,
  type RecordedInterviewResponse,
} from "@/lib/brand-interview/questions";
import {
  countAnsweredQuestions,
  countCustomAnswers,
  formatIndonesianDateTime,
} from "@/lib/brand-interview/format";

const LOCAL_RECORDS_KEY = "sitopirimba_brand_interview_records_v1";

function loadLocalRecords(): RecordedInterviewResponse[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_RECORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as RecordedInterviewResponse[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BrandInterviewSummaryView() {
  const [responses, setResponses] = useState<RecordedInterviewResponse[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [storageReady, setStorageReady] = useState(true);
  const [migrationHint, setMigrationHint] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"visual" | "markdown">("visual");
  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const loadFromServer = useCallback(async () => {
    const localRecords = loadLocalRecords();
    const res = await fetch("/api/brand-interview", { cache: "no-store" });
    const json = (await res.json()) as {
      ok: boolean;
      storageReady?: boolean;
      responses?: RecordedInterviewResponse[];
      migrationHint?: string;
      error?: string;
    };

    if (!res.ok || !json.ok) {
      throw new Error(json.error || "Gagal memuat ringkasan jawaban.");
    }

    const remote = json.responses ?? [];
    const seen = new Set(remote.map((r) => r.id));
    const merged = [
      ...remote,
      ...localRecords.filter((r) => !seen.has(r.id)),
    ].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return {
      storageReady: json.storageReady !== false,
      migrationHint: json.migrationHint ?? null,
      merged,
    };
  }, []);

  const fetchResponses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await loadFromServer();
      setStorageReady(result.storageReady);
      setMigrationHint(result.migrationHint);
      setResponses(result.merged);
      setSelectedId((prev) =>
        prev && result.merged.some((m) => m.id === prev)
          ? prev
          : (result.merged[0]?.id ?? null)
      );
    } catch (err) {
      const localRecords = loadLocalRecords();
      setError(
        err instanceof Error ? err.message : "Gagal memuat data ringkasan."
      );
      setResponses(localRecords);
      setSelectedId(localRecords[0]?.id ?? null);
    } finally {
      setLoading(false);
    }
  }, [loadFromServer]);

  useEffect(() => {
    let mounted = true;
    loadFromServer()
      .then((result) => {
        if (!mounted) return;
        setStorageReady(result.storageReady);
        setMigrationHint(result.migrationHint);
        setResponses(result.merged);
        setSelectedId((prev) =>
          prev && result.merged.some((m) => m.id === prev)
            ? prev
            : (result.merged[0]?.id ?? null)
        );
      })
      .catch((err) => {
        if (!mounted) return;
        const localRecords = loadLocalRecords();
        setError(
          err instanceof Error ? err.message : "Gagal memuat data ringkasan."
        );
        setResponses(localRecords);
        setSelectedId(localRecords[0]?.id ?? null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [loadFromServer]);

  const active = useMemo(
    () => responses.find((r) => r.id === selectedId) ?? responses[0] ?? null,
    [responses, selectedId]
  );

  const handleCopyMarkdown = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.markdown_summary);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 2200);
    } catch {
      // Ignore
    }
  };

  const handleCopyShareLink = async () => {
    try {
      const url = `${window.location.origin}/brand-interview`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Ignore
    }
  };

  const handleDownloadMarkdown = () => {
    if (!active) return;
    const blob = new Blob([active.markdown_summary], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ringkasan-brand-sitopirimba-${active.created_at.slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1F2937]">
      {/* Header */}
      <header className="no-print sticky top-0 z-40 border-b border-[#1B3B2B]/12 bg-[#F8F6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="shrink-0" aria-label="Beranda SiTopiRimba">
              <BrandMark className="h-9 w-9" />
            </Link>
            <div className="leading-tight">
              <p className="font-serif text-base font-semibold text-[#1B3B2B] sm:text-lg">
                Ringkasan Jawaban Pemilik
              </p>
              <p className="text-[11px] font-medium tracking-wider text-[#4A3525] uppercase">
                Brand Guidelines — SiTopiRimba
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1B3B2B]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1B3B2B] transition-colors hover:border-[#1B3B2B] hover:bg-[#EFECE3]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                  <span>Link Disalin</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Salin Link Wawancara</span>
                </>
              )}
            </button>

            <Link
              href="/brand-interview"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1B3B2B] px-4 py-2 text-xs font-semibold text-[#F8F6F0] transition-colors hover:bg-[#11261C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Halaman Pertanyaan</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
        {/* Database Setup Notice (only if migration hasn't been run yet) */}
        {!storageReady && (
          <div className="no-print mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-bold">
                Tabel Database Belum Diaktifkan di Supabase
              </p>
              <p className="mt-1">
                Agar jawaban pemilik dari perangkat berbeda otomatis tersimpan
                dan terbaca di sini, jalankan file SQL{" "}
                <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-xs">
                  {migrationHint ??
                    "supabase/migrations/0003_brand_interviews.sql"}
                </code>{" "}
                di Supabase SQL Editor. Sementara ini, jawaban yang dikirim dari
                browser ini tetap tampil dari penyimpanan lokal.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="no-print mb-6 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center rounded-[24px] border border-[#1B3B2B]/12 bg-white py-20 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#1B3B2B]" />
            <p className="mt-3 text-sm font-medium text-[#4B5563]">
              Memuat ringkasan jawaban wawancara...
            </p>
          </div>
        ) : !active ? (
          <section className="rounded-[26px] border border-[#1B3B2B]/14 bg-white p-8 text-center shadow-xs sm:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFECE3] text-[#4A3525]">
              <Database className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-5 font-serif text-2xl font-semibold text-[#1B3B2B]">
              Belum Ada Jawaban yang Tercatat
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
              Bagikan link halaman wawancara ke pemilik SiTopiRimba. Begitu
              beliau selesai mengisi dan menekan{" "}
              <strong>Simpan &amp; Kirim Jawaban</strong>, ringkasan lengkapnya
              akan otomatis muncul di halaman ini.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-[#11261C] hover:bg-[#1EBE5B]"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Link Berhasil Disalin</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-4 w-4" />
                    <span>Salin Link untuk Dibagikan ke Pemilik</span>
                  </>
                )}
              </button>
              <Link
                href="/brand-interview"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#1B3B2B]/20 px-5 py-2.5 text-sm font-semibold text-[#1B3B2B] hover:bg-[#EFECE3]"
              >
                <span>Buka Formulir Wawancara</span>
              </Link>
            </div>
          </section>
        ) : (
          <div className="space-y-6">
            {/* Multi-submission Selector (if more than 1 response) */}
            {responses.length > 1 && (
              <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1B3B2B]/12 bg-white px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold tracking-wider text-[#4A3525] uppercase">
                    Riwayat Pengisian ({responses.length}):
                  </span>
                  {responses.map((item, idx) => {
                    const isCurrent = item.id === active.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isCurrent
                            ? "bg-[#1B3B2B] text-[#F8F6F0]"
                            : "bg-[#EFECE3] text-[#1B3B2B] hover:bg-[#1B3B2B]/15"
                        }`}
                      >
                        #{responses.length - idx} • {item.respondent_name} (
                        {item.created_at.slice(0, 10)})
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={fetchResponses}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#4B5563] hover:text-[#1B3B2B]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Muat Ulang</span>
                </button>
              </div>
            )}

            {/* Executive Summary Header Card */}
            <section className="forest-sheen rounded-[26px] border border-[#1B3B2B]/15 bg-[#11261C] p-6 text-[#F8F6F0] shadow-xl sm:p-8">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/18 px-3 py-1 text-[11px] font-bold tracking-wider text-[#25D366] uppercase">
                      <Database className="h-3 w-3" />
                      {active.source === "local"
                        ? "Tersimpan Lokal"
                        : "Terekam di Supabase"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#C8B69E]">
                      <Clock className="h-3.5 w-3.5" />
                      {formatIndonesianDateTime(active.created_at)}
                    </span>
                  </div>
                  <h1 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                    {active.respondent_name}
                  </h1>
                  {active.respondent_role && (
                    <p className="mt-0.5 text-sm text-[#EFECE3]/80">
                      {active.respondent_role}
                    </p>
                  )}
                </div>

                <div className="no-print flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#11261C] transition-all hover:bg-[#1EBE5B]"
                  >
                    {copiedMd ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Markdown Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Salin Markdown untuk Diskusi</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadMarkdown}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 bg-[#1B3B2B] px-4 py-2.5 text-xs font-semibold text-[#F8F6F0] hover:border-[#F8F6F0]/50"
                  >
                    <Download className="h-4 w-4" />
                    <span>Unduh .md</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 px-4 py-2.5 text-xs font-semibold text-[#EFECE3] hover:bg-[#1B3B2B]"
                  >
                    <Printer className="h-4 w-4" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>

              {/* 3 Stat Pills */}
              <div className="mt-6 grid gap-3 border-t border-[#F8F6F0]/14 pt-5 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#F8F6F0]/14 bg-[#1B3B2B]/65 p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase">
                    Kelengkapan Jawaban
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold">
                    {countAnsweredQuestions(active.answers)} /{" "}
                    {INTERVIEW_QUESTIONS.length}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F8F6F0]/14 bg-[#1B3B2B]/65 p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase">
                    Jawaban Manual (Opsi D)
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#25D366]">
                    {countCustomAnswers(active.answers)} Pertanyaan
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F8F6F0]/14 bg-[#1B3B2B]/65 p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-[#C8B69E] uppercase">
                    Pengisi
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
                    <User className="h-4 w-4 text-[#25D366]" />
                    <span className="truncate">{active.respondent_name}</span>
                  </p>
                </div>
              </div>
            </section>

            {/* View Toggle */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Mode tampilan ringkasan"
                className="inline-flex rounded-full border border-[#1B3B2B]/15 bg-white p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "visual"}
                  onClick={() => setViewMode("visual")}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    viewMode === "visual"
                      ? "bg-[#1B3B2B] text-[#F8F6F0]"
                      : "text-[#4B5563] hover:text-[#1B3B2B]"
                  }`}
                >
                  <LayoutList className="h-3.5 w-3.5" />
                  <span>Tampilan Visual</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "markdown"}
                  onClick={() => setViewMode("markdown")}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    viewMode === "markdown"
                      ? "bg-[#1B3B2B] text-[#F8F6F0]"
                      : "text-[#4B5563] hover:text-[#1B3B2B]"
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5" />
                  <span>Format Markdown</span>
                </button>
              </div>

              <button
                type="button"
                onClick={fetchResponses}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#1B3B2B]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#1B3B2B]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Refresh Data</span>
              </button>
            </div>

            {viewMode === "markdown" ? (
              <section className="rounded-[24px] border border-[#1B3B2B]/14 bg-white p-5 shadow-xs sm:p-7">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-wider text-[#4A3525] uppercase">
                    Ringkasan Markdown Siap Diskusi
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1B3B2B] px-3.5 py-1.5 text-xs font-semibold text-[#F8F6F0] hover:bg-[#11261C]"
                  >
                    {copiedMd ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#25D366]" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Semua</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="max-h-[70vh] overflow-auto rounded-2xl bg-[#11261C] p-5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#EFECE3]">
                  {active.markdown_summary}
                </pre>
              </section>
            ) : (
              <div className="space-y-6">
                {/* Summary Correction */}
                {active.summary_correction && (
                  <section className="rounded-[24px] border border-[#4A3525]/25 bg-[#EFECE3] p-5 sm:p-6">
                    <p className="text-xs font-bold tracking-wider text-[#4A3525] uppercase">
                      Koreksi Pemahaman Awal dari Pemilik
                    </p>
                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-[#1F2937]">
                      {active.summary_correction}
                    </p>
                  </section>
                )}

                {/* Visual Breakdown by Section */}
                {INTERVIEW_SECTIONS.map((section) => {
                  const qs = INTERVIEW_QUESTIONS.filter(
                    (q) => q.sectionId === section.id
                  );

                  return (
                    <section
                      key={section.id}
                      className="rounded-[24px] border border-[#1B3B2B]/14 bg-white p-5 shadow-xs sm:p-7"
                    >
                      <div className="border-b border-[#1B3B2B]/10 pb-3.5">
                        <p className="text-xs font-bold tracking-[0.16em] text-[#4A3525] uppercase">
                          {section.number}
                        </p>
                        <h2 className="mt-0.5 font-serif text-xl font-semibold text-[#1B3B2B]">
                          {section.title}
                        </h2>
                      </div>

                      <div className="mt-4 divide-y divide-[#1B3B2B]/10">
                        {qs.map((q) => {
                          const ans = active.answers[q.id];
                          const isMulti = q.kind === "multi";
                          const pickedKeys = isMulti
                            ? (ans?.selectedOptions ?? [])
                            : ans?.selectedOption
                              ? [ans.selectedOption]
                              : [];
                          const hasManual =
                            pickedKeys.includes("D") &&
                            Boolean(ans?.manualText?.trim());

                          return (
                            <div key={q.id} className="py-4 first:pt-1 last:pb-0">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <h3 className="text-sm font-bold text-[#1B3B2B] sm:text-base">
                                  {q.number}. {q.title}
                                </h3>
                                {hasManual && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#4A3525] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#F8F6F0] uppercase">
                                    <PenLine className="h-3 w-3" />
                                    Jawaban Manual (Opsi D)
                                  </span>
                                )}
                              </div>

                              {pickedKeys.length === 0 ? (
                                <p className="mt-1.5 text-xs text-[#4B5563] italic">
                                  Belum dijawab
                                </p>
                              ) : (
                                <div className="mt-2 space-y-2">
                                  {pickedKeys.map((key) => {
                                    if (key === "D") {
                                      return (
                                        <div
                                          key="D"
                                          className="rounded-2xl border border-[#4A3525]/25 bg-[#4A3525]/6 px-4 py-3"
                                        >
                                          <p className="text-xs font-bold text-[#4A3525]">
                                            Opsi D — Jawaban Manual Pemilik:
                                          </p>
                                          <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-[#1F2937]">
                                            {ans?.manualText?.trim() ||
                                              "(Tidak ada teks)"}
                                          </p>
                                        </div>
                                      );
                                    }

                                    const opt = q.options.find(
                                      (o) => o.key === key
                                    );
                                    return (
                                      <div
                                        key={key}
                                        className="rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] px-4 py-3"
                                      >
                                        <p className="text-sm font-semibold text-[#1B3B2B]">
                                          Opsi {key}
                                          {opt ? ` — ${opt.title}` : ""}
                                        </p>
                                        {opt && (
                                          <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                                            {opt.description}
                                          </p>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {/* Extra Structured Fields */}
                              {q.extraFields && ans?.extraFields && (
                                <dl className="mt-2.5 grid gap-2 sm:grid-cols-2">
                                  {q.extraFields.map((field) => {
                                    const val =
                                      ans.extraFields?.[field.key]?.trim();
                                    if (!val) return null;
                                    return (
                                      <div
                                        key={field.key}
                                        className="rounded-xl border border-[#1B3B2B]/10 bg-[#EFECE3]/65 px-3.5 py-2"
                                      >
                                        <dt className="text-[11px] font-bold text-[#4A3525]">
                                          {field.label}
                                        </dt>
                                        <dd className="mt-0.5 text-xs font-medium text-[#1F2937] sm:text-sm">
                                          {val}
                                        </dd>
                                      </div>
                                    );
                                  })}
                                </dl>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}

                {/* Additional Notes */}
                {active.additional_notes && (
                  <section className="rounded-[24px] border border-[#1B3B2B]/15 bg-[#1B3B2B] p-6 text-[#F8F6F0]">
                    <p className="text-xs font-bold tracking-wider text-[#C8B69E] uppercase">
                      Catatan Tambahan dari Pemilik
                    </p>
                    <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-[#EFECE3]">
                      {active.additional_notes}
                    </p>
                  </section>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
