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
    <div className="flex min-h-screen flex-col bg-[#FAF7F2]">
      <header className="border-b border-[#1C1510]/10 bg-[#FAF7F2]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href={area === "admin" ? "/admin" : "/portal"}
            className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1510]"
          >
            <BrandMark className="h-9 w-9 shrink-0" />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-lg font-semibold text-[#1C1510]">
                SiTopiRimba
              </span>
              <span className="text-[11px] font-medium tracking-wider text-[#9E6B3B] uppercase">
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
          className="rounded-full border border-[#1C1510]/20 px-3 py-1.5 text-xs font-semibold text-[#1C1510] hover:bg-[#1C1510]/5"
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
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#9E6B3B] hover:bg-[#9E6B3B]/10"
        >
          Keluar
        </button>
      </form>
    </div>
  );
}
