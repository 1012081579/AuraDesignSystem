import { ColorSystem } from "@/components/docs/color-system";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

export default function ColorsPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Colors"
      description="Primitive scales and semantic roles for a dark-first interface."
    >
      <PageHeader
        eyebrow="Foundations"
        title="Colors"
        description="Aura uses black as the product canvas, then layers neutral surfaces, accent color, and signal colors through semantic tokens."
      />
      <ColorSystem />
    </DocsShell>
  );
}
