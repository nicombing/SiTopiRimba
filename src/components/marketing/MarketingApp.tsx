"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  ExternalLink,
  Kanban,
  LayoutDashboard,
  ListChecks,
  Menu,
  Radio,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useMarketingStore } from "@/lib/marketing/useMarketingStore";
import type { MarketingView } from "@/lib/marketing/types";
import { DashboardView } from "./DashboardView";
import { PhasesView } from "./PhasesView";
import { ContentView } from "./ContentView";
import { ChannelsRhythmView } from "./ChannelsRhythmView";
import { MetricsView } from "./MetricsView";
import { ToolkitView } from "./ToolkitView";

const NAV_ITEMS: {
  id: MarketingView;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "dashboard",
    label: "Ringkasan",
    shortLabel: "Ringkas",
    icon: LayoutDashboard,
  },
  {
    id: "phases",
    label: "Fase & Roadmap",
    shortLabel: "Fase",
    icon: ListChecks,
  },
  {
    id: "content",
    label: "Pipeline Konten",
    shortLabel: "Konten",
    icon: Kanban,
  },
  {
    id: "channels",
    label: "Kanal & Ritme",
    shortLabel: "Kanal",
    icon: Radio,
  },
  {
    id: "metrics",
    label: "KPI & Funnel",
    shortLabel: "KPI",
    icon: BarChart3,
  },
  {
    id: "toolkit",
    label: "Stack Rp 0 & AI",
    shortLabel: "Stack",
    icon: Wrench,
  },
];

