"use client";

import { useRef } from "react";
import type {
  ButtonHTMLAttributes,
  FocusEvent,
  PointerEvent,
} from "react";

export type AuraButtonSize = "small" | "medium" | "large";
export type AuraButtonVariant =
  | "default"
  | "secondary"
  | "tertiary"
  | "error"
  | "warning";

type AuraButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: AuraButtonSize;
  variant?: AuraButtonVariant;
};

export function AuraButton({
  children = "Aura Button",
  className,
  onBlur,
  onFocus,
  onPointerLeave,
  onPointerMove,
  size = "medium",
  type = "button",
  variant = "default",
  ...props
}: AuraButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  function setPointerOffset(
    shadowX: number,
    shadowY: number,
    outlineX: number,
    outlineY: number,
  ) {
    const wrap = wrapRef.current;

    if (!wrap) {
      return;
    }

    wrap.style.setProperty("--aura-button-shadow-x", `${shadowX}em`);
    wrap.style.setProperty("--aura-button-shadow-y", `${shadowY}em`);
    wrap.style.setProperty("--aura-button-outline-x", `${outlineX}em`);
    wrap.style.setProperty("--aura-button-outline-y", `${outlineY}em`);
  }

  function resetPointerOffset() {
    setPointerOffset(0, 0, 0, 0);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") {
      onPointerMove?.(event);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setPointerOffset(x * 0.72, y * 0.48, x * 0.22, y * 0.16);
    onPointerMove?.(event);
  }

  function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
    resetPointerOffset();
    onPointerLeave?.(event);
  }

  function handleFocus(event: FocusEvent<HTMLButtonElement>) {
    resetPointerOffset();
    onFocus?.(event);
  }

  function handleBlur(event: FocusEvent<HTMLButtonElement>) {
    resetPointerOffset();
    onBlur?.(event);
  }

  return (
    <div
      ref={wrapRef}
      className={[
        "aura-button-wrap",
        `aura-button-wrap--${variant}`,
        `aura-button-wrap--${size}`,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        className={["aura-button", className].filter(Boolean).join(" ")}
        onBlur={handleBlur}
        onFocus={handleFocus}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        type={type}
        {...props}
      >
        <span>{children}</span>
      </button>
      <div aria-hidden="true" className="aura-button-shadow" />
    </div>
  );
}
