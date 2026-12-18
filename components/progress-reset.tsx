"use client";

import { useProgress } from "@/components/progress-provider";

export function ProgressReset() {
  const { reset, revised } = useProgress();
  if (revised.length === 0) return null;

  return (
    <button
      type="button"
      onClick={reset}
      className="pressable border-[3px] border-ink bg-white px-3 py-1 text-xs font-extrabold uppercase shadow-[3px_3px_0_#111]"
    >
      Reset progress
    </button>
  );
}
