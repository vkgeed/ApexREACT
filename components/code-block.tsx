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
        className="pressable absolute right-3 top-3 border-[3px] border-yellow bg-pink px-2 py-1 text-xs font-extrabold uppercase text-ink shadow-[3px_3px_0_#ffe14a]"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="code-block pt-12">{code}</pre>
    </div>
  );
}
