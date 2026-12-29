"use client";

import React, { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  Lightbulb,
  Loader2,
  PenLine,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  INITIAL_UNDERSTANDING,
  INTERVIEW_QUESTIONS,
  INTERVIEW_SECTIONS,
  type AnswersMap,
  type InterviewQuestion,
  type OptionKey,
  type RecordedInterviewResponse,
} from "@/lib/brand-interview/questions";
import {
  countAnsweredQuestions,
  isQuestionAnswered,
} from "@/lib/brand-interview/format";

const DRAFT_STORAGE_KEY = "sitopirimba_brand_interview_draft_v1";
const LOCAL_RECORDS_KEY = "sitopirimba_brand_interview_records_v1";

interface DraftState {
  respondentName: string;
  respondentRole: string;
  summaryCorrection: string;
  answers: AnswersMap;
  additionalNotes: string;
}

const EMPTY_DRAFT: DraftState = {
  respondentName: "",
  respondentRole: "Pemilik / Founder SiTopiRimba",
  summaryCorrection: "",
  answers: {},
  additionalNotes: "",
};

let cachedDraftRaw: string | null = null;
let cachedDraftParsed: DraftState = EMPTY_DRAFT;
const draftListeners = new Set<() => void>();

function emitDraft() {
  for (const listener of draftListeners) listener();
}

function subscribeDraft(listener: () => void) {
  draftListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === DRAFT_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    draftListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getDraftSnapshot(): DraftState {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw === cachedDraftRaw) return cachedDraftParsed;
    cachedDraftRaw = raw;
    if (!raw) {
      cachedDraftParsed = EMPTY_DRAFT;
      return cachedDraftParsed;
    }
    const parsed = JSON.parse(raw) as Partial<DraftState>;
    cachedDraftParsed = {
      respondentName: parsed.respondentName ?? "",
      respondentRole: parsed.respondentRole ?? "Pemilik / Founder SiTopiRimba",
      summaryCorrection: parsed.summaryCorrection ?? "",
      answers: parsed.answers ?? {},
      additionalNotes: parsed.additionalNotes ?? "",
    };
    return cachedDraftParsed;
  } catch {
    return EMPTY_DRAFT;
  }
}

function getDraftServerSnapshot(): DraftState {
  return EMPTY_DRAFT;
}

