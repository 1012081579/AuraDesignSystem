"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  FiAlertTriangle,
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiCode,
  FiInfo,
  FiLink,
  FiRotateCcw,
  FiXCircle,
  FiZap,
} from "react-icons/fi";
import { AuraButton } from "@/components/aura/aura-button";
import { AuraToast } from "@/components/aura/aura-toast";
import type { AuraToastTone } from "@/components/aura/aura-toast";
import { CodeModal } from "@/components/docs/code-modal";
import { SectionHeader } from "@/components/docs/section-header";
import {
  auraToastCssCode,
  auraToastReactCode,
  auraToastUsageCode,
} from "@/content/toast";

type ToastExample = {
  actionLabel?: string;
  description: string;
  icon?: ReactNode;
  id: string;
  message: ReactNode;
  preserve?: boolean;
  title: string;
  tone?: AuraToastTone;
};

const toastExamples: ToastExample[] = [
  {
    id: "default",
    title: "Default",
    description: "A compact confirmation for a completed user action.",
    message: "Deployment queued",
  },
  {
    id: "multi-line",
    title: "Multi-line",
    description: "Use a second line when the acknowledgement needs context.",
    message: (
      <>
        <strong>Build started</strong>
        <span>Checks will run in the background.</span>
      </>
    ),
  },
  {
    icon: <FiCode />,
    id: "jsx",
    title: "With JSX",
    description: "Rich inline content can include small labels or code tokens.",
    message: (
      <>
        <strong>Repository connected</strong>
        <span>
          Watching <code>main</code> for new commits.
        </span>
      </>
    ),
  },
  {
    icon: <FiLink />,
    id: "link",
    title: "With a link",
    description: "A low-emphasis link can point to supporting context.",
    message: (
      <span>
        Invite created.{" "}
        <a className="aura-toast__link" href="/usage">
          View usage <FiArrowUpRight />
        </a>
      </span>
    ),
  },
  {
    icon: <FiClock />,
    id: "preserve",
    preserve: true,
    title: "Preserve",
    description: "The toast remains until the user explicitly dismisses it.",
    message: "Session recording is still processing",
  },
  {
    actionLabel: "View",
    icon: <FiZap />,
    id: "action",
    title: "Action",
    description: "Pair a short message with one follow-up action.",
    message: "Invite sent to the workspace",
  },
  {
    actionLabel: "Undo",
    icon: <FiRotateCcw />,
    id: "undo",
    title: "Undo",
    description: "Use Undo when the rollback is safe and time-limited.",
    message: "Project archived",
  },
  {
    icon: <FiCheckCircle />,
    id: "success",
    title: "Success",
    tone: "success",
    description: "Reserve success for clear positive completion.",
    message: "Domain added",
  },
  {
    icon: <FiAlertTriangle />,
    id: "warning",
    title: "Warning",
    tone: "warning",
    description: "Warnings communicate non-blocking risk or degraded state.",
    message: "Usage limit near",
  },
  {
    icon: <FiXCircle />,
    id: "error",
    title: "Error",
    tone: "error",
    description: "Errors should include a brief recovery path.",
    message: "Couldn't verify domain. Try again.",
  },
];

export function ToastShowcase() {
  const [activeToast, setActiveToast] = useState<ToastExample | null>(null);
  const [toastKey, setToastKey] = useState(0);

  useEffect(() => {
    if (!activeToast || activeToast.preserve) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setActiveToast(null);
    }, 5200);

    return () => window.clearTimeout(timeoutId);
  }, [activeToast, toastKey]);

  function showToast(example: ToastExample) {
    setToastKey((key) => key + 1);
    setActiveToast(example);
  }

  function dismissToast() {
    setActiveToast(null);
  }

  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Components"
        title="Toast"
        description="A non-blocking message surface that appears from the bottom-right after a button action."
      />

      <div className="toast-examples">
        {toastExamples.map((example) => (
          <article className="toast-example-row" key={example.id}>
            <div className="toast-example-row__meta">
              <span
                aria-hidden="true"
                className={[
                  "toast-example-row__icon",
                  example.tone ? `toast-example-row__icon--${example.tone}` : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {example.icon ?? <FiInfo />}
              </span>
              <div>
                <p className="eyebrow">Toast</p>
                <h3>{example.title}</h3>
                <p>{example.description}</p>
              </div>
            </div>
            <AuraButton
              aria-label={`Show ${example.title} toast`}
              type="button"
              onClick={() => showToast(example)}
            >
              Show Toast
            </AuraButton>
          </article>
        ))}
      </div>

      {activeToast ? (
        <AuraToast
          key={toastKey}
          action={
            activeToast.actionLabel
              ? { label: activeToast.actionLabel, onClick: dismissToast }
              : undefined
          }
          icon={activeToast.icon}
          open
          tone={activeToast.tone}
          onDismiss={dismissToast}
        >
          {activeToast.message}
        </AuraToast>
      ) : null}

      <div className="code-action-row">
        <CodeModal
          code={auraToastReactCode}
          label="AuraToast component"
          language="tsx"
          triggerLabel="TSX code"
        />
        <CodeModal
          code={auraToastCssCode}
          label="AuraToast styles"
          language="css"
          triggerLabel="CSS code"
        />
        <CodeModal
          code={auraToastUsageCode}
          label="Toast usage"
          language="tsx"
          triggerLabel="Usage code"
        />
      </div>
    </section>
  );
}
