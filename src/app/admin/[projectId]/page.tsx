import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { InvoiceList } from "@/components/portal/InvoiceList";
import { ProjectOverview } from "@/components/portal/ProjectOverview";
import { StepTimeline } from "@/components/portal/StepTimeline";
import { UpdateComposer } from "@/components/portal/UpdateComposer";
import { UpdateFeed } from "@/components/portal/UpdateFeed";
import { PageSkeleton, SectionTitle, SetupNotice } from "@/components/portal/ui";
import { formatUserIdentity } from "@/lib/auth-identifier";
import { getProjectDetail, requireAdmin } from "@/lib/portal/data";
import { PROJECT_STATUS_LABELS, STEP_STATUS_LABELS } from "@/lib/portal/format";
import type { StepStatus } from "@/lib/portal/types";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  createInvoice,
  setInvoiceStatus,
  setStepStatus,
  updateProjectMeta,
} from "../actions";

const input =
  "mt-1.5 block w-full rounded-xl border border-[#5C3D1E]/20 bg-[#F4F2EA]/60 px-3 py-2.5 text-sm text-[#1F2937] focus:border-[#5C3D1E] focus:bg-white focus:ring-2 focus:ring-[#5C3D1E]/15 focus:outline-none";
const label = "block text-sm font-semibold text-[#5C3D1E]";

