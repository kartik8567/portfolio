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
      className="inline-flex h-9 items-center rounded-md border border-line px-3.5 text-sm font-medium text-fg transition-colors hover:bg-soft"
      aria-live="polite"
    >
      {copied ? "Email copied" : email}
    </button>
  );
}
