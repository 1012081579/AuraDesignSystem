"use client";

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
}
