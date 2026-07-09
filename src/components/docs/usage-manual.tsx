import { usageCode } from "@/content/docs";
import { CodeDisclosure } from "@/components/code-disclosure";
import { SectionHeader } from "@/components/docs/section-header";

const rules = [
  {
    number: "01",
    title: "Use semantic color first",
    body: "Screens and components should reference aura-bg, aura-surface, aura-border, aura-fg, and other semantic names before primitive hex values.",
  },
  {
    number: "02",
    title: "Keep type roles narrow",
    body: "Use heading, label, copy, and code tokens for their intended roles instead of inventing one-off sizes inside components.",
  },
  {
    number: "03",
    title: "Show code beside preview",
    body: "Every component page should pair visual states with copy-ready React and Tailwind code so teams can adopt it quickly.",
  },
];

export function UsageManual() {
  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Manual"
        title="Usage Manual"
        description="Aura is built for repeatable product work. Choose semantic tokens first, keep component APIs narrow, and keep page-specific composition outside shared primitives."
      />

      <div className="rule-grid">
        {rules.map((rule) => (
          <div key={rule.number}>
            <span>{rule.number}</span>
            <h3>{rule.title}</h3>
            <p>{rule.body}</p>
          </div>
        ))}
      </div>

      <CodeDisclosure code={usageCode} label="React usage" language="tsx" />
    </section>
  );
}
