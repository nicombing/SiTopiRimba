import React from "react";
import { formatDateTime } from "@/lib/portal/format";
import type { ProjectStep, UpdateWithPhotos } from "@/lib/portal/types";

export function UpdateFeed({
  updates,
  steps,
}: {
  updates: UpdateWithPhotos[];
  steps: ProjectStep[];
}) {
  if (updates.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-[#5C3D1E]/25 p-6 text-sm text-[#4B5563]">
        Belum ada laporan lapangan. Laporan beserta foto akan muncul di sini
        setelah tim kami berkunjung.
      </p>
    );
  }

  const stepTitle = new Map(steps.map((s) => [s.id, s.title]));

  return (
    <ol className="space-y-5">
      {updates.map((u) => (
        <li
          key={u.id}
          className="rounded-2xl border border-[#73502E]/12 bg-white p-5 shadow-[0_2px_12px_rgba(92,61,30,0.04)]"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4B5563]">
            <time dateTime={u.created_at}>{formatDateTime(u.created_at)}</time>
            {u.step_id && stepTitle.get(u.step_id) && (
              <span className="rounded-full bg-[#5C3D1E]/8 px-2.5 py-0.5 font-semibold text-[#5C3D1E]">
                {stepTitle.get(u.step_id)}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-[#1F2937]">
            {u.body}
          </p>
          {u.photo_urls.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {u.photo_urls.map((url, i) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-xl bg-[#EAE4D7]"
                >
                  {/* Signed Supabase URLs: plain img avoids remote image config. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`Foto laporan ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </a>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
