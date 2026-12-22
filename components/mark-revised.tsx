"use client";

import { topicId, useProgress } from "@/components/progress-provider";

export function MarkRevised({
  sectionSlug,
  topicSlug,
}: {
  sectionSlug: string;
  topicSlug: string;
}) {
  const { isRevised, toggleRevised } = useProgress();
  const id = topicId(sectionSlug, topicSlug);
  const done = isRevised(id);

  return (
    <button
      type="button"
      onClick={() => toggleRevised(id)}
      className={`touch-target pressable w-full border-[3px] border-ink px-4 py-2.5 font-extrabold uppercase shadow-[4px_4px_0_#111] sm:w-auto ${
        done ? "bg-lime" : "bg-white"
      }`}
    >
      {done ? "Revised ✓" : "Mark revised"}
    </button>
  );
}
