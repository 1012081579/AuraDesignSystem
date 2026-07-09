"use client";

import { useState } from "react";
import { AuraButton } from "@/components/aura/aura-button";

type CodeDisclosureProps = {
  code: string;
  defaultOpen?: boolean;
  label?: string;
  language?: string;
};

export function CodeDisclosure({
  code,
  defaultOpen = false,
  label = "Code",
  language = "tsx",
}: CodeDisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="code-disclosure">
      <div className="code-disclosure__bar">
        <div>
          <span className="code-disclosure__label">{label}</span>
          <span className="code-disclosure__language">{language}</span>
        </div>
        <div className="code-disclosure__actions">
          <AuraButton
            type="button"
            size="medium"
            variant="default"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "Hide code" : "Show code"}
          </AuraButton>
          <AuraButton
            type="button"
            size="medium"
            variant="default"
            onClick={copyCode}
          >
            {copied ? "Copied" : "Copy"}
          </AuraButton>
        </div>
      </div>
      {open ? (
        <pre className="code-disclosure__pre">
          <code>{code}</code>
        </pre>
      ) : null}
    </div>
  );
}
