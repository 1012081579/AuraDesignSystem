import { ButtonShowcase } from "@/components/docs/button-showcase";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

export default function ButtonPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Components / Button"
      description="A glass pill button based on the supplied Uiverse source."
    >
      <PageHeader
        eyebrow="Components"
        title="Button"
        description="Aura Button now follows the supplied glass pill pattern: a wrapper, a real button surface, and a detached shadow layer. It keeps the same variant and size API for the rest of the design system."
      />
      <ButtonShowcase />
    </DocsShell>
  );
}
