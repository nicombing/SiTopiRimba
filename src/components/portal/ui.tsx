import React from "react";

export function SetupNotice() {
  return (
    <div className="rounded-2xl border border-[#73502E]/20 bg-white p-6 text-sm leading-relaxed text-[#1F2937]">
      <h1 className="font-serif text-xl font-semibold text-[#5C3D1E]">
        Supabase belum dikonfigurasi
      </h1>
      <p className="mt-2">
        Isi <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
        <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di <code>.env.local</code>,
        jalankan migrasi di <code>supabase/migrations</code>, lalu mulai ulang
        server. Langkah lengkap ada di <code>docs/PORTAL.md</code>.
      </p>
    </div>
  );
}

export function SectionTitle({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-xl font-semibold text-[#5C3D1E] sm:text-2xl">
        {children}
      </h2>
      {hint && <p className="mt-1 text-sm text-[#4B5563]">{hint}</p>}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-hidden="true">
      <div className="h-48 rounded-2xl bg-[#5C3D1E]/10" />
      <div className="h-24 rounded-2xl bg-[#5C3D1E]/5" />
      <div className="h-24 rounded-2xl bg-[#5C3D1E]/5" />
    </div>
  );
}
