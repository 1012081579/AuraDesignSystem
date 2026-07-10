export const auraToastUsageCode = `"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle, FiRotateCcw } from "react-icons/fi";
import { AuraButton } from "@/components/aura/aura-button";
import { AuraToast } from "@/components/aura/aura-toast";

export function ToastDemo() {
  const [activeToast, setActiveToast] = useState<"success" | "undo" | null>(
    null,
  );
  const [toastKey, setToastKey] = useState(0);

  useEffect(() => {
    if (!activeToast) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setActiveToast(null);
    }, 5200);

    return () => window.clearTimeout(timeoutId);
  }, [activeToast, toastKey]);

  function showToast(nextToast: "success" | "undo") {
    setToastKey((key) => key + 1);
    setActiveToast(nextToast);
  }

  return (
    <>
      <AuraButton type="button" onClick={() => showToast("success")}>
        Show Toast
      </AuraButton>
      {activeToast === "success" ? (
        <AuraToast
          key={toastKey}
          icon={<FiCheckCircle />}
          open
          tone="success"
          onDismiss={() => setActiveToast(null)}
        >
          Domain added
        </AuraToast>
      ) : null}
      {activeToast === "undo" ? (
        <AuraToast
          key={toastKey}
          action={{ label: "Undo", onClick: () => setActiveToast(null) }}
          icon={<FiRotateCcw />}
          open
          onDismiss={() => setActiveToast(null)}
        >
          Project archived
        </AuraToast>
      ) : null}
    </>
  );
}`;

export const auraToastReactCode = `"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { AuraButton } from "@/components/aura/aura-button";

export type AuraToastTone = "neutral" | "success" | "warning" | "error";

type AuraToastAction = {
  label: string;
  onClick: () => void;
};

type AuraToastProps = HTMLAttributes<HTMLDivElement> & {
  action?: AuraToastAction;
  children: ReactNode;
  dismissLabel?: string;
  icon?: ReactNode;
  onDismiss?: () => void;
  open: boolean;
  tone?: AuraToastTone;
};

export function AuraToast({
  "aria-label": ariaLabel,
  action,
  children,
  className,
  dismissLabel = "Dismiss toast",
  icon,
  onDismiss,
  open,
  tone = "neutral",
  ...props
}: AuraToastProps) {
  if (!open) {
    return null;
  }

  const defaultAriaLabel = typeof children === "string" ? children : undefined;

  return (
    <div aria-atomic="true" aria-live="polite" className="aura-toast-layer">
      <div
        aria-label={ariaLabel ?? defaultAriaLabel}
        className={[
          "aura-toast type-sample type-sample--code",
          "aura-toast--" + tone,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        <div className="aura-toast__body">
          {icon ? (
            <span aria-hidden="true" className="aura-toast__icon">
              {icon}
            </span>
          ) : null}
          <div className="aura-toast__message" role="status">
            {children}
          </div>
        </div>
        <div className="aura-toast__actions">
          {action ? (
            <AuraButton
              size="medium"
              type="button"
              variant="default"
              onClick={action.onClick}
            >
              {action.label}
            </AuraButton>
          ) : null}
          {onDismiss ? (
            <button
              aria-label={dismissLabel}
              className="aura-toast__close"
              type="button"
              onClick={onDismiss}
            >
              <span aria-hidden="true" className="aura-toast__close-mark" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}`;

export const auraToastCssCode = `.aura-toast-layer {
  position: fixed;
  right: 32px;
  bottom: 32px;
  z-index: 74;
  display: flex;
  justify-content: flex-end;
  width: min(520px, calc(100vw - 64px));
  pointer-events: none;
  animation: aura-toast-enter 360ms cubic-bezier(0.2, 1, 0.24, 1);
}

.aura-toast {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  width: min(460px, calc(100vw - 64px));
  min-height: 56px;
  border: 1px solid rgba(236, 236, 236, 0.9);
  border-radius: 999px;
  background: color-mix(in srgb, var(--aura-surface) 88%, white 12%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -1px 0 rgba(0, 0, 0, 0.035),
    0 20px 44px rgba(0, 0, 0, 0.12);
  color: #111111;
  font-family: var(--font-aura-text), "Outfit", system-ui, sans-serif;
  padding: 10px 12px 10px 26px;
}

.aura-toast__body {
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 12px;
}

.aura-toast__icon {
  display: grid;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  color: #60626b;
  place-items: center;
}

.aura-toast--success .aura-toast__icon {
  color: var(--aura-success);
}

.aura-toast--warning .aura-toast__icon {
  color: var(--aura-warning);
}

.aura-toast--error .aura-toast__icon {
  color: var(--aura-danger);
}

.aura-toast__message {
  display: grid;
  gap: 2px;
  min-width: 0;
  color: #111111;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.25;
}

.aura-toast__message strong {
  color: #111111;
  font-size: 17px;
  font-weight: 650;
  line-height: 1.15;
}

.aura-toast__message span {
  color: #3f3f3f;
  font-size: 15px;
  line-height: 1.35;
}

.aura-toast__actions {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 8px;
}

.aura-toast__close {
  display: grid;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #30323a;
  cursor: pointer;
  padding: 0;
  place-items: center;
}

.aura-toast__close-mark {
  position: relative;
  display: block;
  width: 16px;
  height: 16px;
}

.aura-toast__close-mark::before,
.aura-toast__close-mark::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: currentColor;
}

.aura-toast__close-mark::before {
  transform: translate(-50%, -50%) rotate(45deg);
}

.aura-toast__close-mark::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}`;
