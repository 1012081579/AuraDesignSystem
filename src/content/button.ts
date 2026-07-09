import type {
  AuraButtonSize,
  AuraButtonVariant,
} from "@/components/aura/aura-button";

export type ButtonVariantExample = {
  label: string;
  variant: AuraButtonVariant;
};

export type ButtonSizeExample = {
  label: string;
  size: AuraButtonSize;
};

export const buttonVariants: ButtonVariantExample[] = [
  { label: "Default", variant: "default" },
  { label: "Secondary", variant: "secondary" },
  { label: "Tertiary", variant: "tertiary" },
  { label: "Error", variant: "error" },
  { label: "Warning", variant: "warning" },
];

export const buttonSizes: ButtonSizeExample[] = [
  { label: "Small", size: "small" },
  { label: "Medium", size: "medium" },
  { label: "Large", size: "large" },
];

export const auraButtonReactCode = `"use client";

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

    wrap.style.setProperty("--aura-button-shadow-x", \`\${shadowX}em\`);
    wrap.style.setProperty("--aura-button-shadow-y", \`\${shadowY}em\`);
    wrap.style.setProperty("--aura-button-outline-x", \`\${outlineX}em\`);
    wrap.style.setProperty("--aura-button-outline-y", \`\${outlineY}em\`);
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
        \`aura-button-wrap--\${variant}\`,
        \`aura-button-wrap--\${size}\`,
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
}`;

export const auraButtonUsageCode = `export function ButtonComparison() {
  return (
    <div className="button-comparison">
      <AuraButton size="small" variant="default">Upload</AuraButton>
      <AuraButton size="medium" variant="secondary">Upload</AuraButton>
      <AuraButton size="large" variant="tertiary">Upload</AuraButton>
      <AuraButton size="medium" variant="error">Delete</AuraButton>
      <AuraButton size="medium" variant="warning">Archive</AuraButton>
    </div>
  );
}`;

export const sourceButtonHtmlCode = `<!-- From Uiverse.io by shokat_2650 -->
<div class="button-wrap">
  <button>
    <span>Generate</span>
  </button>
  <div class="button-shadow"></div>
</div>

<svg
  xmlns="http://www.w3.org/2000/svg"
  height="100%"
  width="100%"
  style="position: absolute; width: 100%; height: 100%; z-index: 0;"
>
  <defs>
    <pattern
      patternUnits="userSpaceOnUse"
      height="30"
      width="30"
      id="dottedGrid"
    >
      <circle fill="rgba(0,0,0,0.15)" r="1" cy="2" cx="2"></circle>
    </pattern>
  </defs>
  <rect fill="url(#dottedGrid)" height="100%" width="100%"></rect>
</svg>`;

