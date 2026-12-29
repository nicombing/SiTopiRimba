import {
  INTERVIEW_QUESTIONS,
  INTERVIEW_SECTIONS,
  type AnswersMap,
  type InterviewQuestion,
  type InterviewSubmissionPayload,
  type OptionKey,
  type QuestionAnswer,
} from "./questions";

export function isQuestionAnswered(
  q: InterviewQuestion,
  answer?: QuestionAnswer
): boolean {
  if (!answer) return false;
  if (q.kind === "multi") {
    const picked = answer.selectedOptions ?? [];
    if (picked.length === 0) return false;
    if (picked.includes("D") && picked.length === 1) {
      return Boolean(answer.manualText?.trim());
    }
    return true;
  }
  if (!answer.selectedOption) return false;
  if (answer.selectedOption === "D") {
    return Boolean(answer.manualText?.trim());
  }
  return true;
}

export function countAnsweredQuestions(answers: AnswersMap): number {
  return INTERVIEW_QUESTIONS.filter((q) =>
    isQuestionAnswered(q, answers[q.id])
  ).length;
}

export function countCustomAnswers(answers: AnswersMap): number {
  return INTERVIEW_QUESTIONS.filter((q) => {
    const ans = answers[q.id];
    if (!ans) return false;
    if (q.kind === "multi") {
      return Boolean(
        ans.selectedOptions?.includes("D") && ans.manualText?.trim()
      );
    }
    return ans.selectedOption === "D" && Boolean(ans.manualText?.trim());
  }).length;
}

export function formatIndonesianDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Asia/Jakarta",
    }).format(new Date(iso)) + " WIB";
  } catch {
    return iso;
  }
}

export function formatQuestionAnswerLine(
  q: InterviewQuestion,
  answer?: QuestionAnswer
): string {
  if (!answer) return "_Belum dijawab_";

  if (q.kind === "multi") {
    const keys = answer.selectedOptions ?? [];
    if (keys.length === 0) return "_Belum dijawab_";
    const parts = keys.map((k: OptionKey) => {
      if (k === "D") {
        const custom = answer.manualText?.trim();
        return custom
          ? `**D (Manual):** ${custom}`
          : "**D (Manual):** _(belum ditulis)_";
      }
      const opt = q.options.find((o) => o.key === k);
      return opt ? `**${opt.key}.** ${opt.title}` : `**${k}**`;
    });
    return parts.join("; ");
  }

  const key = answer.selectedOption;
  if (!key) return "_Belum dijawab_";

  if (key === "D") {
    const custom = answer.manualText?.trim();
    return custom
      ? `**Opsi D (Jawaban Manual):** ${custom}`
      : "**Opsi D (Jawaban Manual):** _(belum ditulis)_";
  }

  const opt = q.options.find((o) => o.key === key);
  const base = opt ? `**Opsi ${opt.key} — ${opt.title}**` : `**Opsi ${key}**`;
  if (answer.manualText?.trim()) {
    return `${base} — _Catatan:_ ${answer.manualText.trim()}`;
  }
  return base;
}

export function buildInterviewMarkdownSummary(
  payload: InterviewSubmissionPayload,
  submittedAtIso = new Date().toISOString()
): string {
  const lines: string[] = [];

  lines.push("# Ringkasan Jawaban Wawancara Brand Guidelines — SiTopiRimba");
  lines.push("");
  lines.push(`- **Pengisi:** ${payload.respondentName.trim() || "Pemilik SiTopiRimba"}`);
  if (payload.respondentRole?.trim()) {
    lines.push(`- **Peran / Jabatan:** ${payload.respondentRole.trim()}`);
  }
  lines.push(`- **Waktu Pengisian:** ${formatIndonesianDateTime(submittedAtIso)}`);
  lines.push(
    `- **Kelengkapan:** ${countAnsweredQuestions(payload.answers)} / ${INTERVIEW_QUESTIONS.length} pertanyaan terjawab`
  );
  lines.push("");

  if (payload.summaryCorrection?.trim()) {
    lines.push("## Koreksi Pemahaman Awal");
    lines.push(payload.summaryCorrection.trim());
    lines.push("");
  }

  for (const section of INTERVIEW_SECTIONS) {
    lines.push(`## ${section.number} — ${section.title}`);
    lines.push("");

    const questions = INTERVIEW_QUESTIONS.filter(
      (q) => q.sectionId === section.id
    );

    for (const q of questions) {
      const ans = payload.answers[q.id];
      lines.push(`### ${q.number}. ${q.title}`);
      lines.push(`- **Jawaban:** ${formatQuestionAnswerLine(q, ans)}`);

      if (q.extraFields && ans?.extraFields) {
        for (const field of q.extraFields) {
          const val = ans.extraFields[field.key]?.trim();
          if (val) {
            lines.push(`  - **${field.label}:** ${val}`);
          }
        }
      }
      lines.push("");
    }
  }

  if (payload.additionalNotes?.trim()) {
    lines.push("## Catatan Tambahan Pemilik");
    lines.push(payload.additionalNotes.trim());
    lines.push("");
  }

  return lines.join("\n").trim();
}
