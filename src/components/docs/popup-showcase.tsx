"use client";

import { useEffect, useState } from "react";
import { AuraButton } from "@/components/aura/aura-button";
import { AuraPopup } from "@/components/aura/aura-popup";
import { CodeModal } from "@/components/docs/code-modal";
import { SectionHeader } from "@/components/docs/section-header";
import {
  auraPopupCssCode,
  auraPopupReactCode,
  auraPopupUsageCode,
} from "@/content/popup";

export function PopupShowcase() {
  const [open, setOpen] = useState(false);
  const [popupKey, setPopupKey] = useState(0);

  useEffect(() => {
    if (!open) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setOpen(false);
    }, 4200);

    return () => window.clearTimeout(timeoutId);
  }, [open, popupKey]);

  function showPopup() {
    setPopupKey((key) => key + 1);
    setOpen(true);
  }

  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Components"
        title="Popup"
        description="A top-screen feedback popup that reuses the Aura Button glass material, outline, reflection, and shadow system."
      />

      <div className="component-preview popup-preview">
        <div className="component-preview__surface popup-preview__surface">
          <AuraButton type="button" onClick={showPopup}>
            Show popup
          </AuraButton>
          <AuraPopup key={popupKey} open={open} title="Aura popup">
            Your action has been sent.
          </AuraPopup>
        </div>
        <div className="component-preview__notes">
          <span>Button material popup</span>
          <p>
            The popup appears at the top of the viewport and borrows the same
            layered glass surface, conic outline, specular highlight, and soft
            detached shadow from Aura Button.
          </p>
        </div>
      </div>

      <section className="popup-spec" aria-labelledby="popup-spec-title">
        <div>
          <p className="eyebrow">Behavior</p>
          <h3 id="popup-spec-title">Top feedback</h3>
          <p>
            Use Popup for lightweight confirmation after a button action. The
            surface floats above the page without blocking the current workflow.
          </p>
        </div>
        <div className="popup-spec__sample">
          <div className="aura-popup-shell aura-button-wrap aura-button-wrap--default">
            <div
              aria-label="Static Aura Popup material sample"
              className="aura-popup aura-button"
              role="img"
              style={{
                WebkitBackdropFilter: "blur(18px) saturate(1.18)",
                backdropFilter: "blur(18px) saturate(1.18)",
              }}
            >
              <span className="aura-popup__content">
                <strong>Saved</strong>
                <em>Button material surface</em>
              </span>
            </div>
            <div aria-hidden="true" className="aura-button-shadow" />
          </div>
        </div>
      </section>

      <div className="code-action-row">
        <CodeModal
          code={auraPopupReactCode}
          label="AuraPopup component"
          language="tsx"
          triggerLabel="TSX code"
        />
        <CodeModal
          code={auraPopupCssCode}
          label="AuraPopup styles"
          language="css"
          triggerLabel="CSS code"
        />
        <CodeModal
          code={auraPopupUsageCode}
          label="Popup usage"
          language="tsx"
          triggerLabel="Usage code"
        />
      </div>
    </section>
  );
}
