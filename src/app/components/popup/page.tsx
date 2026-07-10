import { PopupShowcase } from "@/components/docs/popup-showcase";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

export default function PopupPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Components / Popup"
      description="A top-screen feedback popup built from Aura Button material."
    >
      <PageHeader
        eyebrow="Components"
        title="Popup"
        description="Aura Popup turns the button glass material into a lightweight top-screen feedback surface for action confirmations."
      />
      <PopupShowcase />
    </DocsShell>
  );
}