export const sourceButtonCssCode = `/* From Uiverse.io by shokat_2650 */
@property --angle-1 {
  syntax: "<angle>";
  inherits: false;
  initial-value: -75deg;
}

@property --angle-2 {
  syntax: "<angle>";
  inherits: false;
  initial-value: -45deg;
}

:root {
  --global--size: clamp(2rem, 4vw, 5rem);
  --anim--hover-time: 400ms;
  --anim--hover-ease: cubic-bezier(0.25, 1, 0.5, 1);
}

.button-wrap {
  position: relative;
  z-index: 2;
  border-radius: 999vw;
  background: transparent;
  pointer-events: none;
  transition: all var(--anim--hover-time) var(--anim--hover-ease);
}

.button-shadow {
  --shadow-cuttoff-fix: 2em;
  position: absolute;
  width: calc(100% + var(--shadow-cuttoff-fix));
  height: calc(100% + var(--shadow-cuttoff-fix));
  top: calc(0% - var(--shadow-cuttoff-fix) / 2);
  left: calc(0% - var(--shadow-cuttoff-fix) / 2);
  filter: blur(clamp(2px, 0.125em, 12px));
  overflow: visible;
  pointer-events: none;
}

.button-shadow::after {
  content: "";
  position: absolute;
  z-index: 0;
  inset: 0;
  border-radius: 999vw;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.1));
  width: calc(100% - var(--shadow-cuttoff-fix) - 0.25em);
  height: calc(100% - var(--shadow-cuttoff-fix) - 0.25em);
  top: calc(var(--shadow-cuttoff-fix) - 0.5em);
  left: calc(var(--shadow-cuttoff-fix) - 0.875em);
  padding: 0.125em;
  box-sizing: border-box;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  transition: all var(--anim--hover-time) var(--anim--hover-ease);
  overflow: visible;
  opacity: 1;
}

button {
  --border-width: clamp(1px, 0.0625em, 4px);
  all: unset;
  cursor: pointer;
  position: relative;
  pointer-events: auto;
  z-index: 3;
  background: linear-gradient(
    -75deg,
    rgba(255, 255, 255, 0.05),
    rgba(255, 255, 255, 0.2),
    rgba(255, 255, 255, 0.05)
  );
  border-radius: 999vw;
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.25em 0.125em -0.125em rgba(0, 0, 0, 0.2),
    0 0 0.1em 0.25em inset rgba(255, 255, 255, 0.2),
    0 0 0 0 rgba(255, 255, 255, 1);
  backdrop-filter: blur(clamp(1px, 0.125em, 4px));
  transition: all var(--anim--hover-time) var(--anim--hover-ease);
}

button:hover {
  transform: scale(0.975);
  backdrop-filter: blur(0.01em);
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.15em 0.05em -0.1em rgba(0, 0, 0, 0.25),
    0 0 0.05em 0.1em inset rgba(255, 255, 255, 0.5),
    0 0 0 0 rgba(255, 255, 255, 1);
}

button span {
  position: relative;
  display: block;
  user-select: none;
  font-family: "Inter", sans-serif;
  letter-spacing: -0.05em;
  font-weight: 500;
  font-size: 1em;
  color: rgba(50, 50, 50, 1);
  transition: all var(--anim--hover-time) var(--anim--hover-ease);
  padding-inline: 1.5em;
  padding-block: 0.875em;
}

button span::after {
  content: "";
  display: block;
  position: absolute;
  z-index: 1;
  width: calc(100% - var(--border-width));
  height: calc(100% - var(--border-width));
  top: calc(0% + var(--border-width) / 2);
  left: calc(0% + var(--border-width) / 2);
  box-sizing: border-box;
  border-radius: 999vw;
  overflow: clip;
  background: linear-gradient(
    var(--angle-2),
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.5) 40% 50%,
    rgba(255, 255, 255, 0) 55%
  );
  z-index: 3;
  mix-blend-mode: screen;
  pointer-events: none;
  background-size: 200% 200%;
  background-position: 0% 50%;
  background-repeat: no-repeat;
  transition:
    background-position calc(var(--anim--hover-time) * 1.25)
      var(--anim--hover-ease),
    --angle-2 calc(var(--anim--hover-time) * 1.25) var(--anim--hover-ease);
}

button::after {
  content: "";
  position: absolute;
  z-index: 1;
  inset: 0;
  border-radius: 999vw;
  width: calc(100% + var(--border-width));
  height: calc(100% + var(--border-width));
  top: calc(0% - var(--border-width) / 2);
  left: calc(0% - var(--border-width) / 2);
  padding: var(--border-width);
  box-sizing: border-box;
  background: conic-gradient(
      from var(--angle-1) at 50% 50%,
      rgba(0, 0, 0, 0.5),
      rgba(0, 0, 0, 0) 5% 40%,
      rgba(0, 0, 0, 0.5) 50%,
      rgba(0, 0, 0, 0) 60% 95%,
      rgba(0, 0, 0, 0.5)
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5));
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  transition:
    all var(--anim--hover-time) var(--anim--hover-ease),
    --angle-1 500ms ease;
  box-shadow: inset 0 0 0 calc(var(--border-width) / 2) rgba(255, 255, 255, 0.5);
}`;

