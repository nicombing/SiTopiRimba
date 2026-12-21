import React, { Suspense } from "react";
import { SetupNotice } from "@/components/portal/ui";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./LoginForm";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={null}>
      <Login searchParams={searchParams} />
    </Suspense>
  );
}

async function Login({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  // Only allow same-site redirects into the portal or admin areas.
  const safeNext =
    next && /^\/(portal|admin)(\/|$)/.test(next) && !next.startsWith("//")
      ? next
      : "/portal";
  return <LoginForm next={safeNext} initialError={error === "link_invalid"} />;
}
