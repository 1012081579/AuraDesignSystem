"use client";

import { useState } from "react";
import { AuraClearableInput } from "@/components/aura/aura-clearable-input";

export function ClearableInputCallbackDemo() {
  const [changeCount, setChangeCount] = useState(0);
  const [lastValue, setLastValue] = useState("Aura");

  return (
    <div className="clearable-input-callback">
      <AuraClearableInput
        className="clearable-input-example__control"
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
}
