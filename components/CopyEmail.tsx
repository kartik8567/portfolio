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
      title="Copy email address"
      className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-4 text-sm font-medium text-fg transition-colors hover:border-faint"
      aria-live="polite"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-muted">
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V6a2 2 0 0 1 2-2h9" />
      </svg>
      {copied ? "Email copied" : email}
    </button>
  );
}
