"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AuraButton } from "@/components/aura/aura-button";

type CodeModalProps = {
  code: string;
  label?: string;
  language?: string;
  triggerLabel?: string;
};

export function CodeModal({
  code,
  label = "Code",
  language = "tsx",
  triggerLabel = "Show code",
}: CodeModalProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const titleId = useId();
  const copiedTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    return () => {
      if (copiedTimeoutRef.current !== null) {
        window.clearTimeout(copiedTimeoutRef.current);
      }
    };
  }, []);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);

    if (copiedTimeoutRef.current !== null) {
      window.clearTimeout(copiedTimeoutRef.current);
    }

    copiedTimeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      copiedTimeoutRef.current = null;
    }, 1400);
  }

  return (
    <>
      <AuraButton
        size="medium"
        variant="default"
        type="button"
        onClick={() => setOpen(true)}
      >
        {triggerLabel}
      </AuraButton>
      {open ? (
        <div className="code-modal" role="presentation">
          <button
            aria-label="Close code dialog"
            className="code-modal__backdrop"
            type="button"
            onClick={() => setOpen(false)}
          />
          <section
            aria-labelledby={titleId}
            aria-modal="true"
            className="code-modal__panel"
            role="dialog"
          >
            <div className="code-modal__bar">
              <div>
                <h2 id={titleId}>{label}</h2>
                <span>{language}</span>
              </div>
              <div className="code-modal__actions">
                <AuraButton
                  size="medium"
                  variant="default"
                  type="button"
                  onClick={copyCode}
                >
                  {copied ? "Copied" : "Copy"}
                </AuraButton>
                <AuraButton
                  size="medium"
                  variant="default"
                  type="button"
                  onClick={() => setOpen(false)}
                >
                  Close
                </AuraButton>
              </div>
            </div>
            <pre className="code-modal__pre">
              <code>{code}</code>
            </pre>
          </section>
        </div>
      ) : null}
    </>
  );
}
