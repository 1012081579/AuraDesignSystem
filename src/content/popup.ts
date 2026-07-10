export const auraPopupUsageCode = `"use client";

import { useEffect, useState } from "react";
import { AuraButton } from "@/components/aura/aura-button";
import { AuraPopup } from "@/components/aura/aura-popup";

export function PopupDemo() {
  const [open, setOpen] = useState(false);
  const [popupKey, setPopupKey] = useState(0);

  useEffect(() => {
    if (!open) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setOpen(false);
    }, 4200);

    return () => window.clearTimeout(timeoutId);
  }, [open, popupKey]);

  return (
    <>
      <AuraButton
        type="button"
        onClick={() => {
          setPopupKey((key) => key + 1);
          setOpen(true);
        }}
      >
        Show popup
      </AuraButton>
      <AuraPopup key={popupKey} open={open} title="Aura popup">
        Your action has been sent.
      </AuraPopup>
    </>
  );
}`;

export const auraPopupReactCode = `"use client";

import type { HTMLAttributes, ReactNode } from "react";

type AuraPopupProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  open: boolean;
  title?: string;
};

export function AuraPopup({
  "aria-label": ariaLabel,
  children,
  className,
  open,
  style,
  title,
  ...props
}: AuraPopupProps) {
  if (!open) {
    return null;
  }

  const defaultAriaLabel =
    typeof children === "string" && title ? \`\${title}. \${children}\` : undefined;

  return (
    <div className="aura-popup-layer" role="presentation">
      <div className="aura-popup-shell aura-button-wrap aura-button-wrap--default">
        <div
          aria-label={ariaLabel ?? defaultAriaLabel}
          aria-live="polite"
          className={["aura-popup aura-button", className]
            .filter(Boolean)
            .join(" ")}
          role="status"
          style={{
            ...style,
            WebkitBackdropFilter: "blur(18px) saturate(1.18)",
            backdropFilter: "blur(18px) saturate(1.18)",
          }}
          {...props}
        >
          <span className="aura-popup__content">
            {title ? <strong>{title}</strong> : null}
            <em>{children}</em>
          </span>
        </div>
        <div aria-hidden="true" className="aura-button-shadow" />
      </div>
    </div>
  );
}`;

export const auraPopupCssCode = `.aura-popup-layer {
  position: fixed;
  top: 22px;
  right: 0;
  left: 0;
  z-index: 70;
  display: flex;
  justify-content: center;
  padding-inline: 32px;
  pointer-events: none;
  animation: aura-popup-enter 420ms cubic-bezier(0.2, 1, 0.24, 1);
}

.aura-popup-shell {
  --aura-button-glass-low: rgba(255, 255, 255, 0.025);
  --aura-button-glass-high: rgba(255, 255, 255, 0.115);
  --aura-button-outline: rgba(0, 0, 0, 0.28);
  --aura-button-outline-soft: rgba(255, 255, 255, 0.28);
  --aura-button-reflection: rgba(255, 255, 255, 0.34);
  --aura-button-shadow-tone: rgba(0, 0, 0, 0.15);
  --aura-button-shadow-tone-soft: rgba(0, 0, 0, 0.045);
  font-size: 16px;
}

.aura-popup.aura-button {
  display: block;
  width: min(420px, calc(100vw - 64px));
  cursor: default;
  -webkit-backdrop-filter: blur(18px) saturate(1.18);
  backdrop-filter: blur(18px) saturate(1.18);
}

.aura-popup.aura-button:hover,
.aura-popup.aura-button:active,
.aura-popup.aura-button:focus-visible {
  -webkit-backdrop-filter: blur(18px) saturate(1.18);
  backdrop-filter: blur(18px) saturate(1.18);
}

.aura-popup.aura-button .aura-popup__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 0.95em 1.35em;
}

.aura-popup__content strong,
.aura-popup__content em {
  position: relative;
  z-index: 4;
}

.aura-popup__content strong {
  flex: 0 0 auto;
  font-size: 0.95em;
  font-weight: 650;
}

.aura-popup__content em {
  color: color-mix(in srgb, var(--aura-button-text) 72%, transparent);
  font-size: 0.88em;
  font-style: normal;
}

@keyframes aura-popup-enter {
  from {
    transform: translateY(-18px) scale(0.985);
  }

  58% {
    transform: translateY(2px) scale(1.006);
  }

  to {
    transform: translateY(0) scale(1);
  }
}`;