export const auraButtonCssCode = `@property --aura-button-angle-1 {
  syntax: "<angle>";
  inherits: false;
  initial-value: -75deg;
}

@property --aura-button-angle-2 {
  syntax: "<angle>";
  inherits: false;
  initial-value: -45deg;
}

.aura-button-wrap {
  --aura-button-hover-time: 400ms;
  --aura-button-hover-ease: cubic-bezier(0.25, 1, 0.5, 1);
  --aura-button-outline-x: 0em;
  --aura-button-outline-y: 0em;
  --aura-button-shadow-x: 0em;
  --aura-button-shadow-y: 0em;
  --aura-button-text: rgba(50, 50, 50, 1);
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
  z-index: 2;
  display: inline-block;
  border-radius: 999vw;
  background: transparent;
  pointer-events: none;
  transition: all var(--aura-button-hover-time) var(--aura-button-hover-ease);
}

.aura-button-shadow {
  --shadow-cuttoff-fix: 2em;
  position: absolute;
  top: calc(0% - var(--shadow-cuttoff-fix) / 2);
  left: calc(0% - var(--shadow-cuttoff-fix) / 2);
  width: calc(100% + var(--shadow-cuttoff-fix));
  height: calc(100% + var(--shadow-cuttoff-fix));
  filter: blur(clamp(2px, 0.125em, 12px));
  overflow: visible;
  pointer-events: none;
  transform: translate3d(
    var(--aura-button-shadow-x),
    var(--aura-button-shadow-y),
    0
  );
  transition:
    filter var(--aura-button-hover-time) var(--aura-button-hover-ease),
    transform 180ms ease-out;
}

.aura-button-shadow::after {
  content: "";
  position: absolute;
  z-index: 0;
  inset: 0;
  width: calc(100% - var(--shadow-cuttoff-fix) - 0.25em);
  height: calc(100% - var(--shadow-cuttoff-fix) - 0.25em);
  top: calc(var(--shadow-cuttoff-fix) - 0.5em);
  left: calc(var(--shadow-cuttoff-fix) - 0.875em);
  border-radius: 999vw;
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
  transition: all var(--aura-button-hover-time) var(--aura-button-hover-ease);
  opacity: 1;
}

.aura-button {
  --border-width: clamp(1px, 0.0625em, 4px);
  all: unset;
  position: relative;
  z-index: 3;
  background: linear-gradient(
    -75deg,
    var(--aura-button-glass-low),
    var(--aura-button-glass-high),
    var(--aura-button-glass-low)
  );
  border-radius: 999vw;
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.25em 0.125em -0.125em rgba(0, 0, 0, 0.2),
    0 0 0.1em 0.25em inset rgba(255, 255, 255, 0.2),
    0 0 0 0 rgba(255, 255, 255, 1);
  color: var(--aura-button-text);
  cursor: pointer;
  font: inherit;
  pointer-events: auto;
  backdrop-filter: blur(clamp(1px, 0.125em, 4px));
  transition: all var(--aura-button-hover-time) var(--aura-button-hover-ease);
}

.aura-button:hover {
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.15em 0.05em -0.1em rgba(0, 0, 0, 0.25),
    0 0 0.05em 0.1em inset rgba(255, 255, 255, 0.5),
    0 0 0 0 rgba(255, 255, 255, 1);
  transform: scale(0.975);
  backdrop-filter: blur(0.01em);
}

.aura-button span {
  position: relative;
  display: block;
  color: var(--aura-button-text);
  font-size: 1em;
  font-weight: 500;
  line-height: 1;
  padding-block: 0.875em;
  padding-inline: 1.5em;
  user-select: none;
  transition: all var(--aura-button-hover-time) var(--aura-button-hover-ease);
}

.aura-button span::after {
  content: "";
  position: absolute;
  z-index: 3;
  display: block;
  width: calc(100% - var(--border-width));
  height: calc(100% - var(--border-width));
  top: calc(0% + var(--border-width) / 2);
  left: calc(0% + var(--border-width) / 2);
  border-radius: 999vw;
  background: linear-gradient(
    var(--aura-button-angle-2),
    rgba(255, 255, 255, 0) 0%,
    var(--aura-button-reflection) 40% 50%,
    rgba(255, 255, 255, 0) 55%
  );
  background-position: var(--aura-button-reflection-rest-position);
  background-repeat: no-repeat;
  background-size: 200% 200%;
  mix-blend-mode: screen;
  pointer-events: none;
  transition:
    background-position calc(var(--aura-button-hover-time) * 1.25)
      var(--aura-button-hover-ease),
    --aura-button-angle-2 calc(var(--aura-button-hover-time) * 1.25)
      var(--aura-button-hover-ease);
}

.aura-button:hover span::after {
  background-position: var(--aura-button-reflection-hover-position);
}

.aura-button:active span::after {
  --aura-button-angle-2: var(--aura-button-reflection-active-angle);
  background-position: var(--aura-button-reflection-active-position);
}

.aura-button::after {
  content: "";
  position: absolute;
  z-index: 1;
  inset: 0;
  width: calc(100% + var(--border-width));
  height: calc(100% + var(--border-width));
  top: calc(0% - var(--border-width) / 2);
  left: calc(0% - var(--border-width) / 2);
  border-radius: 999vw;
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
  box-sizing: border-box;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  transform: translate3d(
    var(--aura-button-outline-x),
    var(--aura-button-outline-y),
    0
  );
  transition:
    all var(--aura-button-hover-time) var(--aura-button-hover-ease),
    transform 160ms ease-out,
    --aura-button-angle-1 500ms ease;
}

.aura-button:hover::after {
  --aura-button-angle-1: -125deg;
}

.aura-button-wrap:has(.aura-button:hover) .aura-button-shadow {
  filter: blur(clamp(2px, 0.0625em, 6px));
  transition:
    filter var(--aura-button-hover-time) var(--aura-button-hover-ease),
    transform 160ms ease-out;
}

.aura-button-wrap:has(.aura-button:hover) .aura-button-shadow::after {
  top: calc(var(--shadow-cuttoff-fix) - 0.875em);
}

.aura-button-wrap:has(.aura-button:active) {
  transform: rotate3d(1, 0, 0, 25deg);
}

.aura-button-wrap:has(.aura-button:active) .aura-button {
  box-shadow:
    inset 0 0.125em 0.125em rgba(0, 0, 0, 0.05),
    inset 0 -0.125em 0.125em rgba(255, 255, 255, 0.5),
    0 0.125em 0.125em -0.125em rgba(0, 0, 0, 0.2),
    0 0 0.1em 0.25em inset rgba(255, 255, 255, 0.2),
    0 0.225em 0.05em 0 rgba(0, 0, 0, 0.05),
    0 0.25em 0 0 rgba(255, 255, 255, 0.75),
    inset 0 0.25em 0.05em 0 rgba(0, 0, 0, 0.15);
}

.aura-button-wrap--default {
  --aura-button-text: rgba(50, 50, 50, 1);
  --aura-button-reflection: rgba(255, 255, 255, 0.5);
  --aura-button-reflection-rest-position: 0% 50%;
  --aura-button-reflection-hover-position: 25% 50%;
  --aura-button-reflection-active-position: 50% 15%;
  --aura-button-reflection-active-angle: -15deg;
}

.aura-button-wrap--secondary {
  --aura-button-text: rgb(255, 255, 255);
  --aura-button-glass-low: rgb(46, 46, 46);
  --aura-button-glass-high: rgb(30, 30, 30);
  --aura-button-reflection: rgba(255, 255, 255, 0.28);
  --aura-button-reflection-rest-position: 0% 50%;
  --aura-button-reflection-hover-position: 25% 50%;
  --aura-button-reflection-active-position: 50% 15%;
  --aura-button-reflection-active-angle: -15deg;
  --aura-button-shadow-tone: rgba(0, 0, 0, 0.24);
  --aura-button-shadow-tone-soft: rgba(0, 0, 0, 0.12);
}

.aura-button-wrap--tertiary {
  --aura-button-text: rgb(255, 255, 255);
  --aura-button-glass-low: rgb(63, 92, 255);
  --aura-button-glass-high: rgb(16, 94, 251);
  --aura-button-outline: rgb(106, 126, 238);
  --aura-button-reflection: rgba(255, 255, 255, 0.52);
  --aura-button-reflection-rest-position: 0% 50%;
  --aura-button-reflection-hover-position: 25% 50%;
  --aura-button-reflection-active-position: 50% 15%;
  --aura-button-reflection-active-angle: -15deg;
  --aura-button-shadow-tone: rgba(54, 83, 248, 0.841);
  --aura-button-shadow-tone-soft: rgba(54, 83, 248, 0.08);
}

.aura-button-wrap--error {
  --aura-button-text: rgb(255, 255, 255);
  --aura-button-glass-low: rgba(220, 32, 63, 0.8);
  --aura-button-glass-high: rgb(244, 15, 15);
  --aura-button-outline: rgb(226, 91, 113);
  --aura-button-reflection: rgba(255, 214, 224, 0.58);
  --aura-button-reflection-rest-position: 0% 50%;
  --aura-button-reflection-hover-position: 25% 50%;
  --aura-button-reflection-active-position: 50% 15%;
  --aura-button-reflection-active-angle: -15deg;
  --aura-button-shadow-tone: rgb(220, 32, 63);
  --aura-button-shadow-tone-soft: rgba(220, 32, 63, 0.1);
}

.aura-button-wrap--warning {
  --aura-button-text: rgb(255, 255, 255);
  --aura-button-glass-low: rgb(235, 178, 43);
  --aura-button-glass-high: rgb(241, 164, 57);
  --aura-button-outline: rgb(247, 185, 70);
  --aura-button-reflection: rgba(255, 239, 190, 0.58);
  --aura-button-reflection-rest-position: 0% 50%;
  --aura-button-reflection-hover-position: 25% 50%;
  --aura-button-reflection-active-position: 50% 15%;
  --aura-button-reflection-active-angle: -15deg;
  --aura-button-shadow-tone: rgb(209, 149, 37);
  --aura-button-shadow-tone-soft: rgba(189, 124, 0, 0.1);
}

.aura-button-wrap--small {
  font-size: 13px;
}

.aura-button-wrap--medium {
  font-size: 16px;
}

.aura-button-wrap--large {
  font-size: 20px;
}`;
