"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "apexreact-progress";
const CHANGE_EVENT = "apexreact-progress-change";

type ProgressContextValue = {
  revised: string[];
  isRevised: (id: string) => boolean;
  toggleRevised: (id: string) => void;
  reset: () => void;
  ready: boolean;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function topicId(sectionSlug: string, topicSlug: string) {
  return `${sectionSlug}/${topicSlug}`;
}

function readRevised(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeRevised(next: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const revised = useMemo(() => {
    try {
      return JSON.parse(raw) as string[];
    } catch {
      return [];
    }
  }, [raw]);

  const isRevised = useCallback(
    (id: string) => revised.includes(id),
    [revised],
  );

  const toggleRevised = useCallback((id: string) => {
    const current = readRevised();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeRevised(next);
  }, []);

  const reset = useCallback(() => writeRevised([]), []);

  const value = useMemo(
    () => ({ revised, isRevised, toggleRevised, reset, ready: true }),
    [revised, isRevised, toggleRevised, reset],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used inside ProgressProvider");
  }
  return context;
}
