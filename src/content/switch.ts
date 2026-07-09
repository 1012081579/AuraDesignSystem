export const switchPreviewItems = [
  { label: "Source", value: "source" },
  { label: "Source", value: "source-alt" },
];

export const switchExampleItems = [
  { label: "Source", value: "source" },
  { label: "Output", value: "output" },
];

export const switchUsageItems = [
  { label: "Source", value: "source" },
  { label: "Preview", value: "preview" },
];

export const switchDisabledItems = [
  { label: "Source", value: "source" },
  { label: "Output", value: "output" },
];

export const switchTooltipItems = [
  {
    label: "Source",
    tooltip: "View implementation source.",
    value: "source",
  },
  {
    label: "Output",
    tooltip: "View rendered output.",
    value: "output",
  },
];

export const auraSwitchUsageCode = `const switchItems = [
  { label: "Source", value: "source" },
  { label: "Preview", value: "preview" },
];

export function ViewModeSwitch() {
  return (
    <AuraSwitch
      ariaLabel="View mode"
      defaultValue="source"
      items={switchItems}
    />
  );
}`;

export const auraSwitchDisabledCode = `const switchItems = [
  { label: "Source", value: "source" },
  { label: "Output", value: "output" },
];

export function DisabledSwitch() {
  return (
    <AuraSwitch
      ariaLabel="Disabled view mode"
      defaultValue="source"
      disabled
      items={switchItems}
    />
  );
}`;

export const auraSwitchSizesCode = `const switchItems = [
  { label: "Source", value: "source" },
  { label: "Output", value: "output" },
];

export function SwitchSizes() {
  return (
    <div className="switch-size-stack">
      <AuraSwitch
        ariaLabel="Small switch"
        defaultValue="source"
        items={switchItems}
        size="small"
      />
      <AuraSwitch
        ariaLabel="Medium switch"
        defaultValue="source"
        items={switchItems}
      />
      <AuraSwitch
        ariaLabel="Large switch"
        defaultValue="source"
        items={switchItems}
        size="large"
      />
    </div>
  );
}`;

export const auraSwitchFullWidthCode = `const switchItems = [
  { label: "Source", value: "source" },
  { label: "Output", value: "output" },
];

export function FullWidthSwitch() {
  return (
    <AuraSwitch
      ariaLabel="Full width view mode"
      defaultValue="source"
      fullWidth
      items={switchItems}
    />
  );
}`;

export const auraSwitchTooltipCode = `const switchItems = [
  {
    label: "Source",
    tooltip: "View implementation source.",
    value: "source",
  },
  {
    label: "Output",
    tooltip: "View rendered output.",
    value: "output",
  },
];

export function TooltipSwitch() {
  return (
    <AuraSwitch
      ariaLabel="Tooltip view mode"
      defaultValue="source"
      items={switchItems}
    />
  );
}`;

export const auraSwitchReactCode = `"use client";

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

    root.style.setProperty("--aura-button-shadow-x", \`\${shadowX}em\`);
    root.style.setProperty("--aura-button-shadow-y", \`\${shadowY}em\`);
    root.style.setProperty("--aura-button-outline-x", \`\${outlineX}em\`);
    root.style.setProperty("--aura-button-outline-y", \`\${outlineY}em\`);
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
        \`aura-switch--\${size}\`,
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
}`;

