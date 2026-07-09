import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";
import { TypeSystem } from "@/components/docs/type-system";

export default function TypographyPage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Typography"
      description="A precise type scale for desktop product documentation."
    >
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        description="Typography should carry most of the hierarchy. Aura keeps the scale narrow, uses restrained weight, and reserves mono for tokens, code, metrics, and identifiers."
      />
      <TypeSystem />
    </DocsShell>
  );
}
