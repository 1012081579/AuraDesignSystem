import { ClearableInputShowcase } from "@/components/docs/clearable-input-showcase";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

export default function ClearableInputPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Components / Clearable Input"
      description="A command-style input with keyboard hints styled as Aura buttons."
    >
      <PageHeader
        eyebrow="Components"
        title="Clearable Input"
        description="Aura Clearable Input turns the soft raised pill reference into a reusable search control with a calm glass surface and shortcut chips that share the Aura Button material."
      />
      <ClearableInputShowcase />
    </DocsShell>
  );
}
