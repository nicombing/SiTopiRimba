import React, { Suspense } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageSkeleton, SetupNotice } from "@/components/portal/ui";
import { formatUserIdentity } from "@/lib/auth-identifier";
import { listProjects, requireAdmin } from "@/lib/portal/data";
import {
  PROJECT_STATUS_LABELS,
  progressPercent,
  SERVICE_LABELS,
} from "@/lib/portal/format";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createProject } from "./actions";

const input =
  "mt-1.5 block w-full rounded-xl border border-[#5C3D1E]/20 bg-[#F4F2EA]/60 px-3 py-2.5 text-sm text-[#1F2937] focus:border-[#5C3D1E] focus:bg-white focus:ring-2 focus:ring-[#5C3D1E]/15 focus:outline-none";
const label = "block text-sm font-semibold text-[#5C3D1E]";

export default function AdminHomePage() {
  if (!isSupabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AdminProjects />
    </Suspense>
  );
}

async function AdminProjects() {
  await requireAdmin();
  const projects = await listProjects();

  return (
    <div className="space-y-10">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif text-2xl font-semibold text-[#5C3D1E] sm:text-3xl">
            Semua Proyek
          </h1>
          <Link
            href="/marketing"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#5C3D1E]/20 bg-white px-4 py-2 text-xs font-semibold text-[#5C3D1E] transition-colors hover:bg-[#5C3D1E] hover:text-[#F4F2EA]"
          >
            Marketing OS →
          </Link>
        </div>
        {projects.length === 0 ? (
          <p className="mt-4 text-sm text-[#4B5563]">
            Belum ada proyek. Buat yang pertama di bawah.
          </p>
        ) : (
          <ul className="mt-5 divide-y divide-[#73502E]/10 overflow-hidden rounded-2xl border border-[#73502E]/12 bg-white">
            {projects.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/admin/${p.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-[#F4F2EA] sm:px-5"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#1F2937]">{p.plot_name}</p>
                    <p className="text-xs text-[#4B5563]">
                      {p.client_name} · {formatUserIdentity(p.client_email)}
                      {p.client_phone ? ` · +${p.client_phone}` : ""} ·{" "}
                      {p.location}
                    </p>
                  </div>
                  <div className="text-right text-xs text-[#4B5563]">
                    <p className="font-semibold text-[#5C3D1E]">
                      {SERVICE_LABELS[p.service_type].code} ·{" "}
                      {PROJECT_STATUS_LABELS[p.status]}
                    </p>
                    <p>
                      {p.steps_done}/{p.steps_total} tahap (
                      {progressPercent(p.steps_done, p.steps_total)}%)
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="proyek-baru">
        <h2
          id="proyek-baru"
          className="font-serif text-xl font-semibold text-[#5C3D1E] sm:text-2xl"
        >
          Proyek Baru
        </h2>
        <p className="mt-1 text-sm text-[#4B5563]">
          Klien bisa langsung masuk dengan username atau email yang diisi di
          sini. Tahapan terisi otomatis sesuai jenis layanan.
        </p>
        <form
          action={createProject}
          className="mt-5 grid gap-4 rounded-2xl border border-[#5C3D1E]/15 bg-white p-5 sm:grid-cols-2"
        >
          <div>
            <label htmlFor="client_name" className={label}>
              Nama klien
            </label>
            <input id="client_name" name="client_name" required className={input} />
          </div>
          <div>
            <label htmlFor="client_email" className={label}>
              Username atau Email klien
            </label>
            <input
              id="client_email"
              name="client_email"
              type="text"
              autoCapitalize="none"
              required
              placeholder="client1 atau klien@email.com"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="client_phone" className={label}>
              WhatsApp klien (opsional)
            </label>
            <input
              id="client_phone"
              name="client_phone"
              type="tel"
              placeholder="0812 3456 7890"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="plot_name" className={label}>
              Nama kebun
            </label>
            <input id="plot_name" name="plot_name" required className={input} />
          </div>
          <div>
            <label htmlFor="location" className={label}>
              Lokasi (kecamatan)
            </label>
            <input
              id="location"
              name="location"
              required
              placeholder="Cisarua, Bogor"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="service_type" className={label}>
              Jenis layanan
            </label>
            <div className="relative mt-1.5">
              <select
                id="service_type"
                name="service_type"
                required
                className="block w-full appearance-none rounded-xl border border-[#5C3D1E]/20 bg-[#F4F2EA]/60 py-2.5 pr-9 pl-3 text-sm text-[#1F2937] focus:border-[#5C3D1E] focus:bg-white focus:ring-2 focus:ring-[#5C3D1E]/15 focus:outline-none"
              >
                <option value="1A">1A · Pembibitan &amp; Persiapan Lahan</option>
                <option value="1B">1B · Perawatan Kebun Sampai Panen</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#73502E]"
                aria-hidden="true"
              />
            </div>
          </div>
          <div>
            <label htmlFor="field_lead" className={label}>
              Penanggung jawab lapangan
            </label>
            <input id="field_lead" name="field_lead" className={input} />
          </div>
          <div>
            <label htmlFor="area_ha" className={label}>
              Luas (Ha)
            </label>
            <input id="area_ha" name="area_ha" inputMode="decimal" className={input} />
          </div>
          <div>
            <label htmlFor="altitude_masl" className={label}>
              Ketinggian (MDPL)
            </label>
            <input
              id="altitude_masl"
              name="altitude_masl"
              inputMode="numeric"
              className={input}
            />
          </div>
          <div>
            <label htmlFor="start_date" className={label}>
              Tanggal mulai
            </label>
            <input id="start_date" name="start_date" type="date" className={input} />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-full bg-[#5C3D1E] px-6 py-3 text-sm font-bold text-[#F4F2EA] hover:bg-[#2F1E0E]"
            >
              Buat Proyek
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
