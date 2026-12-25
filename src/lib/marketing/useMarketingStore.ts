"use client";

import { useCallback, useSyncExternalStore } from "react";
import { createInitialMarketingState, SAMPLE_METRICS } from "./seed";
import type {
  ContentItem,
  ContentStage,
  MarketingState,
  RoadmapTask,
  WeeklyMetric,
} from "./types";

const STORAGE_KEY = "sitopirimba_marketing_os_v1";
const INITIAL_STATE: MarketingState = createInitialMarketingState();

let cachedRaw: string | null = null;
let cachedParsed: MarketingState = INITIAL_STATE;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): MarketingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = INITIAL_STATE;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as MarketingState;
    if (parsed && parsed.version === 1 && Array.isArray(parsed.tasks)) {
      cachedParsed = parsed;
      return cachedParsed;
    }
  } catch {
    // Ignore corrupt or unavailable localStorage
  }
  return INITIAL_STATE;
}

function getServerSnapshot(): MarketingState {
  return INITIAL_STATE;
}

function getHydratedClient(): boolean {
  return true;
}

function getHydratedServer(): boolean {
  return false;
}

function subscribeNoop() {
  return () => {};
}

function stamp(state: MarketingState): MarketingState {
  return { ...state, updatedAt: new Date().toISOString() };
}

export function useMarketingStore() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    getHydratedClient,
    getHydratedServer
  );

  const persist = useCallback(
    (updater: (prev: MarketingState) => MarketingState) => {
      const current = getSnapshot();
      const next = stamp(updater(current));
      try {
        const raw = JSON.stringify(next);
        cachedRaw = raw;
        cachedParsed = next;
        localStorage.setItem(STORAGE_KEY, raw);
      } catch {
        cachedParsed = next;
      }
      emit();
    },
    []
  );

  const toggleTask = useCallback(
    (id: string) =>
      persist((s) => ({
        ...s,
        tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      })),
    [persist]
  );

  const addTask = useCallback(
    (task: Omit<RoadmapTask, "id" | "done">) =>
      persist((s) => ({
        ...s,
        tasks: [...s.tasks, { ...task, id: `t-${Date.now()}`, done: false }],
      })),
    [persist]
  );

  const deleteTask = useCallback(
    (id: string) =>
      persist((s) => ({
        ...s,
        tasks: s.tasks.filter((t) => t.id !== id),
      })),
    [persist]
  );

  const updateContentStage = useCallback(
    (id: string, stage: ContentStage) =>
      persist((s) => ({
        ...s,
        contents: s.contents.map((c) => (c.id === id ? { ...c, stage } : c)),
      })),
    [persist]
  );

  const addContent = useCallback(
    (item: Omit<ContentItem, "id">) =>
      persist((s) => ({
        ...s,
        contents: [{ ...item, id: `c-${Date.now()}` }, ...s.contents],
      })),
    [persist]
  );

  const deleteContent = useCallback(
    (id: string) =>
      persist((s) => ({
        ...s,
        contents: s.contents.filter((c) => c.id !== id),
      })),
    [persist]
  );

  const toggleRhythmDay = useCallback(
    (id: string) =>
      persist((s) => ({
        ...s,
        rhythm: s.rhythm.map((d) => (d.id === id ? { ...d, done: !d.done } : d)),
      })),
    [persist]
  );

  const resetRhythmWeek = useCallback(
    () =>
      persist((s) => ({
        ...s,
        rhythm: s.rhythm.map((d) => ({ ...d, done: false })),
      })),
    [persist]
  );

  const toggleChannelSetup = useCallback(
    (id: string) =>
      persist((s) => ({
        ...s,
        channels: s.channels.map((ch) =>
          ch.id === id ? { ...ch, setupDone: !ch.setupDone } : ch
        ),
      })),
    [persist]
  );

  const addMetric = useCallback(
    (metric: Omit<WeeklyMetric, "id">) =>
      persist((s) => ({
        ...s,
        isSampleMetrics: false,
        metrics: [
          ...s.metrics.filter((m) => !m.id.startsWith("sim-")),
          { ...metric, id: `m-${Date.now()}` },
        ],
      })),
    [persist]
  );

  const updateMetric = useCallback(
    (id: string, patch: Partial<Omit<WeeklyMetric, "id">>) =>
      persist((s) => ({
        ...s,
        isSampleMetrics: false,
        metrics: s.metrics.map((m) => (m.id === id ? { ...m, ...patch } : m)),
      })),
    [persist]
  );

  const deleteMetric = useCallback(
    (id: string) =>
      persist((s) => ({
        ...s,
        metrics: s.metrics.filter((m) => m.id !== id),
      })),
    [persist]
  );

  const loadSampleMetrics = useCallback(
    () =>
      persist((s) => ({
        ...s,
        isSampleMetrics: true,
        metrics: SAMPLE_METRICS.map((m) => ({ ...m })),
      })),
    [persist]
  );

  const clearMetrics = useCallback(
    () =>
      persist((s) => ({
        ...s,
        isSampleMetrics: false,
        metrics: [
          {
            id: `m-${Date.now()}`,
            weekLabel: "Pekan Ini",
            visitors: 0,
            waClicks: 0,
            qualifiedPhotos: 0,
            surveys: 0,
            contracts: 0,
            note: "Masukkan angka aktual dari GA4 & WA Business.",
          },
        ],
      })),
    [persist]
  );

  const exportJson = useCallback(() => {
    const current = getSnapshot();
    const blob = new Blob([JSON.stringify(current, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sitopirimba-marketing-plan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const importJson = useCallback(
    (raw: string): boolean => {
      try {
        const parsed = JSON.parse(raw) as MarketingState;
        if (
          parsed?.version === 1 &&
          Array.isArray(parsed.tasks) &&
          Array.isArray(parsed.contents)
        ) {
          persist(() => parsed);
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    [persist]
  );

  const resetAll = useCallback(() => {
    persist(() => createInitialMarketingState());
  }, [persist]);

  return {
    state,
    hydrated,
    toggleTask,
    addTask,
    deleteTask,
    updateContentStage,
    addContent,
    deleteContent,
    toggleRhythmDay,
    resetRhythmWeek,
    toggleChannelSetup,
    addMetric,
    updateMetric,
    deleteMetric,
    loadSampleMetrics,
    clearMetrics,
    exportJson,
    importJson,
    resetAll,
  };
}
