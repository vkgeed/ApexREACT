"use client";

import { useState } from "react";

export function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        className="touch-target pressable absolute right-2 top-2 border-[3px] border-yellow bg-pink px-2.5 py-1.5 text-xs font-extrabold uppercase text-ink shadow-[3px_3px_0_#ffe14a] sm:right-3 sm:top-3"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="code-block pt-11 sm:pt-12">{code}</pre>
    </div>
  );
}