export const auraSwitchCssCode = `.aura-switch {
  --aura-switch-gap: 6px;
  --aura-switch-padding: 7px;
  --aura-switch-option-width: 116px;
  --aura-switch-thumb-width: var(--aura-switch-option-width);
  --aura-switch-thumb-step: calc(
    var(--aura-switch-thumb-width) + var(--aura-switch-gap)
  );
  --aura-button-hover-time: 400ms;
  --aura-button-hover-ease: cubic-bezier(0.25, 1, 0.5, 1);
  --aura-button-outline-x: 0em;
  --aura-button-outline-y: 0em;
  --aura-button-shadow-x: 0em;
  --aura-button-shadow-y: 0em;
  --aura-button-glass-low: rgba(255, 255, 255, 0.05);
  --aura-button-glass-high: rgba(255, 255, 255, 0.2);
  --aura-button-outline: rgba(0, 0, 0, 0.5);
  --aura-button-outline-soft: rgba(255, 255, 255, 0.2);
  --aura-button-reflection: rgba(255, 255, 255, 0.5);
  --aura-button-reflection-rest-position: 0% 50%;
  --aura-button-reflection-hover-position: 25% 50%;
  --aura-button-reflection-active-position: 50% 15%;
  --aura-button-reflection-active-angle: -15deg;
  --aura-button-shadow-tone: rgba(0, 0, 0, 0.2);
  --aura-button-shadow-tone-soft: rgba(0, 0, 0, 0.1);
  position: relative;
  isolation: isolate;
  display: inline-grid;
  grid-template-columns: repeat(
    var(--aura-switch-count),
    var(--aura-switch-option-width)
  );
  gap: var(--aura-switch-gap);
  min-height: 58px;
  border: 1px solid var(--aura-frame-border);
  border-radius: 999px;
  background: var(--aura-frame-bg-muted);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.82),
    inset 0 -1px 0 rgba(0, 0, 0, 0.035),
    0 16px 36px rgba(0, 0, 0, 0.06);
  padding: var(--aura-switch-padding);
}

.aura-switch--small {
  --aura-switch-gap: 5px;
  --aura-switch-padding: 5px;
  --aura-switch-option-width: 92px;
  min-height: 46px;
}

.aura-switch--large {
  --aura-switch-gap: 7px;
  --aura-switch-padding: 8px;
  --aura-switch-option-width: 132px;
  min-height: 66px;
}

.aura-switch--full-width {
  --aura-switch-gap-total: calc(
    var(--aura-switch-gap) * var(--aura-switch-gap-count)
  );
  --aura-switch-track-inset: calc(var(--aura-switch-padding) * 2);
  --aura-switch-thumb-width: calc(
    (
        100% - var(--aura-switch-track-inset) -
          var(--aura-switch-gap-total)
      ) / var(--aura-switch-count)
  );
  --aura-switch-thumb-step: calc(
    var(--aura-switch-thumb-width) + var(--aura-switch-gap)
  );
  width: 100%;
  grid-template-columns: repeat(var(--aura-switch-count), minmax(0, 1fr));
}

.aura-switch[data-disabled="true"] {
  opacity: 0.56;
}

.aura-switch__thumb-shadow {
  --shadow-cuttoff-fix: 2em;
  position: absolute;
  z-index: 0;
  top: calc(var(--aura-switch-padding) - var(--shadow-cuttoff-fix) / 2);
  bottom: calc(var(--aura-switch-padding) - var(--shadow-cuttoff-fix) / 2);
  left: calc(var(--aura-switch-padding) - var(--shadow-cuttoff-fix) / 2);
  width: calc(var(--aura-switch-thumb-width) + var(--shadow-cuttoff-fix));
  overflow: visible;
  filter: blur(clamp(2px, 0.125em, 12px));
  pointer-events: none;
  transform: translate3d(
    calc(
      var(--aura-switch-index) * var(--aura-switch-thumb-step)
    ),
    0,
    0
  );
  translate: var(--aura-button-shadow-x) var(--aura-button-shadow-y);
  transition:
    left 520ms cubic-bezier(0.25, 1, 0.5, 1),
    filter var(--aura-button-hover-time) var(--aura-button-hover-ease),
    transform 520ms cubic-bezier(0.25, 1, 0.5, 1),
    translate 160ms ease-out;
}

.aura-switch--full-width .aura-switch__thumb-shadow {
  left: calc(
    var(--aura-switch-padding) - var(--shadow-cuttoff-fix) / 2 +
      var(--aura-switch-index) * var(--aura-switch-thumb-step)
  );
  transform: translate3d(0, 0, 0);
}

.aura-switch__thumb-shadow::after {
  content: "";
  position: absolute;
  z-index: 0;
  width: calc(100% - var(--shadow-cuttoff-fix) - 0.25em);
  height: calc(100% - var(--shadow-cuttoff-fix) - 0.25em);
  top: calc(var(--shadow-cuttoff-fix) - 0.5em);
  left: calc(var(--shadow-cuttoff-fix) - 0.875em);
  border-radius: 999px;
  background: linear-gradient(
    180deg,
    var(--aura-button-shadow-tone),
    var(--aura-button-shadow-tone-soft)
  );
  padding: 0.125em;
  box-sizing: border-box;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 1;
  overflow: visible;
  transition: all var(--aura-button-hover-time) var(--aura-button-hover-ease);
}

.aura-switch__thumb {
  --border-width: 1px;
  position: absolute;
  z-index: 1;
  top: var(--aura-switch-padding);
  bottom: var(--aura-switch-padding);
  left: var(--aura-switch-padding);
  width: var(--aura-switch-thumb-width);
  overflow: hidden;
  border-radius: 999px;
  background: linear-gradient(
    -75deg,
    var(--aura-button-glass-low),
    var(--aura-button-glass-high),
    var(--aura-button-glass-low)
  );
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.25em 0.125em -0.125em rgba(0, 0, 0, 0.2),
    0 0 0.1em 0.25em inset rgba(255, 255, 255, 0.2),
    0 0 0 0 rgba(255, 255, 255, 1);
  box-sizing: border-box;
  backdrop-filter: blur(clamp(1px, 0.125em, 4px));
  pointer-events: none;
  scale: 1;
  transform: translate3d(
    calc(
      var(--aura-switch-index) * var(--aura-switch-thumb-step)
    ),
    0,
    0
  );
  transition:
    left 520ms cubic-bezier(0.25, 1, 0.5, 1),
    transform 520ms cubic-bezier(0.25, 1, 0.5, 1),
    scale var(--aura-button-hover-time) var(--aura-button-hover-ease),
    box-shadow var(--aura-button-hover-time) var(--aura-button-hover-ease),
    backdrop-filter var(--aura-button-hover-time) var(--aura-button-hover-ease),
    filter var(--aura-button-hover-time) var(--aura-button-hover-ease);
}

.aura-switch--full-width .aura-switch__thumb {
  left: calc(
    var(--aura-switch-padding) + var(--aura-switch-index) *
      var(--aura-switch-thumb-step)
  );
  transform: translate3d(0, 0, 0);
}

.aura-switch__thumb::before,
.aura-switch__thumb::after {
  content: "";
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
}

.aura-switch__thumb::before {
  z-index: 1;
  inset: calc(0% - var(--border-width) / 2);
  background:
    conic-gradient(
      from var(--aura-button-angle-1) at 50% 50%,
      var(--aura-button-outline),
      rgba(0, 0, 0, 0) 5% 40%,
      var(--aura-button-outline) 50%,
      rgba(0, 0, 0, 0) 60% 95%,
      var(--aura-button-outline)
    ),
    linear-gradient(
      180deg,
      var(--aura-button-outline-soft),
      var(--aura-button-outline-soft)
    );
  padding: var(--border-width);
  box-shadow: inset 0 0 0 calc(var(--border-width) / 2)
    rgba(255, 255, 255, 0.5);
  box-sizing: border-box;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  translate: var(--aura-button-outline-x) var(--aura-button-outline-y);
  transition:
    all var(--aura-button-hover-time) var(--aura-button-hover-ease),
    translate 160ms ease-out,
    --aura-button-angle-1 500ms ease;
}

.aura-switch__thumb::after {
  z-index: 2;
  inset: 1px;
  background:
    linear-gradient(
      var(--aura-button-angle-2),
      rgba(255, 255, 255, 0) 0%,
      var(--aura-button-reflection) 40% 50%,
      rgba(255, 255, 255, 0) 55%
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.18), transparent 58%);
  background-position: var(--aura-button-reflection-rest-position);
  background-repeat: no-repeat;
  background-size: 200% 200%;
  mix-blend-mode: screen;
  transition:
    background-position calc(var(--aura-button-hover-time) * 1.25)
      var(--aura-button-hover-ease),
    --aura-button-angle-2 calc(var(--aura-button-hover-time) * 1.25)
      var(--aura-button-hover-ease);
}

.aura-switch[data-motion="odd"] .aura-switch__thumb {
  animation: aura-switch-jelly-odd 460ms cubic-bezier(0.25, 1, 0.5, 1);
}

.aura-switch[data-motion="even"] .aura-switch__thumb {
  animation: aura-switch-jelly-even 460ms cubic-bezier(0.25, 1, 0.5, 1);
}

.aura-switch__item {
  all: unset;
  position: relative;
  z-index: 2;
  display: grid;
  min-height: 44px;
  min-width: var(--aura-switch-option-width);
  border-radius: 999px;
  color: #8a8a8a;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
  place-items: center;
  text-align: center;
  transition: color 240ms ease;
}

.aura-switch__item[data-selected="true"] {
  color: #111111;
}

.aura-switch--small .aura-switch__item {
  min-height: 36px;
  font-size: 13px;
}

.aura-switch--large .aura-switch__item {
  min-height: 50px;
  font-size: 18px;
}

.aura-switch--full-width .aura-switch__item {
  min-width: 0;
}

.aura-switch__item:not(:disabled):hover {
  color: #4d4d4d;
}

.aura-switch__item[data-selected="true"]:not(:disabled):hover {
  color: #111111;
}

.aura-switch[data-hovered="true"] .aura-switch__thumb,
.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):hover)
  .aura-switch__thumb {
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.15em 0.05em -0.1em rgba(0, 0, 0, 0.25),
    0 0 0.05em 0.1em inset rgba(255, 255, 255, 0.5),
    0 0 0 0 rgba(255, 255, 255, 1);
  scale: 0.975;
  backdrop-filter: blur(0.01em);
}

.aura-switch[data-hovered="true"] .aura-switch__thumb::before,
.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):hover)
  .aura-switch__thumb::before {
  --aura-button-angle-1: -125deg;
}

.aura-switch[data-hovered="true"] .aura-switch__thumb::after,
.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):hover)
  .aura-switch__thumb::after {
  background-position: var(--aura-button-reflection-hover-position);
}

.aura-switch[data-hovered="true"] .aura-switch__thumb-shadow,
.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):hover)
  .aura-switch__thumb-shadow {
  filter: blur(clamp(2px, 0.0625em, 6px));
}

.aura-switch[data-hovered="true"] .aura-switch__thumb-shadow::after,
.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):hover)
  .aura-switch__thumb-shadow::after {
  top: calc(var(--shadow-cuttoff-fix) - 0.875em);
}

.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):active)
  .aura-switch__thumb {
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.125em 0.125em -0.125em rgba(0, 0, 0, 0.2),
    0 0 0.1em 0.25em inset rgba(255, 255, 255, 0.2),
    0 0.225em 0.05em 0 rgba(0, 0, 0, 0.05),
    0 0.25em 0 0 rgba(255, 255, 255, 0.75),
    inset 0 0.25em 0.05em 0 rgba(0, 0, 0, 0.15);
}

.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):active)
  .aura-switch__thumb::before {
  --aura-button-angle-1: -75deg;
}

.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):active)
  .aura-switch__thumb::after {
  --aura-button-angle-2: var(--aura-button-reflection-active-angle);
  background-position: var(--aura-button-reflection-active-position);
}

.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):active)
  .aura-switch__thumb-shadow {
  filter: blur(clamp(2px, 0.125em, 12px));
}

.aura-switch:has(.aura-switch__item[data-selected="true"]:not(:disabled):active)
  .aura-switch__thumb-shadow::after {
  top: calc(var(--shadow-cuttoff-fix) - 0.5em);
  opacity: 0.75;
}

.aura-switch__item:focus-visible {
  outline: 2px solid var(--aura-focus);
  outline-offset: 6px;
}

.aura-switch:has(.aura-switch__item:focus-visible) {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.82),
    inset 0 -1px 0 rgba(0, 0, 0, 0.035),
    0 16px 36px rgba(0, 0, 0, 0.06),
    0 0 0 3px rgba(54, 83, 248, 0.16);
}

.aura-switch__item:disabled {
  cursor: not-allowed;
  opacity: 0.46;
}

.aura-switch__label {
  position: relative;
  z-index: 1;
}

.aura-switch__tooltip {
  position: absolute;
  z-index: 8;
  left: 50%;
  bottom: calc(100% + 12px);
  width: max-content;
  max-width: 220px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  background: rgba(20, 20, 20, 0.88);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    0 14px 30px rgba(0, 0, 0, 0.18);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  opacity: 0;
  padding: 8px 11px;
  pointer-events: none;
  transform: translate3d(-50%, 4px, 0) scale(0.98);
  transition:
    opacity 180ms ease,
    transform 180ms ease;
  white-space: nowrap;
}

.aura-switch__item:not(:disabled):hover .aura-switch__tooltip,
.aura-switch[data-hovered="true"]
  .aura-switch__item[data-selected="true"]
  .aura-switch__tooltip,
.aura-switch__item:focus-visible .aura-switch__tooltip {
  opacity: 1;
  transform: translate3d(-50%, 0, 0) scale(1);
}

@keyframes aura-switch-jelly-odd {
  0% {
    scale: 1 1;
  }

  48% {
    scale: 1.045 0.965;
  }

  100% {
    scale: 1 1;
  }
}

@keyframes aura-switch-jelly-even {
  0% {
    scale: 1 1;
  }

  48% {
    scale: 1.045 0.965;
  }

  100% {
    scale: 1 1;
  }
}`;
