import React from "react";
import { MapPin, CalendarDays, UserRound, Mountain, Ruler } from "lucide-react";
import {
  formatDate,
  PROJECT_STATUS_LABELS,
  progressPercent,
  SERVICE_LABELS,
} from "@/lib/portal/format";
import type { Project, ProjectStep } from "@/lib/portal/types";

export function ProjectOverview({
  project,
  steps,
}: {
  project: Project;
  steps: ProjectStep[];
}) {
  const done = steps.filter((s) => s.status === "done").length;
  const pct = progressPercent(done, steps.length);
  const current = steps.find((s) => s.status === "in_progress");
  const service = SERVICE_LABELS[project.service_type];

  return (
    <section
      aria-label="Ringkasan proyek"
      className="rounded-2xl bg-[#5C3D1E] p-6 text-[#F4F2EA] shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#25D366] px-3 py-1 text-xs font-bold text-[#1F140A]">
          Layanan {service.code}
        </span>
        <span className="rounded-full border border-[#F4F2EA]/25 px-3 py-1 text-xs font-medium text-[#EAE4D7]">
          {PROJECT_STATUS_LABELS[project.status]}
        </span>
      </div>

      <h1 className="mt-4 font-serif text-2xl font-semibold sm:text-3xl">
        {project.plot_name}
      </h1>
      <p className="mt-1 text-sm text-[#EAE4D7]/85">{service.name}</p>

      <div className="mt-6">
        <div className="flex items-end justify-between text-sm">
          <span className="text-[#EAE4D7]/85">
            {current
              ? `Sekarang: ${current.title}`
              : done === steps.length && steps.length > 0
                ? "Semua tahap selesai"
                : "Belum ada tahap berjalan"}
          </span>
          <span className="font-serif text-xl font-semibold">
            {done}/{steps.length} tahap
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres proyek"
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#F4F2EA]/15"
        >
          <div
            className="h-full rounded-full bg-[#25D366] transition-[width]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-[#F4F2EA]/15 pt-5 text-sm sm:grid-cols-2">
        <Meta icon={MapPin} label="Lokasi" value={project.location} />
        <Meta
          icon={Ruler}
          label="Luas"
          value={project.area_ha ? `${project.area_ha} Ha` : "—"}
        />
        <Meta
          icon={Mountain}
          label="Ketinggian"
          value={project.altitude_masl ? `±${project.altitude_masl} MDPL` : "—"}
        />
        <Meta
          icon={CalendarDays}
          label="Kunjungan berikutnya"
          value={formatDate(project.next_visit_date)}
        />
        <Meta
          icon={CalendarDays}
          label="Mulai"
          value={formatDate(project.start_date)}
        />
        <Meta
          icon={UserRound}
          label="Penanggung jawab lapangan"
          value={project.field_lead ?? "—"}
        />
      </dl>
    </section>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
      <div>
        <dt className="text-xs text-[#EAE4D7]/65">{label}</dt>
        <dd className="font-medium text-[#F4F2EA]">{value}</dd>
      </div>
    </div>
  );
}