export default function AdminProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  await requireAdmin();
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();
  const { project, steps, updates, invoices } = detail;

  return (
    <div className="space-y-12">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#73502E] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Semua proyek
      </Link>

      <div>
        <ProjectOverview project={project} steps={steps} />
        <p className="mt-3 text-xs text-[#4B5563]">
          Klien: {project.client_name} ·{" "}
          {formatUserIdentity(project.client_email)}
          {project.client_phone ? ` · +${project.client_phone}` : ""}
        </p>
      </div>

      <section aria-labelledby="pengaturan">
        <SectionTitle>
          <span id="pengaturan">Pengaturan Proyek</span>
        </SectionTitle>
        <form
          action={updateProjectMeta}
          className="grid gap-4 rounded-2xl border border-[#5C3D1E]/15 bg-white p-5 sm:grid-cols-4"
        >
          <input type="hidden" name="project_id" value={project.id} />
          <div>
            <label htmlFor="status" className={label}>
              Status
            </label>
            <div className="relative mt-1.5">
              <select
                id="status"
                name="status"
                defaultValue={project.status}
                className="block w-full appearance-none rounded-xl border border-[#5C3D1E]/20 bg-[#F4F2EA]/60 py-2.5 pr-9 pl-3 text-sm text-[#1F2937] focus:border-[#5C3D1E] focus:bg-white focus:ring-2 focus:ring-[#5C3D1E]/15 focus:outline-none"
              >
                {Object.entries(PROJECT_STATUS_LABELS).map(([value, text]) => (
                  <option key={value} value={value}>
                    {text}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#73502E]"
                aria-hidden="true"
              />
            </div>
          </div>
          <div>
            <label htmlFor="next_visit_date" className={label}>
              Kunjungan berikutnya
            </label>
            <input
              id="next_visit_date"
              name="next_visit_date"
              type="date"
              defaultValue={project.next_visit_date ?? ""}
              className={input}
            />
          </div>
          <div>
            <label htmlFor="field_lead" className={label}>
              Penanggung jawab
            </label>
            <input
              id="field_lead"
              name="field_lead"
              defaultValue={project.field_lead ?? ""}
              className={input}
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-full bg-[#5C3D1E] px-5 py-2.5 text-sm font-bold text-[#F4F2EA] hover:bg-[#2F1E0E]"
            >
              Simpan
            </button>
          </div>
        </form>
      </section>

      <section aria-labelledby="tahapan">
        <SectionTitle hint="Ubah status tahap. Klien langsung melihat perubahannya.">
          <span id="tahapan">Tahapan Pekerjaan</span>
        </SectionTitle>
        <StepTimeline
          steps={steps}
          controls={(step) => (
            <form action={setStepStatus} className="flex flex-wrap gap-2">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="step_id" value={step.id} />
              {(["pending", "in_progress", "done"] as StepStatus[]).map((s) => (
                <button
                  key={s}
                  type="submit"
                  name="status"
                  value={s}
                  disabled={step.status === s}
                  className="rounded-full border border-[#5C3D1E]/25 px-3 py-1.5 text-xs font-semibold text-[#5C3D1E] hover:bg-[#5C3D1E]/5 disabled:border-[#5C3D1E] disabled:bg-[#5C3D1E] disabled:text-[#F4F2EA]"
                >
                  {STEP_STATUS_LABELS[s]}
                </button>
              ))}
            </form>
          )}
        />
      </section>

      <section aria-labelledby="laporan">
        <SectionTitle hint="Foto dikecilkan otomatis sebelum diunggah.">
          <span id="laporan">Laporan Lapangan</span>
        </SectionTitle>
        <UpdateComposer
          projectId={project.id}
          steps={steps.map((s) => ({ id: s.id, title: s.title }))}
        />
        <div className="mt-6">
          <UpdateFeed updates={updates} steps={steps} />
        </div>
      </section>

      <section aria-labelledby="tagihan">
        <SectionTitle>
          <span id="tagihan">Tagihan &amp; Pembayaran</span>
        </SectionTitle>
        <InvoiceList
          invoices={invoices}
          controls={(inv) => (
            <form action={setInvoiceStatus} className="flex flex-wrap gap-2">
              <input type="hidden" name="project_id" value={project.id} />
              <input type="hidden" name="invoice_id" value={inv.id} />
              {inv.status !== "paid" && (
                <button
                  type="submit"
                  name="status"
                  value="paid"
                  className="rounded-full bg-[#5C3D1E] px-3 py-1.5 text-xs font-semibold text-[#F4F2EA] hover:bg-[#2F1E0E]"
                >
                  Tandai lunas
                </button>
              )}
              {inv.status === "paid" && (
                <button
                  type="submit"
                  name="status"
                  value="unpaid"
                  className="rounded-full border border-[#5C3D1E]/25 px-3 py-1.5 text-xs font-semibold text-[#5C3D1E] hover:bg-[#5C3D1E]/5"
                >
                  Batalkan pelunasan
                </button>
              )}
              {inv.status !== "void" && (
                <button
                  type="submit"
                  name="status"
                  value="void"
                  className="rounded-full border border-[#9A3412]/30 px-3 py-1.5 text-xs font-semibold text-[#9A3412] hover:bg-[#9A3412]/5"
                >
                  Batalkan tagihan
                </button>
              )}
            </form>
          )}
        />

        <form
          action={createInvoice}
          className="mt-6 grid gap-4 rounded-2xl border border-[#5C3D1E]/15 bg-white p-5 sm:grid-cols-2"
        >
          <input type="hidden" name="project_id" value={project.id} />
          <div className="sm:col-span-2">
            <label htmlFor="description" className={label}>
              Deskripsi tagihan
            </label>
            <input
              id="description"
              name="description"
              required
              placeholder="Termin 1 — pembersihan & pemupukan"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="amount_idr" className={label}>
              Nominal (Rp)
            </label>
            <input
              id="amount_idr"
              name="amount_idr"
              inputMode="numeric"
              required
              placeholder="5000000"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="due_date" className={label}>
              Jatuh tempo
            </label>
            <input id="due_date" name="due_date" type="date" className={input} />
          </div>
          <div>
            <label htmlFor="number" className={label}>
              Nomor (kosongkan untuk otomatis)
            </label>
            <input id="number" name="number" className={input} />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-full bg-[#5C3D1E] px-6 py-3 text-sm font-bold text-[#F4F2EA] hover:bg-[#2F1E0E]"
            >
              Buat Tagihan
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
