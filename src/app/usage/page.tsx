import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";
import { UsageManual } from "@/components/docs/usage-manual";

export default function UsagePage() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Usage Manual"
      description="Rules for applying tokens and extending the system safely."
    >
      <PageHeader
        eyebrow="Manual"
        title="Usage Manual"
        description="Use this page as the operating guide for building with Aura. It defines how tokens, components, and page composition should relate."
      />
      <UsageManual />
    </DocsShell>
  );
}
