import React from "react";
import type { Metadata } from "next";
import { AppShell } from "@/components/portal/AppShell";
import { PRIVATE_ROBOTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portal Klien — SiTopiRimba",
  robots: PRIVATE_ROBOTS,
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell area="portal">{children}</AppShell>;
}