function saveLocalRecord(record: RecordedInterviewResponse) {
  try {
    const raw = window.localStorage.getItem(LOCAL_RECORDS_KEY);
    const existing: RecordedInterviewResponse[] = raw ? JSON.parse(raw) : [];
    const deduped = [record, ...existing.filter((r) => r.id !== record.id)].slice(
      0,
      20
    );
    window.localStorage.setItem(LOCAL_RECORDS_KEY, JSON.stringify(deduped));
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function BrandInterviewForm() {
  const draft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    getDraftServerSnapshot
  );

  const setDraft = useCallback(
    (updater: DraftState | ((prev: DraftState) => DraftState)) => {
      const current = getDraftSnapshot();
      const next =
        typeof updater === "function" ? updater(current) : updater;
      try {
        const raw = JSON.stringify(next);
        cachedDraftRaw = raw;
        cachedDraftParsed = next;
        window.localStorage.setItem(DRAFT_STORAGE_KEY, raw);
      } catch {
        cachedDraftParsed = next;
      }
      emitDraft();
    },
    []
  );

  const [showSummaryTable, setShowSummaryTable] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<RecordedInterviewResponse | null>(null);
  const [savedToDatabase, setSavedToDatabase] = useState<boolean>(true);
  const [copiedMd, setCopiedMd] = useState(false);
  const manualRefs = useRef<Record<string, HTMLTextAreaElement | null>>({});

  const answeredCount = useMemo(
    () => countAnsweredQuestions(draft.answers),
    [draft.answers]
  );
  const totalQuestions = INTERVIEW_QUESTIONS.length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const selectSingleOption = (qId: string, key: OptionKey) => {
    setDraft((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [qId]: {
          ...prev.answers[qId],
          selectedOption: key,
        },
      },
    }));

    if (key === "D") {
      setTimeout(() => {
        manualRefs.current[qId]?.focus();
      }, 30);
    }
  };

  const toggleMultiOption = (qId: string, key: OptionKey) => {
    setDraft((prev) => {
      const current = prev.answers[qId]?.selectedOptions ?? [];
      const exists = current.includes(key);
      const next = exists
        ? current.filter((k) => k !== key)
        : [...current, key];
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [qId]: {
            ...prev.answers[qId],
            selectedOptions: next,
          },
        },
      };
    });

    if (key === "D") {
      setTimeout(() => {
        manualRefs.current[qId]?.focus();
      }, 30);
    }
  };

  const updateManualText = (q: InterviewQuestion, value: string) => {
    setDraft((prev) => {
      const existing = prev.answers[q.id] ?? {};
      if (q.kind === "multi") {
        const currentOpts = existing.selectedOptions ?? [];
        const hasD = currentOpts.includes("D");
        const nextOpts: OptionKey[] =
          value.trim().length > 0 && !hasD
            ? [...currentOpts, "D"]
            : currentOpts;
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [q.id]: {
              ...existing,
              selectedOptions: nextOpts,
              manualText: value,
            },
          },
        };
      }

      return {
        ...prev,
        answers: {
          ...prev.answers,
          [q.id]: {
            ...existing,
            selectedOption: value.trim().length > 0 ? "D" : existing.selectedOption ?? "D",
            manualText: value,
          },
        },
      };
    });
  };

  const updateExtraField = (qId: string, fieldKey: string, value: string) => {
    setDraft((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [qId]: {
          ...prev.answers[qId],
          extraFields: {
            ...(prev.answers[qId]?.extraFields ?? {}),
            [fieldKey]: value,
          },
        },
      },
    }));
  };

  const applyAllRecommendations = () => {
    setDraft((prev) => {
      const nextAnswers: AnswersMap = { ...prev.answers };
      for (const q of INTERVIEW_QUESTIONS) {
        const current = nextAnswers[q.id] ?? {};
        if (q.kind === "multi") {
          if (!current.selectedOptions || current.selectedOptions.length === 0) {
            nextAnswers[q.id] = {
              ...current,
              selectedOptions: [...q.recommendedKeys],
            };
          }
        } else if (!current.selectedOption) {
          nextAnswers[q.id] = {
            ...current,
            selectedOption: q.recommendedKeys[0],
          };
        }
      }
      return { ...prev, answers: nextAnswers };
    });
  };

  const handleResetDraft = () => {
    if (
      !window.confirm(
        "Kosongkan semua isian draft di perangkat ini? Jawaban yang sudah dikirim tidak terhapus."
      )
    ) {
      return;
    }
    setDraft(EMPTY_DRAFT);
    setSubmittedRecord(null);
    setSubmitError(null);
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!draft.respondentName.trim()) {
      setSubmitError("Mohon isi Nama Pengisi terlebih dahulu di bagian atas.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (answeredCount === 0) {
      setSubmitError("Mohon jawab minimal satu pertanyaan sebelum mengirim.");
      return;
    }

    // Validate Option D has text when selected alone
    const emptyManual = INTERVIEW_QUESTIONS.find((q) => {
      const ans = draft.answers[q.id];
      if (!ans) return false;
      if (q.kind === "single" && ans.selectedOption === "D") {
        return !ans.manualText?.trim();
      }
      if (
        q.kind === "multi" &&
        ans.selectedOptions?.includes("D") &&
        ans.selectedOptions.length === 1
      ) {
        return !ans.manualText?.trim();
      }
      return false;
    });

    if (emptyManual) {
      setSubmitError(
        `Pertanyaan #${emptyManual.number} (${emptyManual.title}) memilih Opsi D (Manual), mohon tulis jawaban Anda di kotak teksnya.`
      );
      const el = document.getElementById(`question-${emptyManual.id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      manualRefs.current[emptyManual.id]?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/brand-interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const json = (await res.json()) as {
        ok: boolean;
        savedToDatabase?: boolean;
        response?: RecordedInterviewResponse;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.response) {
        throw new Error(json.error || "Gagal menyimpan jawaban.");
      }

      saveLocalRecord(json.response);
      setSubmittedRecord(json.response);
      setSavedToDatabase(Boolean(json.savedToDatabase));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat menyimpan jawaban. Coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMarkdown = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(submittedRecord.markdown_summary);
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 2200);
    } catch {
      // Ignore
    }
  };

  const handleDownloadMarkdown = () => {
    if (!submittedRecord) return;
    const blob = new Blob([submittedRecord.markdown_summary], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ringkasan-brand-sitopirimba-${submittedRecord.created_at.slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1F2937]">
      {/* Sticky Minimal Header + Live Progress */}
      <header className="sticky top-0 z-40 border-b border-[#1B3B2B]/12 bg-[#F8F6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="shrink-0" aria-label="Beranda SiTopiRimba">
              <BrandMark className="h-9 w-9" />
            </Link>
            <div className="leading-tight">
              <p className="font-serif text-base font-semibold text-[#1B3B2B] sm:text-lg">
                SiTopiRimba
              </p>
              <p className="text-[11px] font-medium tracking-wider text-[#4A3525] uppercase">
                Wawancara Brand Guidelines
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full border border-[#1B3B2B]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#1B3B2B] sm:inline-flex">
              {answeredCount} / {totalQuestions} terjawab ({progressPct}%)
            </span>
            <Link
              href="/brand-interview/summary"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#1B3B2B]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1B3B2B] transition-colors hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#F8F6F0]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ringkasan</span>
            </Link>
          </div>
        </div>

        {/* Thin progress track */}
        <div className="h-1 w-full bg-[#EFECE3]">
          <div
            className="h-full bg-gradient-to-r from-[#1B3B2B] to-[#25D366] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
        {/* Submission Success Card */}
        {submittedRecord && (
          <section className="forest-sheen mb-10 rounded-[26px] border border-[#25D366]/35 bg-[#11261C] p-6 text-[#F8F6F0] shadow-xl sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-[#11261C]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-[#25D366] uppercase">
                    Jawaban Tercatat
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold">
                    Terima kasih, {submittedRecord.respondent_name}!
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#EFECE3]/88">
                    {savedToDatabase
                      ? "Seluruh jawaban Bapak/Ibu sudah tersimpan di database dan ringkasannya langsung bisa dibaca oleh tim untuk diskusi tahap berikutnya."
                      : "Ringkasan jawaban sudah dibuat dan tersimpan di browser ini. Karena tabel database belum diaktifkan di Supabase, mohon salin/unduh ringkasan Markdown di bawah ini atau bagikan ke tim."}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/brand-interview/summary"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#11261C] transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B]"
              >
                <span>Buka Halaman Ringkasan Jawaban</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#F8F6F0]/25 bg-[#1B3B2B] px-5 py-2.5 text-xs font-semibold text-[#F8F6F0] transition-colors hover:border-[#F8F6F0]/50"
              >
                {copiedMd ? (
                  <>
                    <Check className="h-4 w-4 text-[#25D366]" />
                    <span>Markdown Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Salin Ringkasan Markdown</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#F8F6F0]/25 px-5 py-2.5 text-xs font-semibold text-[#EFECE3] transition-colors hover:bg-[#1B3B2B]"
              >
                <Download className="h-4 w-4" />
                <span>Unduh .md</span>
              </button>
            </div>
          </section>
        )}

        {/* Intro Hero Card */}
        <section className="rounded-[26px] border border-[#1B3B2B]/14 bg-[#1B3B2B] p-6 text-[#F8F6F0] shadow-lg sm:p-9">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F0]/20 bg-[#11261C]/65 px-3.5 py-1 text-xs font-bold tracking-widest text-[#C8B69E] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            Penyusunan Brand Guidelines Resmi
          </span>
          <h1 className="mt-4 font-serif text-2xl leading-snug font-semibold sm:text-4xl">
            Bantu Kami Mengunci Identitas &amp; Arah Merek SiTopiRimba
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EFECE3]/88 sm:text-base">
            Ada <strong>16 pertanyaan singkat</strong> yang sudah dilengkapi{" "}
            <strong>Rekomendasi Kami</strong> berdasarkan isi website{" "}
            <code className="rounded bg-[#11261C]/70 px-1.5 py-0.5 text-xs text-[#C8B69E]">
              sitopirimba.my.id
            </code>
            . Jika pilihan A, B, atau C belum sesuai, pilih{" "}
            <strong>Opsi D (Jawaban Manual)</strong> dan tulis langsung
            keinginan Bapak/Ibu di kotak teks yang tersedia.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={applyAllRecommendations}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#11261C] shadow-xs transition-all hover:bg-[#1EBE5B]"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Isi Default Sesuai Rekomendasi (Lalu Ubah yang Perlu)</span>
            </button>
            <button
              type="button"
              onClick={handleResetDraft}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F8F6F0]/25 px-4 py-2 text-xs font-semibold text-[#EFECE3] transition-colors hover:bg-[#11261C]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Draft</span>
            </button>
          </div>
        </section>

        {/* Initial Understanding Summary (Collapsible) */}
        <section className="mt-6 rounded-[24px] border border-[#1B3B2B]/14 bg-white p-5 shadow-xs sm:p-7">
          <button
            type="button"
            onClick={() => setShowSummaryTable((v) => !v)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B3B2B]/10 text-[#1B3B2B]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#1B3B2B]">
                  Ringkasan Pemahaman Awal Kami
                </h2>
                <p className="text-xs text-[#4B5563]">
                  Hal-hal yang sudah kami pahami dari website saat ini (koreksi
                  bila ada yang kurang tepat)
                </p>
              </div>
            </div>
            {showSummaryTable ? (
              <ChevronUp className="h-5 w-5 shrink-0 text-[#4B5563]" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 text-[#4B5563]" />
            )}
          </button>

          {showSummaryTable && (
            <div className="mt-5 space-y-4 border-t border-[#1B3B2B]/10 pt-5">
              <dl className="grid gap-3 sm:grid-cols-2">
                {INITIAL_UNDERSTANDING.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#1B3B2B]/10 bg-[#F8F6F0] p-3.5"
                  >
                    <dt className="text-xs font-bold tracking-wide text-[#4A3525] uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-[#1F2937] sm:text-sm">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <label
                  htmlFor="summary-correction"
                  className="block text-xs font-bold text-[#1B3B2B]"
                >
                  Ada koreksi cepat dari ringkasan di atas? (Opsional)
                </label>
                <textarea
                  id="summary-correction"
                  rows={2}
                  value={draft.summaryCorrection}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      summaryCorrection: e.target.value,
                    }))
                  }
                  placeholder="Kosongkan jika sudah sesuai, atau tulis koreksi singkat di sini..."
                  className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
                />
              </div>
            </div>
          )}
        </section>

        {/* Form Starts */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-8">
          {/* Error Banner */}
          {submitError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm font-medium text-red-900"
            >
              {submitError}
            </div>
          )}

          {/* Respondent Info Card */}
          <section className="rounded-[24px] border border-[#1B3B2B]/14 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4A3525]/12 text-[#4A3525]">
                <User className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#1B3B2B]">
                  Identitas Pengisi
                </h2>
                <p className="text-xs text-[#4B5563]">
                  Draft tersimpan otomatis di perangkat ini selama Anda mengisi.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="respondent-name"
                  className="block text-xs font-bold text-[#1B3B2B]"
                >
                  Nama Lengkap <span className="text-red-600">*</span>
                </label>
                <input
                  id="respondent-name"
                  type="text"
                  required
                  value={draft.respondentName}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      respondentName: e.target.value,
                    }))
                  }
                  placeholder="Contoh: Saeful Arifin"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="respondent-role"
                  className="block text-xs font-bold text-[#1B3B2B]"
                >
                  Peran / Jabatan (Opsional)
                </label>
                <input
                  id="respondent-role"
                  type="text"
                  value={draft.respondentRole}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      respondentRole: e.target.value,
                    }))
                  }
                  placeholder="Contoh: Owner / Founder SiTopiRimba"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-2.5 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Section Quick Nav */}
          <nav
            aria-label="Navigasi Bagian Pertanyaan"
            className="flex flex-wrap gap-2"
          >
            {INTERVIEW_SECTIONS.map((sec) => {
              const secQs = INTERVIEW_QUESTIONS.filter(
                (q) => q.sectionId === sec.id
              );
              const doneInSec = secQs.filter((q) =>
                isQuestionAnswered(q, draft.answers[q.id])
              ).length;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    doneInSec === secQs.length
                      ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0]"
                      : "border-[#1B3B2B]/18 bg-white text-[#1B3B2B] hover:border-[#1B3B2B]/50"
                  }`}
                >
                  <span>{sec.number}</span>
                  <span className="opacity-75">
                    ({doneInSec}/{secQs.length})
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Questions Grouped by Section */}
          {INTERVIEW_SECTIONS.map((section) => {
            const sectionQuestions = INTERVIEW_QUESTIONS.filter(
              (q) => q.sectionId === section.id
            );

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-5"
              >
                <div className="border-l-4 border-[#1B3B2B] pl-4">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#4A3525] uppercase">
                    {section.number}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B]">
                    {section.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    {section.subtitle}
                  </p>
                </div>

                {sectionQuestions.map((q) => {
                  const ans = draft.answers[q.id] ?? {};
                  const answered = isQuestionAnswered(q, ans);
                  const isDSelected =
                    q.kind === "multi"
                      ? Boolean(ans.selectedOptions?.includes("D"))
                      : ans.selectedOption === "D";

                  return (
                    <article
                      key={q.id}
                      id={`question-${q.id}`}
                      className="scroll-mt-24 rounded-[24px] border border-[#1B3B2B]/14 bg-white p-5 shadow-[0_8px_28px_rgba(17,38,28,0.05)] sm:p-7"
                    >
                      {/* Question Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                              answered
                                ? "bg-[#1B3B2B] text-[#F8F6F0]"
                                : "bg-[#EFECE3] text-[#4A3525]"
                            }`}
                          >
                            {q.number}
                          </span>
                          <div>
                            <h3 className="font-serif text-lg leading-snug font-semibold text-[#1B3B2B] sm:text-xl">
                              {q.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                              {q.context}
                            </p>
                          </div>
                        </div>
                        {answered && (
                          <span className="hidden shrink-0 items-center gap-1 rounded-full bg-[#25D366]/15 px-2.5 py-1 text-[11px] font-bold text-[#1B3B2B] sm:inline-flex">
                            <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                            Terjawab
                          </span>
                        )}
                      </div>

                      {/* Recommendation Box */}
                      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#1B3B2B]/12 bg-[#F8F6F0] px-4 py-3 text-xs leading-relaxed text-[#1F2937]">
                        <Lightbulb
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4A3525]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="font-bold text-[#1B3B2B]">
                            Rekomendasi Kami (Opsi{" "}
                            {q.recommendedKeys.join(" + ")}):{" "}
                          </span>
                          <span className="text-[#4B5563]">
                            {q.recommendationReason}
                          </span>
                        </div>
                      </div>

                      {/* Choices A, B, C */}
                      <div className="mt-4 space-y-2.5">
                        {q.options.map((opt) => {
                          const selected =
                            q.kind === "multi"
                              ? Boolean(ans.selectedOptions?.includes(opt.key))
                              : ans.selectedOption === opt.key;

                          return (
                            <button
                              key={opt.key}
                              type="button"
                              role={q.kind === "multi" ? "checkbox" : "radio"}
                              aria-checked={selected}
                              onClick={() =>
                                q.kind === "multi"
                                  ? toggleMultiOption(q.id, opt.key)
                                  : selectSingleOption(q.id, opt.key)
                              }
                              className={`flex min-h-[54px] w-full cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                                selected
                                  ? "border-[#1B3B2B] bg-[#1B3B2B] text-[#F8F6F0] shadow-sm"
                                  : "border-[#1B3B2B]/15 bg-[#F8F6F0]/55 text-[#1F2937] hover:border-[#1B3B2B]/45 hover:bg-[#EFECE3]/65"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                                  selected
                                    ? "bg-[#25D366] text-[#11261C]"
                                    : "border border-[#1B3B2B]/20 bg-white text-[#1B3B2B]"
                                }`}
                              >
                                {selected ? (
                                  <Check className="h-4 w-4 stroke-[3]" />
                                ) : (
                                  opt.key
                                )}
                              </span>

                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-bold">
                                    {opt.key}. {opt.title}
                                  </span>
                                  {opt.recommended && (
                                    <span
                                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                                        selected
                                          ? "bg-[#25D366]/20 text-[#25D366]"
                                          : "bg-[#1B3B2B]/10 text-[#1B3B2B]"
                                      }`}
                                    >
                                      Rekomendasi
                                    </span>
                                  )}
                                </div>
                                <p
                                  className={`mt-1 text-xs leading-relaxed sm:text-[13px] ${
                                    selected
                                      ? "text-[#EFECE3]/88"
                                      : "text-[#4B5563]"
                                  }`}
                                >
                                  {opt.description}
                                </p>
                              </div>
                            </button>
                          );
                        })}

                        {/* Option D: Manual Text Box */}
                        <div
                          className={`rounded-2xl border p-4 transition-all ${
                            isDSelected
                              ? "border-[#4A3525] bg-[#4A3525]/6 ring-2 ring-[#4A3525]/15"
                              : "border-dashed border-[#4A3525]/35 bg-[#F8F6F0]/45 hover:border-[#4A3525]/65"
                          }`}
                        >
                          <button
                            type="button"
                            role={q.kind === "multi" ? "checkbox" : "radio"}
                            aria-checked={isDSelected}
                            onClick={() =>
                              q.kind === "multi"
                                ? toggleMultiOption(q.id, "D")
                                : selectSingleOption(q.id, "D")
                            }
                            className="flex w-full cursor-pointer items-center gap-3 text-left"
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                                isDSelected
                                  ? "bg-[#4A3525] text-[#F8F6F0]"
                                  : "border border-[#4A3525]/35 bg-white text-[#4A3525]"
                              }`}
                            >
                              {isDSelected ? (
                                <Check className="h-4 w-4 stroke-[3]" />
                              ) : (
                                "D"
                              )}
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-[#1B3B2B]">
                                D. {q.manualOptionTitle}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#EFECE3] px-2.5 py-0.5 text-[10px] font-semibold text-[#4A3525]">
                                <PenLine className="h-3 w-3" aria-hidden="true" />
                                Tulis sendiri jika tidak ada di pilihan
                              </span>
                            </div>
                          </button>

                          <div className="mt-3 pl-0 sm:pl-10">
                            <label
                              htmlFor={`manual-${q.id}`}
                              className="sr-only"
                            >
                              Jawaban Manual Opsi D untuk pertanyaan {q.number}
                            </label>
                            <textarea
                              id={`manual-${q.id}`}
                              ref={(el) => {
                                manualRefs.current[q.id] = el;
                              }}
                              rows={isDSelected ? 3 : 2}
                              value={ans.manualText ?? ""}
                              onFocus={() => {
                                if (!isDSelected) {
                                  if (q.kind === "multi") {
                                    toggleMultiOption(q.id, "D");
                                  } else {
                                    selectSingleOption(q.id, "D");
                                  }
                                }
                              }}
                              onChange={(e) =>
                                updateManualText(q, e.target.value)
                              }
                              placeholder={q.manualOptionPlaceholder}
                              className="w-full rounded-xl border border-[#4A3525]/25 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#4A3525] focus:ring-2 focus:ring-[#4A3525]/15 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Optional Structured Detail Fields (Q2, Q3, Q4) */}
                      {q.extraFields && q.extraFields.length > 0 && (
                        <div className="mt-5 rounded-2xl border border-[#1B3B2B]/12 bg-[#EFECE3]/60 p-4">
                          <p className="text-xs font-bold tracking-wide text-[#4A3525] uppercase">
                            Detail Data Resmi (Isi jika sudah tersedia)
                          </p>
                          <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            {q.extraFields.map((field) => (
                              <div key={field.key}>
                                <label
                                  htmlFor={`${q.id}-${field.key}`}
                                  className="block text-xs font-semibold text-[#1B3B2B]"
                                >
                                  {field.label}
                                </label>
                                <input
                                  id={`${q.id}-${field.key}`}
                                  type="text"
                                  value={ans.extraFields?.[field.key] ?? ""}
                                  onChange={(e) =>
                                    updateExtraField(
                                      q.id,
                                      field.key,
                                      e.target.value
                                    )
                                  }
                                  placeholder={field.placeholder}
                                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#1B3B2B]/18 bg-white px-3.5 py-2 text-sm text-[#1F2937] placeholder:text-[#4B5563]/55 focus:border-[#1B3B2B] focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </section>
            );
          })}

          {/* Additional Notes */}
          <section className="rounded-[24px] border border-[#1B3B2B]/14 bg-white p-5 shadow-xs sm:p-7">
            <label
              htmlFor="additional-notes"
              className="block font-serif text-lg font-semibold text-[#1B3B2B]"
            >
              Catatan Tambahan untuk Tim (Opsional)
            </label>
            <p className="mt-1 text-xs text-[#4B5563]">
              Ada harapan khusus, referensi brand yang disukai, atau hal penting
              lainnya yang belum tercakup dalam 16 pertanyaan di atas?
            </p>
            <textarea
              id="additional-notes"
              rows={4}
              value={draft.additionalNotes}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  additionalNotes: e.target.value,
                }))
              }
              placeholder="Tulis pesan atau catatan tambahan Bapak/Ibu di sini..."
              className="mt-3 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#1B3B2B] focus:bg-white focus:ring-2 focus:ring-[#1B3B2B]/15 focus:outline-none"
            />
          </section>

          {/* Sticky-Feel Submit Panel */}
          <section className="forest-sheen rounded-[26px] border border-[#1B3B2B]/15 bg-[#11261C] p-6 text-[#F8F6F0] shadow-xl sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#C8B69E] uppercase">
                  Status Pengisian: {answeredCount} / {totalQuestions} Pertanyaan
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold">
                  Siap Menyimpan Jawaban?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#EFECE3]/80 sm:text-sm">
                  Jawaban akan direkam dan dirangkum otomatis ke halaman{" "}
                  <strong>Ringkasan Jawaban</strong> agar bisa kita diskusikan
                  bersama.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[52px] w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#11261C] shadow-[0_10px_28px_rgba(37,211,102,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Menyimpan Jawaban...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Simpan &amp; Kirim Jawaban</span>
                  </>
                )}
              </button>
            </div>
          </section>
        </form>
      </main>
    </div>
  );
}
