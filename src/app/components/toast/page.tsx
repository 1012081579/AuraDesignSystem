import { ToastShowcase } from "@/components/docs/toast-showcase";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

export default function ToastPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Components / Toast"
      description="A bottom-right feedback toast built from Aura's rounded frame material."
    >
      <PageHeader
        eyebrow="Components"
        title="Toast"
        description="Aura Toast turns a default button action into a bottom-right status message with a long rounded card, light border, and soft shadow."
      />
      <ToastShowcase />
    </DocsShell>
  );
}
