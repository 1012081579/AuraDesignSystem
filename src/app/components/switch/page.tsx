import { SwitchShowcase } from "@/components/docs/switch-showcase";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

export default function SwitchPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Components / Switch"
      description="A button-built segmented control for compact view changes."
    >
      <PageHeader
        eyebrow="Components"
        title="Switch"
        description="Aura Switch translates the raised pill reference into a reusable segmented control with a persistent glass thumb, button-based options, and an elastic slide between states."
      />
      <SwitchShowcase />
    </DocsShell>
  );
}
