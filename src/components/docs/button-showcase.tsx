import { AuraButton } from "@/components/aura/aura-button";
import { CodeModal } from "@/components/docs/code-modal";
import { SectionHeader } from "@/components/docs/section-header";
import {
  auraButtonCssCode,
  auraButtonReactCode,
  auraButtonUsageCode,
  buttonSizes,
  buttonVariants,
  sourceButtonCssCode,
  sourceButtonHtmlCode,
} from "@/content/button";

export function ButtonShowcase() {
  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Components"
        title="Button"
        description="A glass pill action component with Default, Secondary, Tertiary, Error, and Warning variants. The structure follows the Uiverse source: a button wrapper, the button itself, and a separate shadow layer."
      />

      <div className="component-preview">
        <div className="component-preview__surface">
          <AuraButton>Start building</AuraButton>
        </div>
        <div className="component-preview__notes">
          <span>Glass interaction</span>
          <p>
            The button uses a transparent layered surface, animated conic
            outline, moving specular highlight, blurred shadow ring, pointer-led
            outline drift, and a small active-state tilt.
          </p>
        </div>
      </div>

      <section className="button-matrix" aria-labelledby="button-matrix-title">
        <div className="button-matrix__header">
          <div>
            <p className="eyebrow">Comparison</p>
            <h3 id="button-matrix-title">All types and sizes</h3>
          </div>
          <CodeModal
            code={auraButtonUsageCode}
            label="Button comparison usage"
            language="tsx"
            triggerLabel="Usage code"
          />
        </div>

        <div className="button-matrix__table">
          <div className="button-matrix__row button-matrix__row--head">
            <span>Size</span>
            {buttonVariants.map((variant) => (
              <span key={variant.variant}>{variant.label}</span>
            ))}
          </div>
          {buttonSizes.map((size) => (
            <div className="button-matrix__row" key={size.size}>
              <span>{size.label}</span>
              {buttonVariants.map((variant) => (
                <div
                  className="button-matrix__cell"
                  key={`${size.size}-${variant.variant}`}
                >
                  <AuraButton size={size.size} variant={variant.variant}>
                    Upload
                  </AuraButton>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="code-action-row">
        <CodeModal
          code={auraButtonReactCode}
          label="AuraButton component"
          language="tsx"
          triggerLabel="TSX code"
        />
        <CodeModal
          code={auraButtonCssCode}
          label="AuraButton styles"
          language="css"
          triggerLabel="CSS code"
        />
        <CodeModal
          code={sourceButtonCssCode}
          label="Source-inspired button CSS"
          language="css"
          triggerLabel="Source CSS"
        />
        <CodeModal
          code={sourceButtonHtmlCode}
          label="Source button HTML"
          language="html"
          triggerLabel="Source HTML"
        />
      </div>
    </section>
  );
}