export function MarketingApp() {
  const store = useMarketingStore();
  const [activeView, setActiveView] = useState<MarketingView>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const navigate = (view: MarketingView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const doneTasks = store.state.tasks.filter((t) => t.done).length;
  const totalTasks = store.state.tasks.length;
  const activeMeta = NAV_ITEMS.find((n) => n.id === activeView)!;

  return (
    <div className="flex min-h-screen bg-[#F4F2EA] text-[#1F2937]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between bg-[#2F1E0E] text-[#EAE4D7] lg:flex">
        <div>
          <div className="flex items-center gap-3 border-b border-[#F4F2EA]/10 px-5 py-5">
            <BrandMark className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <p className="font-serif text-lg font-semibold text-[#F4F2EA]">
                SiTopiRimba
              </p>
              <p className="text-[10px] font-semibold tracking-widest text-[#25D366] uppercase">
                Marketing OS
              </p>
            </div>
          </div>

          <nav aria-label="Menu Marketing OS" className="space-y-1 p-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#5C3D1E] text-[#F4F2EA] shadow-xs ring-1 ring-[#25D366]/35"
                      : "text-[#EAE4D7]/75 hover:bg-[#5C3D1E]/60 hover:text-[#F4F2EA]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-[#25D366]" : "text-[#C8B69E]"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-[#F4F2EA]/10 p-4 text-xs">
          <div className="rounded-xl bg-[#5C3D1E]/80 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#25D366]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Mode Anggaran Rp 0</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#EAE4D7]/75">
              Progres tersimpan lokal di browser. Ekspor JSON di menu Stack
              untuk berbagi antar tim.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 px-1 text-[#EAE4D7]/75">
            <Link
              href="/admin"
              className="inline-flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[#5C3D1E]/60 hover:text-[#F4F2EA]"
            >
              <span>Panel Proyek Admin</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[#5C3D1E]/60 hover:text-[#F4F2EA]"
            >
              <span>Lihat Landing Page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#2F1E0E]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col justify-between bg-[#2F1E0E] text-[#EAE4D7] shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#F4F2EA]/10 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-8 w-8" />
                  <div className="leading-tight">
                    <p className="font-serif text-base font-semibold text-[#F4F2EA]">
                      SiTopiRimba
                    </p>
                    <p className="text-[10px] font-semibold tracking-widest text-[#25D366] uppercase">
                      Marketing OS
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Tutup menu"
                  className="rounded-lg p-1.5 text-[#EAE4D7]/80 hover:bg-[#5C3D1E]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="space-y-1 p-3">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium ${
                        active
                          ? "bg-[#5C3D1E] text-[#F4F2EA]"
                          : "text-[#EAE4D7]/80 hover:bg-[#5C3D1E]/60"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? "text-[#25D366]" : "text-[#C8B69E]"
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-1 border-t border-[#F4F2EA]/10 p-4 text-xs text-[#EAE4D7]/80">
              <Link
                href="/admin"
                className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[#5C3D1E]"
              >
                <span>Panel Proyek Admin</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/"
                className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[#5C3D1E]"
              >
                <span>Lihat Landing Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#5C3D1E]/10 bg-[#F4F2EA]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#5C3D1E]/15 text-[#5C3D1E] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#73502E] uppercase">
                Departemen Digital Marketing
              </p>
              <p className="font-serif text-base font-semibold text-[#5C3D1E] leading-tight">
                {activeMeta.label}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-full bg-[#EAE4D7] px-3 py-1.5 text-xs font-semibold text-[#5C3D1E] sm:inline-flex">
              {doneTasks}/{totalTasks} tugas selesai
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5C3D1E] px-3 py-1.5 text-xs font-semibold text-[#F4F2EA]">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              Rp 0
            </span>
          </div>
        </header>

        {/* Mobile Quick View Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#5C3D1E]/10 bg-[#F4F2EA] px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`min-h-[38px] shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#5C3D1E] text-[#F4F2EA]"
                    : "border border-[#5C3D1E]/12 bg-white text-[#4B5563]"
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Workspace View Canvas */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {!store.hydrated ? (
            <div className="animate-pulse space-y-4">
              <div className="h-44 rounded-2xl bg-[#5C3D1E]/10" />
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="h-24 rounded-xl bg-[#5C3D1E]/5" />
                <div className="h-24 rounded-xl bg-[#5C3D1E]/5" />
                <div className="h-24 rounded-xl bg-[#5C3D1E]/5" />
                <div className="h-24 rounded-xl bg-[#5C3D1E]/5" />
              </div>
            </div>
          ) : activeView === "dashboard" ? (
            <DashboardView
              state={store.state}
              onNavigate={navigate}
              onToggleTask={(id) => {
                store.toggleTask(id);
                notify("Status tugas diperbarui.");
              }}
              onLoadSample={() => {
                store.loadSampleMetrics();
                notify("Data simulasi dimuat untuk pratinjau.");
              }}
            />
          ) : activeView === "phases" ? (
            <PhasesView
              tasks={store.state.tasks}
              onToggleTask={store.toggleTask}
              onAddTask={(t) => {
                store.addTask(t);
                notify("Tugas baru ditambahkan.");
              }}
              onDeleteTask={(id) => {
                store.deleteTask(id);
                notify("Tugas dihapus.");
              }}
            />
          ) : activeView === "content" ? (
            <ContentView
              contents={store.state.contents}
              onStageChange={(id, stage) => {
                store.updateContentStage(id, stage);
                notify(`Konten dipindahkan ke tahap "${stage}".`);
              }}
              onAddContent={(c) => {
                store.addContent(c);
                notify("Ide konten baru ditambahkan.");
              }}
              onDeleteContent={(id) => {
                store.deleteContent(id);
                notify("Konten dihapus.");
              }}
            />
          ) : activeView === "channels" ? (
            <ChannelsRhythmView
              rhythm={store.state.rhythm}
              channels={store.state.channels}
              onToggleRhythm={store.toggleRhythmDay}
              onResetRhythm={() => {
                store.resetRhythmWeek();
                notify("Checklist pekan baru siap digunakan.");
              }}
              onToggleChannel={store.toggleChannelSetup}
            />
          ) : activeView === "metrics" ? (
            <MetricsView
              metrics={store.state.metrics}
              isSample={store.state.isSampleMetrics}
              onAddMetric={(m) => {
                store.addMetric(m);
                notify("Laporan mingguan tersimpan.");
              }}
              onUpdateMetric={store.updateMetric}
              onDeleteMetric={store.deleteMetric}
              onLoadSample={() => {
                store.loadSampleMetrics();
                notify("Data simulasi dimuat.");
              }}
              onClearMetrics={() => {
                store.clearMetrics();
                notify("Metrik dikembalikan ke 0.");
              }}
            />
          ) : (
            <ToolkitView
              onExport={() => {
                store.exportJson();
                notify("Backup JSON diunduh.");
              }}
              onImport={store.importJson}
              onResetAll={store.resetAll}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {/* Subtle Toast */}
      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-full bg-[#2F1E0E] px-4 py-2.5 text-xs font-semibold text-[#F4F2EA] shadow-lg ring-1 ring-[#25D366]/40"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
