import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { InvoiceList } from "@/components/portal/InvoiceList";
import { ProjectOverview } from "@/components/portal/ProjectOverview";
import { StepTimeline } from "@/components/portal/StepTimeline";
import { UpdateFeed } from "@/components/portal/UpdateFeed";
import { PageSkeleton, SectionTitle, SetupNotice } from "@/components/portal/ui";
import { getProjectDetail, requireUser } from "@/lib/portal/data";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  await requireUser();
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();
  const { project, steps, updates, invoices } = detail;

  const ask = buildWhatsAppUrl(
    `Halo tim SiTopiRimba, saya ${project.client_name} (proyek "${project.plot_name}", layanan ${project.service_type}). Saya ingin bertanya mengenai progres kebun.`
  );

  return (
    <div className="space-y-12">
      <ProjectOverview project={project} steps={steps} />

      <section aria-labelledby="tahapan">
        <SectionTitle hint="Tahapan mengikuti layanan yang Anda ambil.">
          <span id="tahapan">Tahapan Pekerjaan</span>
        </SectionTitle>
        <StepTimeline steps={steps} />
      </section>

      <section aria-labelledby="laporan">
        <SectionTitle hint="Catatan dan foto dari tim lapangan, terbaru di atas.">
          <span id="laporan">Laporan Lapangan</span>
        </SectionTitle>
        <UpdateFeed updates={updates} steps={steps} />
      </section>

      <section aria-labelledby="tagihan">
        <SectionTitle>
          <span id="tagihan">Tagihan &amp; Pembayaran</span>
        </SectionTitle>
        <InvoiceList invoices={invoices} />
      </section>

      <a
        href={ask}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#11261C] hover:bg-[#1EBE5B]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Tanya tim via WhatsApp
      </a>
    </div>
  );
}
