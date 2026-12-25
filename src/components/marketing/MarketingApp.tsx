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
    <div className="flex min-h-screen bg-[#F8F6F0] text-[#1F2937]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between bg-[#11261C] text-[#EFECE3] lg:flex">
        <div>
          <div className="flex items-center gap-3 border-b border-[#F8F6F0]/10 px-5 py-5">
            <BrandMark className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <p className="font-serif text-lg font-semibold text-[#F8F6F0]">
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
                      ? "bg-[#1B3B2B] text-[#F8F6F0] shadow-xs ring-1 ring-[#25D366]/35"
                      : "text-[#EFECE3]/75 hover:bg-[#1B3B2B]/60 hover:text-[#F8F6F0]"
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

        <div className="space-y-3 border-t border-[#F8F6F0]/10 p-4 text-xs">
          <div className="rounded-xl bg-[#1B3B2B]/80 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#25D366]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Mode Anggaran Rp 0</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#EFECE3]/75">
              Progres tersimpan lokal di browser. Ekspor JSON di menu Stack
              untuk berbagi antar tim.
            </p>
          </div>
          <div className="flex flex-col gap-1.5 px-1 text-[#EFECE3]/75">
            <Link
              href="/admin"
              className="inline-flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[#1B3B2B]/60 hover:text-[#F8F6F0]"
            >
              <span>Panel Proyek Admin</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[#1B3B2B]/60 hover:text-[#F8F6F0]"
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
            className="fixed inset-0 bg-[#11261C]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col justify-between bg-[#11261C] text-[#EFECE3] shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#F8F6F0]/10 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-8 w-8" />
                  <div className="leading-tight">
                    <p className="font-serif text-base font-semibold text-[#F8F6F0]">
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
                  className="rounded-lg p-1.5 text-[#EFECE3]/80 hover:bg-[#1B3B2B]"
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
                          ? "bg-[#1B3B2B] text-[#F8F6F0]"
                          : "text-[#EFECE3]/80 hover:bg-[#1B3B2B]/60"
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

            <div className="space-y-1 border-t border-[#F8F6F0]/10 p-4 text-xs text-[#EFECE3]/80">
              <Link
                href="/admin"
                className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[#1B3B2B]"
              >
                <span>Panel Proyek Admin</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/"
                className="flex items-center justify-between rounded-lg px-2 py-2 hover:bg-[#1B3B2B]"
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
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#1B3B2B]/10 bg-[#F8F6F0]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B3B2B]/15 text-[#1B3B2B] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#4A3525] uppercase">
                Departemen Digital Marketing
              </p>
              <p className="font-serif text-base font-semibold text-[#1B3B2B] leading-tight">
                {activeMeta.label}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-full bg-[#EFECE3] px-3 py-1.5 text-xs font-semibold text-[#1B3B2B] sm:inline-flex">
              {doneTasks}/{totalTasks} tugas selesai
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B] px-3 py-1.5 text-xs font-semibold text-[#F8F6F0]">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              Rp 0
            </span>
          </div>
        </header>

        {/* Mobile Quick View Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#1B3B2B]/10 bg-[#F8F6F0] px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`min-h-[38px] shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#1B3B2B] text-[#F8F6F0]"
                    : "border border-[#1B3B2B]/12 bg-white text-[#4B5563]"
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
              <div className="h-44 rounded-2xl bg-[#1B3B2B]/10" />
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="h-24 rounded-xl bg-[#1B3B2B]/5" />
                <div className="h-24 rounded-xl bg-[#1B3B2B]/5" />
                <div className="h-24 rounded-xl bg-[#1B3B2B]/5" />
                <div className="h-24 rounded-xl bg-[#1B3B2B]/5" />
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
          className="fixed right-4 bottom-4 z-50 rounded-full bg-[#11261C] px-4 py-2.5 text-xs font-semibold text-[#F8F6F0] shadow-lg ring-1 ring-[#25D366]/40"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
