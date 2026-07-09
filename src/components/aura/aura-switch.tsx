"use client";

import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";

export type AuraSwitchItem = {
  label: string;
  value: string;
  disabled?: boolean;
  tooltip?: string;
};

export type AuraSwitchSize = "small" | "medium" | "large";

type AuraSwitchProps = {
  ariaLabel: string;
  className?: string;
  defaultValue?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  items: AuraSwitchItem[];
  onValueChange?: (value: string) => void;
  size?: AuraSwitchSize;
  value?: string;
};

export function AuraSwitch({
  ariaLabel,
  className,
  defaultValue,
  disabled = false,
  fullWidth = false,
  items,
  onValueChange,
  size = "medium",
  value,
}: AuraSwitchProps) {
  const switchRef = useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? items[0]?.value ?? "",
  );
  const [motionPulse, setMotionPulse] = useState(0);
  const selectedValue = value ?? internalValue;
  const selectedIndex = Math.max(
    items.findIndex((item) => item.value === selectedValue),
    0,
  );
  const switchStyle = {
    "--aura-switch-count": items.length,
    "--aura-switch-gap-count": Math.max(items.length - 1, 0),
    "--aura-switch-index": selectedIndex,
  } as CSSProperties;

  function setPointerOffset(
    shadowX: number,
    shadowY: number,
    outlineX: number,
    outlineY: number,
  ) {
    const root = switchRef.current;

    if (!root) {
      return;
    }

    root.style.setProperty("--aura-button-shadow-x", `${shadowX}em`);
    root.style.setProperty("--aura-button-shadow-y", `${shadowY}em`);
    root.style.setProperty("--aura-button-outline-x", `${outlineX}em`);
    root.style.setProperty("--aura-button-outline-y", `${outlineY}em`);
  }

  function setVisualHover(isHovered: boolean) {
    const root = switchRef.current;

    if (!root) {
      return;
    }

    if (isHovered) {
      root.dataset.hovered = "true";
    } else {
      delete root.dataset.hovered;
    }
  }

  function resetPointerOffset() {
    setPointerOffset(0, 0, 0, 0);
    setVisualHover(false);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (disabled) {
      return;
    }

    if (event.pointerType === "touch") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setPointerOffset(x * 0.72, y * 0.48, x * 0.22, y * 0.16);
    setVisualHover(true);
  }

  function handlePointerLeave() {
    resetPointerOffset();
  }

  function handleFocus() {
    resetPointerOffset();
  }

  function handleBlur() {
    resetPointerOffset();
  }

  function selectValue(nextValue: string, itemDisabled?: boolean) {
    if (disabled || itemDisabled || nextValue === selectedValue) {
      return;
    }

    resetPointerOffset();

    if (value === undefined) {
      setInternalValue(nextValue);
    }

    setMotionPulse((current) => current + 1);
    onValueChange?.(nextValue);
  }

  return (
    <div
      aria-label={ariaLabel}
      aria-disabled={disabled ? true : undefined}
      className={[
        "aura-switch",
        `aura-switch--${size}`,
        fullWidth ? "aura-switch--full-width" : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-disabled={disabled ? "true" : undefined}
      data-motion={
        motionPulse === 0 ? undefined : motionPulse % 2 === 0 ? "even" : "odd"
      }
      ref={switchRef}
      role="group"
      style={switchStyle}
    >
      <div aria-hidden="true" className="aura-switch__thumb-shadow" />
      <div aria-hidden="true" className="aura-switch__thumb" />
      {items.map((item) => {
        const selected = item.value === selectedValue;
        const itemDisabled = disabled || item.disabled;

        return (
          <button
            aria-pressed={selected}
            className="aura-switch__item"
            data-selected={selected ? "true" : undefined}
            disabled={itemDisabled}
            key={item.value}
            onBlur={handleBlur}
            onClick={() => selectValue(item.value, itemDisabled)}
            onFocus={handleFocus}
            onPointerLeave={handlePointerLeave}
            onPointerMove={(event) => {
              if (selected && !itemDisabled) {
                handlePointerMove(event);
              } else {
                resetPointerOffset();
              }
            }}
            type="button"
          >
            <span className="aura-switch__label">{item.label}</span>
            {item.tooltip ? (
              <span
                aria-hidden="true"
                className="aura-switch__tooltip"
                role="tooltip"
              >
                {item.tooltip}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
