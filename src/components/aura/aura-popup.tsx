"use client";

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
    typeof children === "string" && title ? `${title}. ${children}` : undefined;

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
}
