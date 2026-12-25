"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Plus, Trash2, X } from "lucide-react";
import { PHASES } from "@/lib/marketing/seed";
import type {
  OwnerRole,
  PhaseId,
  PriorityLevel,
  RoadmapTask,
} from "@/lib/marketing/types";

interface PhasesViewProps {
  tasks: RoadmapTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Omit<RoadmapTask, "id" | "done">) => void;
  onDeleteTask: (id: string) => void;
}

const PRIORITY_STYLE: Record<PriorityLevel, string> = {
  Tinggi: "bg-[#9A3412]/10 text-[#9A3412]",
  Sedang: "bg-[#4A3525]/10 text-[#4A3525]",
  Rendah: "bg-[#1B3B2B]/10 text-[#1B3B2B]",
};

export function PhasesView({
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}: PhasesViewProps) {
  const [selectedPhase, setSelectedPhase] = useState<"all" | PhaseId>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "todo" | "done">(
    "all"
  );
  const [ownerFilter, setOwnerFilter] = useState<"all" | OwnerRole>("all");
  const [showAdd, setShowAdd] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newPhase, setNewPhase] = useState<PhaseId>("phase-1");
  const [newWeek, setNewWeek] = useState("Minggu 1");
  const [newOwner, setNewOwner] = useState<OwnerRole>("Marketing/AI");
  const [newChannel, setNewChannel] = useState("SEO");
  const [newPriority, setNewPriority] = useState<PriorityLevel>("Sedang");

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask({
      phaseId: newPhase,
      weekLabel: newWeek.trim() || "Minggu Baru",
      title: newTitle.trim(),
      description: newDesc.trim() || "Tugas tambahan departemen digital marketing.",
      owner: newOwner,
      channel: newChannel.trim() || "Umum",
      priority: newPriority,
    });
    setNewTitle("");
    setNewDesc("");
    setShowAdd(false);
  };

  const visiblePhases =
    selectedPhase === "all"
      ? PHASES
      : PHASES.filter((p) => p.id === selectedPhase);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#4A3525] uppercase">
            Roadmap Eksekusi Rp 0
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
            Program 90 Hari (3 Fase)
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 py-2.5 text-sm font-semibold text-[#F8F6F0] transition-colors hover:bg-[#11261C]"
        >
          {showAdd ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{showAdd ? "Tutup Form" : "Tambah Tugas"}</span>
        </button>
      </div>

      {/* Add Task Panel */}
      {showAdd && (
        <form
          onSubmit={submitTask}
          className="grid gap-4 rounded-2xl border border-[#1B3B2B]/20 bg-white p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Judul tugas
            </label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Contoh: Publikasi studi kasus kebun Cipanas"
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm focus:border-[#1B3B2B] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1B3B2B]">Fase</label>
            <select
              value={newPhase}
              onChange={(e) => setNewPhase(e.target.value as PhaseId)}
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            >
              {PHASES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.code} ({p.timeframe.split(" • ")[0]})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Minggu
            </label>
            <input
              type="text"
              value={newWeek}
              onChange={(e) => setNewWeek(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-[#1B3B2B]">
              Catatan / Deliverable
            </label>
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Hasil akhir yang diharapkan"
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1B3B2B]">PIC</label>
            <select
              value={newOwner}
              onChange={(e) => setNewOwner(e.target.value as OwnerRole)}
              className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
            >
              <option value="Marketing/AI">Marketing/AI</option>
              <option value="Tim Lapangan">Tim Lapangan</option>
              <option value="WA Concierge">WA Concierge</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold text-[#1B3B2B]">
                Kanal
              </label>
              <input
                type="text"
                value={newChannel}
                onChange={(e) => setNewChannel(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1B3B2B]">
                Prioritas
              </label>
              <select
                value={newPriority}
                onChange={(e) =>
                  setNewPriority(e.target.value as PriorityLevel)
                }
                className="mt-1.5 w-full rounded-xl border border-[#1B3B2B]/20 bg-[#F8F6F0]/60 px-3 py-2 text-sm"
              >
                <option value="Tinggi">Tinggi</option>
                <option value="Sedang">Sedang</option>
                <option value="Rendah">Rendah</option>
              </select>
            </div>
          </div>
          <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
            <button
              type="submit"
              className="rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-bold text-[#11261C] hover:bg-[#1EBE5B]"
            >
              Simpan Tugas
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#1B3B2B]/12 bg-white p-3">
        {(
          [
            { id: "all", label: "Semua Fase" },
            ...PHASES.map((p) => ({ id: p.id, label: p.code })),
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedPhase(tab.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedPhase === tab.id
                ? "bg-[#1B3B2B] text-[#F8F6F0]"
                : "text-[#4B5563] hover:bg-[#EFECE3]"
            }`}
          >
            {tab.label}
          </button>
        ))}

        <div className="mx-1 hidden h-5 w-px bg-[#1B3B2B]/15 sm:block" />

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter status tugas"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "todo" | "done")
            }
            className="rounded-lg border border-[#1B3B2B]/15 bg-[#F8F6F0] px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
          >
            <option value="all">Semua Status</option>
            <option value="todo">Belum Selesai</option>
            <option value="done">Sudah Selesai</option>
          </select>

          <select
            aria-label="Filter penanggung jawab"
            value={ownerFilter}
            onChange={(e) =>
              setOwnerFilter(e.target.value as "all" | OwnerRole)
            }
            className="rounded-lg border border-[#1B3B2B]/15 bg-[#F8F6F0] px-2.5 py-1.5 text-xs font-medium text-[#1F2937]"
          >
            <option value="all">Semua PIC</option>
            <option value="Marketing/AI">Marketing/AI</option>
            <option value="Tim Lapangan">Tim Lapangan</option>
            <option value="WA Concierge">WA Concierge</option>
          </select>
        </div>
      </div>

      {/* Phase Cards */}
      <div className="space-y-6">
        {visiblePhases.map((phase) => {
          const allInPhase = tasks.filter((t) => t.phaseId === phase.id);
          const doneInPhase = allInPhase.filter((t) => t.done).length;
          const pct =
            allInPhase.length === 0
              ? 0
              : Math.round((doneInPhase / allInPhase.length) * 100);

          const filtered = allInPhase.filter((t) => {
            if (statusFilter === "todo" && t.done) return false;
            if (statusFilter === "done" && !t.done) return false;
            if (ownerFilter !== "all" && t.owner !== ownerFilter) return false;
            return true;
          });

          return (
            <section
              key={phase.id}
              className="overflow-hidden rounded-2xl border border-[#1B3B2B]/15 bg-white shadow-xs"
            >
              <div className="border-b border-[#1B3B2B]/10 bg-[#EFECE3]/70 p-5 sm:px-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#4A3525]">
                      {phase.code} • {phase.timeframe}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-[#1B3B2B]">
                      {phase.title}
                    </h2>
                    <p className="mt-1 max-w-2xl text-xs text-[#4B5563] sm:text-sm">
                      {phase.goal}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-2xl font-semibold text-[#1B3B2B] tabular-nums">
                      {pct}%
                    </span>
                    <p className="text-xs text-[#4B5563]">
                      {doneInPhase}/{allInPhase.length} selesai
                    </p>
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-[#1B3B2B] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {filtered.length === 0 ? (
                <p className="p-6 text-sm text-[#4B5563]">
                  Tidak ada tugas yang sesuai filter di fase ini.
                </p>
              ) : (
                <ul className="divide-y divide-[#4A3525]/10">
                  {filtered.map((task) => (
                    <li
                      key={task.id}
                      className={`group flex items-start gap-3.5 p-4 transition-colors sm:px-6 ${
                        task.done ? "bg-[#F8F6F0]/60" : "hover:bg-[#F8F6F0]/40"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        aria-label={`Tandai ${task.done ? "belum selesai" : "selesai"}: ${task.title}`}
                        className="-m-1.5 shrink-0 p-2 text-[#1B3B2B]/50 transition-colors hover:text-[#1B3B2B]"
                      >
                        {task.done ? (
                          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                        ) : (
                          <Circle className="h-5 w-5" />
                        )}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-[#4A3525]">
                            {task.weekLabel}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${PRIORITY_STYLE[task.priority]}`}
                          >
                            {task.priority}
                          </span>
                          <span className="rounded-full bg-[#EFECE3] px-2 py-0.5 text-[11px] font-medium text-[#1B3B2B]">
                            {task.channel}
                          </span>
                          <span className="text-[11px] text-[#4B5563]">
                            PIC: {task.owner}
                          </span>
                        </div>
                        <h3
                          className={`mt-1.5 text-sm font-semibold sm:text-[15px] ${
                            task.done
                              ? "text-[#4B5563] line-through"
                              : "text-[#1F2937]"
                          }`}
                        >
                          {task.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {task.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Hapus tugas ${task.title}`}
                        className="shrink-0 rounded-lg p-1.5 text-[#4B5563]/60 opacity-70 transition-colors hover:bg-[#9A3412]/10 hover:text-[#9A3412] sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
