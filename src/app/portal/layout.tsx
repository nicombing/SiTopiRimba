import React from "react";
import type { Metadata } from "next";
import { AppShell } from "@/components/portal/AppShell";

export const metadata: Metadata = {
  title: "Portal Klien — SiTopiRimba",
  robots: { index: false, follow: false },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell area="portal">{children}</AppShell>;
}
