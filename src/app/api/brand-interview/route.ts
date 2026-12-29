import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { buildInterviewMarkdownSummary } from "@/lib/brand-interview/format";
import type {
  AnswersMap,
  InterviewSubmissionPayload,
  RecordedInterviewResponse,
} from "@/lib/brand-interview/questions";

const TABLE = "brand_interview_responses";
const MIGRATION_HINT = "supabase/migrations/0003_brand_interviews.sql";

function isMissingTableError(message?: string, code?: string): boolean {
  if (!message && !code) return false;
  if (code === "42P01" || code === "PGRST205") return true;
  const lower = (message ?? "").toLowerCase();
  return (
    lower.includes("does not exist") ||
    lower.includes("could not find the table") ||
    lower.includes("schema cache")
  );
}

export async function GET() {
  if (!isSupabaseConfigured) {
    return NextResponse.json({
      ok: true,
      storageReady: false,
      responses: [] as RecordedInterviewResponse[],
      migrationHint: MIGRATION_HINT,
      reason: "Supabase environment variables belum dikonfigurasi.",
    });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from(TABLE)
      .select(
        "id, respondent_name, respondent_role, summary_correction, answers, additional_notes, markdown_summary, created_at"
      )
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      if (isMissingTableError(error.message, error.code)) {
        return NextResponse.json({
          ok: true,
          storageReady: false,
          responses: [] as RecordedInterviewResponse[],
          migrationHint: MIGRATION_HINT,
          reason:
            "Tabel brand_interview_responses belum dibuat di Supabase. Jalankan migrasi SQL terlebih dahulu.",
        });
      }
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    const responses: RecordedInterviewResponse[] = (data ?? []).map((row) => ({
      id: String(row.id),
      respondent_name: String(row.respondent_name ?? ""),
      respondent_role: row.respondent_role ? String(row.respondent_role) : null,
      summary_correction: row.summary_correction
        ? String(row.summary_correction)
        : null,
      answers: (row.answers as AnswersMap) ?? {},
      additional_notes: row.additional_notes
        ? String(row.additional_notes)
        : null,
      markdown_summary: String(row.markdown_summary ?? ""),
      created_at: String(row.created_at),
      source: "supabase",
    }));

    return NextResponse.json({
      ok: true,
      storageReady: true,
      responses,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memuat data wawancara.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: Partial<InterviewSubmissionPayload>;
  try {
    body = (await request.json()) as Partial<InterviewSubmissionPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format data JSON tidak valid." },
      { status: 400 }
    );
  }

  const respondentName =
    typeof body.respondentName === "string" ? body.respondentName.trim() : "";
  if (!respondentName || respondentName.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Nama pengisi wajib diisi (maksimal 160 karakter)." },
      { status: 400 }
    );
  }

  const respondentRole =
    typeof body.respondentRole === "string" ? body.respondentRole.trim() : "";
  const summaryCorrection =
    typeof body.summaryCorrection === "string"
      ? body.summaryCorrection.trim()
      : "";
  const additionalNotes =
    typeof body.additionalNotes === "string" ? body.additionalNotes.trim() : "";
  const answers: AnswersMap =
    body.answers && typeof body.answers === "object" ? body.answers : {};

  const nowIso = new Date().toISOString();
  const payload: InterviewSubmissionPayload = {
    respondentName,
    respondentRole,
    summaryCorrection,
    answers,
    additionalNotes,
  };
  const markdownSummary = buildInterviewMarkdownSummary(payload, nowIso);

  const fallbackRecord: RecordedInterviewResponse = {
    id: `local-${Date.now()}`,
    respondent_name: respondentName,
    respondent_role: respondentRole || null,
    summary_correction: summaryCorrection || null,
    answers,
    additional_notes: additionalNotes || null,
    markdown_summary: markdownSummary,
    created_at: nowIso,
    source: "local",
  };

  if (!isSupabaseConfigured) {
    return NextResponse.json({
      ok: true,
      savedToDatabase: false,
      migrationHint: MIGRATION_HINT,
      response: fallbackRecord,
    });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from(TABLE)
      .insert({
        respondent_name: respondentName,
        respondent_role: respondentRole || null,
        summary_correction: summaryCorrection || null,
        answers,
        additional_notes: additionalNotes || null,
        markdown_summary: markdownSummary,
      })
      .select(
        "id, respondent_name, respondent_role, summary_correction, answers, additional_notes, markdown_summary, created_at"
      )
      .single();

    if (error) {
      if (isMissingTableError(error.message, error.code)) {
        return NextResponse.json({
          ok: true,
          savedToDatabase: false,
          migrationHint: MIGRATION_HINT,
          response: fallbackRecord,
        });
      }
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    const saved: RecordedInterviewResponse = {
      id: String(data.id),
      respondent_name: String(data.respondent_name),
      respondent_role: data.respondent_role ? String(data.respondent_role) : null,
      summary_correction: data.summary_correction
        ? String(data.summary_correction)
        : null,
      answers: (data.answers as AnswersMap) ?? {},
      additional_notes: data.additional_notes
        ? String(data.additional_notes)
        : null,
      markdown_summary: String(data.markdown_summary),
      created_at: String(data.created_at),
      source: "supabase",
    };

    return NextResponse.json({
      ok: true,
      savedToDatabase: true,
      response: saved,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan jawaban.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
