"use client";

import { useState } from "react";
import { LinkSimple, Check } from "@phosphor-icons/react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="btn btn-ghost btn-sm w-full justify-start"
      >
        {copied ? (
          <Check size={15} weight="bold" aria-hidden="true" className="text-[var(--lime)]" />
        ) : (
          <LinkSimple size={15} weight="bold" aria-hidden="true" />
        )}
        {copied ? "Enlace copiado" : "Copiar enlace"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Enlace copiado al portapapeles" : ""}
      </span>
    </div>
  );
}
