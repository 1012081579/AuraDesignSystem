import type { ReactNode } from "react";
import { AuraClearableInput } from "@/components/aura/aura-clearable-input";
import { ClearableInputCallbackDemo } from "@/components/docs/clearable-input-callback-demo";
import { CodeModal } from "@/components/docs/code-modal";
import { SectionHeader } from "@/components/docs/section-header";
import {
  auraClearableInputCssCode,
  auraClearableInputReactCode,
  clearableInputCallbackCode,
  clearableInputCmdkCode,
  clearableInputDefaultCode,
  clearableInputDisabledCode,
  clearableInputFilledCode,
  clearableInputLabelCode,
  clearableInputUsageCode,
} from "@/content/clearable-input";

type ClearableInputExampleCardProps = {
  children: ReactNode;
  className?: string;
  code: string;
  description: string;
  title: string;
};

function ClearableInputExampleCard({
  children,
  className,
  code,
  description,
  title,
}: ClearableInputExampleCardProps) {
  const titleId = `clearable-input-${title
    .toLowerCase()
    .replace(/\s+/g, "-")}-title`;

  return (
    <section
      aria-labelledby={titleId}
      className={["clearable-input-example-card", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="clearable-input-example-card__meta">
        <div>
          <p className="eyebrow">Example</p>
          <h3 id={titleId}>{title}</h3>
          <p>{description}</p>
        </div>
        <CodeModal
          code={code}
          label={`${title} usage`}
          language="tsx"
          triggerLabel="Usage code"
        />
      </div>
      <div className="clearable-input-example-card__demo">{children}</div>
    </section>
  );
}

export function ClearableInputShowcase() {
  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Components"
        title="Clearable Input"
        description="A command-style input with a soft glass surface and keyboard hints styled with the Aura Button material."
      />

      <div className="component-preview clearable-input-preview">
        <div className="component-preview__surface clearable-input-preview__surface">
          <AuraClearableInput
            className="aura-clearable-input--preview"
            label="Search Aura"
            placeholder="Search Aura"
            shortcut={["⌘", "K"]}
          />
        </div>
        <div className="component-preview__notes">
          <span>Glass search interaction</span>
          <p>
            The field reuses Aura frame tokens for the pill surface, border,
            and elevation. The shortcut keys reuse Aura Button CSS, so the
            hints inherit the same glass, reflection, and soft shadow language.
          </p>
        </div>
      </div>

      <section
        className="clearable-input-spec"
        aria-labelledby="clearable-input-spec-title"
      >
        <div>
          <p className="eyebrow">Behavior</p>
          <h3 id="clearable-input-spec-title">Search command</h3>
          <p>
            Use Clearable Input for global search, command menus, and compact
            filtering surfaces where the keyboard shortcut should remain
            visible inside the field.
          </p>
        </div>
        <AuraClearableInput
          className="clearable-input-spec__control"
          defaultValue="Aura tokens"
          label="Search tokens"
          placeholder="Search Aura"
          shortcut={["⌘", "K"]}
        />
      </section>

      <div
        aria-label="Clearable Input examples"
        className="clearable-input-examples"
      >
        <ClearableInputExampleCard
          code={clearableInputDefaultCode}
          description="A plain search field with the Aura pill surface and no shortcut hints."
          title="Default"
        >
          <AuraClearableInput
            className="clearable-input-example__control"
            label="Demo clearable input"
            placeholder="Enter some text..."
            shortcut={[]}
          />
        </ClearableInputExampleCard>

        <ClearableInputExampleCard
          code={clearableInputLabelCode}
          description="Pair the field with a visible label when the surrounding layout needs explicit context."
          title="With Label"
        >
          <div className="clearable-input-field-stack">
            <label htmlFor="aura-email-example">Email</label>
            <AuraClearableInput
              className="clearable-input-example__control"
              id="aura-email-example"
              label="Email"
              placeholder="Enter your email..."
              shortcut={[]}
            />
          </div>
        </ClearableInputExampleCard>

        <ClearableInputExampleCard
          code={clearableInputCmdkCode}
          description="Use shortcut chips for command palettes, global search, and launcher-style inputs."
          title="With Cmdk"
        >
          <AuraClearableInput
            className="clearable-input-example__control"
            label="Search with cmdk"
            placeholder="Search..."
            shortcut={["Esc", "⌘", "K"]}
          />
        </ClearableInputExampleCard>

        <ClearableInputExampleCard
          code={clearableInputDisabledCode}
          description="Disabled keeps the typed value visible while reducing interaction affordance."
          title="Disabled"
        >
          <AuraClearableInput
            className="clearable-input-example__control"
            defaultValue="Some text"
            disabled
            label="Disabled clearable input"
            placeholder="Enter some text..."
            shortcut={["Esc"]}
          />
        </ClearableInputExampleCard>

        <ClearableInputExampleCard
          className="clearable-input-example-card--wide"
          code={clearableInputCallbackCode}
          description="A controlled callback can observe value changes while preserving the same search box surface."
          title="With Callback"
        >
          <ClearableInputCallbackDemo />
        </ClearableInputExampleCard>
      </div>

      <div className="code-action-row">
        <CodeModal
          code={auraClearableInputReactCode}
          label="AuraClearableInput component"
          language="tsx"
          triggerLabel="TSX code"
        />
        <CodeModal
          code={auraClearableInputCssCode}
          label="AuraClearableInput styles"
          language="css"
          triggerLabel="CSS code"
        />
        <CodeModal
          code={clearableInputUsageCode}
          label="Clearable Input usage"
          language="tsx"
          triggerLabel="Usage code"
        />
        <CodeModal
          code={clearableInputFilledCode}
          label="Clearable Input with value"
          language="tsx"
          triggerLabel="Value state"
        />
      </div>
    </section>
  );
}
