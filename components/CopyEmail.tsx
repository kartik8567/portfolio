"use client";

import { useState } from "react";

// Copies the address, and falls back to a mailto link if the clipboard is blocked.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-10 items-center rounded-lg border border-line bg-soft/60 px-4 text-sm font-medium text-fg transition-colors hover:border-accent/40 hover:text-accent"
      aria-live="polite"
    >
      {copied ? "Email copied" : email}
    </button>
  );
}
