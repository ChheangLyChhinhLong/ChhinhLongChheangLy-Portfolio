"use client";

import { useState } from "react";
import { BiCheck, BiCopy } from "react-icons/bi";

export default function CodeSnippet({
  code,
  filename,
  language,
}: {
  code: string;
  filename?: string | null;
  language?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  async function copyCode() {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      setCopied(false);
      setCopyError(
        error instanceof Error ? "Clipboard access was denied." : "Could not copy this code.",
      );
    }
  }

  return (
    <figure className="atlas-code-block">
      <figcaption className="flex items-center justify-between border-b border-white/15 px-4 py-3 atlas-mono text-[10px] text-white/65">
        <span>{filename || language || "Code"}</span>
        {copyError ? <span role="status" className="text-[var(--atlas-coral)]">{copyError}</span> : null}
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex min-h-8 items-center gap-2 text-white transition hover:text-[var(--atlas-citron)]"
          aria-label={copied ? "Code copied" : "Copy code"}
        >
          {copied ? <BiCheck /> : <BiCopy />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre><code>{code}</code></pre>
    </figure>
  );
}
