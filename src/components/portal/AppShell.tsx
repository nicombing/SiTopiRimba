import React, { Suspense } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { formatUserIdentity } from "@/lib/auth-identifier";
import { getUser, isStaff } from "@/lib/portal/data";
import { signOut } from "@/app/portal/actions";

export function AppShell({
  area,
  children,
}: {
  area: "portal" | "admin";
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F2EA]">
      <header className="border-b border-[#5C3D1E]/10 bg-[#F4F2EA]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href={area === "admin" ? "/admin" : "/portal"}
            className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5C3D1E]"
          >
            <BrandMark className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-lg font-semibold text-[#5C3D1E]">
                SiTopiRimba
              </span>
              <span className="text-[11px] font-medium tracking-wider text-[#73502E] uppercase">
                {area === "admin" ? "Panel Admin" : "Portal Klien"}
              </span>
            </span>
          </Link>
          <Suspense fallback={null}>
            <HeaderUser area={area} />
          </Suspense>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </main>
    </div>
  );
}

async function HeaderUser({ area }: { area: "portal" | "admin" }) {
  const user = await getUser();
  if (!user) return null;
  const staff = await isStaff(user.email);

  return (
    <div className="flex items-center gap-2 sm:gap-4">
      {staff && (
        <Link
          href={area === "admin" ? "/portal" : "/admin"}
          className="rounded-full border border-[#5C3D1E]/20 px-3 py-1.5 text-xs font-semibold text-[#5C3D1E] hover:bg-[#5C3D1E]/5"
        >
          {area === "admin" ? "Lihat sebagai klien" : "Panel admin"}
        </Link>
      )}
      <span className="hidden text-xs text-[#4B5563] sm:inline">
        {formatUserIdentity(user.email)}
      </span>
      <form action={signOut}>
        <button
          type="submit"
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#73502E] hover:bg-[#73502E]/10"
        >
          Keluar
        </button>
      </form>
    </div>
  );
}
