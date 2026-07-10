"use client";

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
          `aura-toast--${tone}`,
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
}
