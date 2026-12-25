import React, { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageSkeleton, SetupNotice } from "@/components/portal/ui";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { formatUserIdentity } from "@/lib/auth-identifier";
import { isStaff, listProjects, requireUser } from "@/lib/portal/data";
import {
  formatDate,
  PROJECT_STATUS_LABELS,
  progressPercent,
  SERVICE_LABELS,
} from "@/lib/portal/format";

export default function PortalHomePage() {
  if (!isSupabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectList />
    </Suspense>
  );
}

async function ProjectList() {
  const user = await requireUser();
  const projects = await listProjects();

  if (projects.length === 1) redirect(`/portal/${projects[0].id}`);

  if (projects.length === 0) {
    const staff = await isStaff(user.email);
    return (
      <div className="rounded-2xl border border-[#5C3D1E]/15 bg-white p-6 sm:p-8">
        <h1 className="font-serif text-2xl font-semibold text-[#5C3D1E]">
          Belum ada proyek
        </h1>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#4B5563]">
          Akun <strong>{formatUserIdentity(user.email)}</strong> belum
          terhubung ke kontrak apa pun. Jika Anda sudah menandatangani
          kontrak, hubungi kami lewat WhatsApp agar akun ini didaftarkan ke
          proyek Anda.
        </p>
        {staff && (
          <Link
            href="/admin"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5C3D1E] hover:underline"
          >
            Buka panel admin <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-[#5C3D1E] sm:text-3xl">
        Proyek Anda
      </h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => {
          const pct = progressPercent(p.steps_done, p.steps_total);
          return (
            <li key={p.id}>
              <Link
                href={`/portal/${p.id}`}
                className="block rounded-2xl border border-[#73502E]/12 bg-white p-5 shadow-[0_2px_12px_rgba(92,61,30,0.04)] transition-shadow hover:shadow-[0_8px_24px_rgba(92,61,30,0.08)]"
              >
                <p className="text-xs font-semibold text-[#73502E]">
                  Layanan {p.service_type} · {PROJECT_STATUS_LABELS[p.status]}
                </p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-[#5C3D1E]">
                  {p.plot_name}
                </h2>
                <p className="mt-1 text-sm text-[#4B5563]">
                  {SERVICE_LABELS[p.service_type].name}
                </p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#5C3D1E]/10">
                  <div
                    className="h-full rounded-full bg-[#5C3D1E]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#4B5563]">
                  {p.steps_done}/{p.steps_total} tahap · kunjungan berikutnya{" "}
                  {formatDate(p.next_visit_date)}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
