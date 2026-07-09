import type { ReactNode } from "react";
import { AuraSwitch } from "@/components/aura/aura-switch";
import { CodeModal } from "@/components/docs/code-modal";
import { SectionHeader } from "@/components/docs/section-header";
import {
  auraSwitchDisabledCode,
  auraSwitchCssCode,
  auraSwitchFullWidthCode,
  auraSwitchReactCode,
  auraSwitchSizesCode,
  auraSwitchTooltipCode,
  auraSwitchUsageCode,
  switchDisabledItems,
  switchExampleItems,
  switchPreviewItems,
  switchTooltipItems,
  switchUsageItems,
} from "@/content/switch";

type SwitchExampleCardProps = {
  children: ReactNode;
  className?: string;
  code: string;
  description: string;
  title: string;
};

function SwitchExampleCard({
  children,
  className,
  code,
  description,
  title,
}: SwitchExampleCardProps) {
  return (
    <section
      className={["switch-example-card", className].filter(Boolean).join(" ")}
      aria-labelledby={`${title}-title`}
    >
      <div className="switch-example-card__meta">
        <div>
          <p className="eyebrow">Example</p>
          <h3 id={`${title}-title`}>{title}</h3>
          <p>{description}</p>
        </div>
        <CodeModal
          code={code}
          label={`${title} usage`}
          language="tsx"
          triggerLabel="Usage code"
        />
      </div>
      <div className="switch-example-card__demo">{children}</div>
    </section>
  );
}

export function SwitchShowcase() {
  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Components"
        title="Switch"
        description="A segmented switch built from real button controls and one persistent glass thumb. The selected state moves with an elastic, jelly-like slide instead of swapping button surfaces."
      />

      <div className="component-preview switch-preview">
        <div className="component-preview__surface switch-preview__surface">
          <AuraSwitch
            ariaLabel="Source switch example"
            defaultValue="source"
            items={switchPreviewItems}
          />
        </div>
        <div className="component-preview__notes">
          <span>Glass slide interaction</span>
          <p>
            The track uses Aura frame tokens, while the selected thumb keeps the
            transparent glass surface, specular highlight, soft depth, and an
            elastic transition that lands with a light jelly rebound.
          </p>
        </div>
      </div>

      <section className="switch-spec" aria-labelledby="switch-usage-title">
        <div>
          <p className="eyebrow">Interaction</p>
          <h3 id="switch-usage-title">View mode switch</h3>
          <p>
            Use Switch when two nearby views share the same surface and the
            selected state should feel tactile. Keep labels short, usually one
            word each.
          </p>
        </div>
        <AuraSwitch
          ariaLabel="View mode"
          defaultValue="source"
          items={switchUsageItems}
        />
      </section>

      <div className="switch-examples" aria-label="Switch examples">
        <SwitchExampleCard
          title="Disabled"
          description="Use a disabled switch when the view mode is unavailable but the current selection should remain visible."
          code={auraSwitchDisabledCode}
          className="switch-example-card--disabled"
        >
          <AuraSwitch
            ariaLabel="Disabled view mode"
            defaultValue="source"
            disabled
            items={switchDisabledItems}
          />
        </SwitchExampleCard>

        <SwitchExampleCard
          title="Sizes"
          description="Small, medium, and large share the same elastic thumb and hover treatment while changing density."
          code={auraSwitchSizesCode}
          className="switch-example-card--wide switch-example-card--sizes"
        >
          <div className="switch-size-stack">
            <AuraSwitch
              ariaLabel="Small switch"
              defaultValue="source"
              items={switchExampleItems}
              size="small"
            />
            <AuraSwitch
              ariaLabel="Medium switch"
              defaultValue="source"
              items={switchExampleItems}
            />
            <AuraSwitch
              ariaLabel="Large switch"
              defaultValue="source"
              items={switchExampleItems}
              size="large"
            />
          </div>
        </SwitchExampleCard>

        <SwitchExampleCard
          title="Full Width"
          description="Full width keeps each segment equal so the active glass thumb expands with the available space."
          code={auraSwitchFullWidthCode}
          className="switch-example-card--wide switch-example-card--full-width"
        >
          <AuraSwitch
            ariaLabel="Full width view mode"
            defaultValue="source"
            fullWidth
            items={switchExampleItems}
          />
        </SwitchExampleCard>

        <SwitchExampleCard
          title="Tooltip"
          description="Add concise hover help when labels benefit from extra context without changing the compact control."
          code={auraSwitchTooltipCode}
          className="switch-example-card--tooltip"
        >
          <AuraSwitch
            ariaLabel="Tooltip view mode"
            defaultValue="source"
            items={switchTooltipItems}
          />
        </SwitchExampleCard>
      </div>

      <div className="code-action-row">
        <CodeModal
          code={auraSwitchReactCode}
          label="AuraSwitch component"
          language="tsx"
          triggerLabel="TSX code"
        />
        <CodeModal
          code={auraSwitchCssCode}
          label="AuraSwitch styles"
          language="css"
          triggerLabel="CSS code"
        />
        <CodeModal
          code={auraSwitchUsageCode}
          label="Switch usage"
          language="tsx"
          triggerLabel="Usage code"
        />
      </div>
    </section>
  );
}
