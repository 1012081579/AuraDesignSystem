export const clearableInputUsageCode = `import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function SearchCommand() {
  return (
    <AuraClearableInput
      label="Search Aura"
      placeholder="Search Aura"
      shortcut={["⌘", "K"]}
    />
  );
}`;

export const clearableInputDefaultCode = `import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function DefaultSearchInput() {
  return (
    <AuraClearableInput
      label="Demo clearable input"
      placeholder="Enter some text..."
      shortcut={[]}
    />
  );
}`;

export const clearableInputLabelCode = `import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function LabeledSearchInput() {
  return (
    <div className="clearable-input-field-stack">
      <label htmlFor="email-search">Email</label>
      <AuraClearableInput
        id="email-search"
        label="Email"
        placeholder="Enter your email..."
        shortcut={[]}
      />
    </div>
  );
}`;

export const clearableInputCmdkCode = `import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function CommandSearchInput() {
  return (
    <AuraClearableInput
      label="Search with cmdk"
      placeholder="Search..."
      shortcut={["Esc", "⌘", "K"]}
    />
  );
}`;

export const clearableInputDisabledCode = `import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function DisabledSearchInput() {
  return (
    <AuraClearableInput
      defaultValue="Some text"
      disabled
      label="Disabled clearable input"
      placeholder="Enter some text..."
      shortcut={["Esc"]}
    />
  );
}`;

export const clearableInputCallbackCode = `"use client";

import { useState } from "react";
import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function SearchInputCallback() {
  const [changeCount, setChangeCount] = useState(0);
  const [lastValue, setLastValue] = useState("Aura");

  return (
    <div className="clearable-input-callback">
      <AuraClearableInput
        defaultValue="Aura"
        label="Search with callback"
        onValueChange={(nextValue) => {
          setChangeCount((count) => count + 1);
          setLastValue(nextValue || "empty");
        }}
        placeholder="Type to update callback..."
        shortcut={["⌘", "K"]}
      />
      <p>
        Changed {changeCount} times - Last value: {lastValue}
      </p>
    </div>
  );
}`;

export const clearableInputFilledCode = `import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function FilledSearchCommand() {
  return (
    <AuraClearableInput
      defaultValue="Aura tokens"
      label="Search tokens"
      placeholder="Search Aura"
      shortcut={["⌘", "K"]}
    />
  );
}`;

export const auraClearableInputReactCode = `"use client";

import { useId, useState } from "react";
import type { ChangeEvent, InputHTMLAttributes } from "react";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "defaultValue" | "onChange" | "size" | "value"
>;

type AuraClearableInputProps = NativeInputProps & {
  className?: string;
  defaultValue?: string;
  label?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
  shortcut?: string[];
  value?: string;
};

export function AuraClearableInput({
  className,
  defaultValue = "",
  disabled = false,
  id,
  label = "Search Aura",
  onChange,
  onValueChange,
  placeholder = "Search Aura",
  shortcut = ["⌘", "K"],
  value,
  ...props
}: AuraClearableInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value ?? internalValue;
  const hasShortcut = shortcut.length > 0;

  function updateValue(nextValue: string) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    updateValue(event.currentTarget.value);
    onChange?.(event);
  }

  return (
    <div
      className={["aura-clearable-input", className].filter(Boolean).join(" ")}
      data-disabled={disabled ? "true" : undefined}
    >
      <label className="aura-sr-only" htmlFor={inputId}>
        {label}
      </label>
      <input
        className="aura-clearable-input__field"
        disabled={disabled}
        id={inputId}
        onChange={handleChange}
        placeholder={placeholder}
        type="text"
        value={currentValue}
        {...props}
      />
      {hasShortcut ? (
        <div className="aura-clearable-input__controls">
          {shortcut.map((key) => (
            <kbd
              aria-hidden="true"
              className="aura-clearable-input__key aura-button-wrap aura-button-wrap--default"
              key={key}
            >
              <span className="aura-button">
                <span>{key}</span>
              </span>
              <span className="aura-button-shadow" />
            </kbd>
          ))}
        </div>
      ) : null}
    </div>
  );
}`;

export const auraClearableInputCssCode = `.aura-clearable-input {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  width: min(820px, 100%);
  min-height: 72px;
  border: 1px solid rgba(218, 218, 218, 0.86);
  border-radius: 999px;
  background: color-mix(in srgb, var(--aura-surface) 82%, white 18%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -1px 0 rgba(0, 0, 0, 0.035),
    0 14px 34px rgba(0, 0, 0, 0.08);
  padding: 10px 16px 10px 32px;
}

.aura-clearable-input:focus-within {
  border-color: rgba(174, 176, 183, 0.9);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -1px 0 rgba(0, 0, 0, 0.035),
    0 14px 34px rgba(0, 0, 0, 0.08),
    0 0 0 4px rgba(54, 83, 248, 0.12);
}

.aura-clearable-input__field {
  all: unset;
  flex: 1;
  min-width: 0;
  color: #4d4d4d;
  font-size: 30px;
  font-weight: 400;
  line-height: 1;
}

.aura-clearable-input__field::placeholder {
  color: #4d4d4d;
  opacity: 1;
}

.aura-clearable-input__controls {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 10px;
}

.aura-clearable-input__key {
  --aura-button-outline: rgba(0, 0, 0, 0.34);
  --aura-button-shadow-tone: rgba(0, 0, 0, 0.16);
  --aura-button-shadow-tone-soft: rgba(0, 0, 0, 0.08);
  font-style: normal;
  font-size: 16px;
}

.aura-clearable-input__key .aura-button > span {
  display: grid;
  width: 54px;
  height: 44px;
  padding: 0;
  font-size: 23px;
  font-weight: 500;
  line-height: 1;
  place-items: center;
}`;
