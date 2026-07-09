import Link from "next/link";
import { DocsShell } from "@/components/docs/docs-shell";
import { PageHeader } from "@/components/docs/page-header";

const foundationCards = [
  {
    title: "Color tokens",
    body: "A light neutral palette with primitive scales and semantic roles for surfaces, borders, text, focus, and system states.",
    href: "/colors",
  },
  {
    title: "Typography tokens",
    body: "A compact Archivo Black and Outfit type scale for product documentation, dense tables, labels, and code-heavy surfaces.",
    href: "/typography",
  },
  {
    title: "Usage manual",
    body: "Operating rules for extending Aura without turning one-off page decisions into component API debt.",
    href: "/usage",
  },
];

export default function Home() {
  return (
    <DocsShell
      sectionLabel="Aura Design / Introduction"
      description="A route-based design system workspace for foundations, components, and copy-ready code."
    >
      <PageHeader
        eyebrow="Introduction"
        title="Aura Design System"
        description="Aura is a desktop-first design system for building consistent product interfaces. It starts with color tokens, type tokens, reusable documentation patterns, and component pages that pair preview with code."
        principles={[
          "Light neutral interface",
          "Semantic tokens",
          "Route-based docs",
        ]}
      />

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">Architecture</p>
          <h2>Built for extension</h2>
          <p>
            Pages are composed from shared documentation components and content
            data. New foundations or components can be added by creating a route,
            adding navigation metadata, and composing the existing blocks.
          </p>
        </div>

        <div className="overview-grid">
          {foundationCards.map((card) => (
            <Link className="overview-card" href={card.href} key={card.href}>
              <span>{card.title}</span>
              <p>{card.body}</p>
            </Link>
          ))}
        </div>
      </section>
    </DocsShell>
  );
}
