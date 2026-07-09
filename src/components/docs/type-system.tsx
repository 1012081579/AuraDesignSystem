import { typeTokenCode, typeTokens } from "@/content/docs";
import { CodeDisclosure } from "@/components/code-disclosure";
import { SectionHeader } from "@/components/docs/section-header";

export function TypeSystem() {
  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Foundations"
        title="Typography"
        description="Aura uses Archivo Black for headings, Outfit for interface text, and Geist Mono for code, tokens, metrics, and identifiers. The scale is intentionally compact for desktop product surfaces."
      />

      <div className="type-samples">
        <div className="type-sample type-sample--display">
          Design with quiet force.
        </div>
        <div className="type-sample type-sample--heading">
          Every screen uses the same rhythm.
        </div>
        <div className="type-sample type-sample--copy">
          Semantic names describe intent, while primitive values stay available
          for system authors.
        </div>
        <div className="type-sample type-sample--code">
          --aura-accent: #3653f8;
        </div>
      </div>

      <div className="token-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Size</th>
              <th>Line</th>
              <th>Weight</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            {typeTokens.map((token) => (
              <tr key={token.name}>
                <td>
                  <code>{token.name}</code>
                </td>
                <td>{token.size}</td>
                <td>{token.lineHeight}</td>
                <td>{token.weight}</td>
                <td>{token.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CodeDisclosure
        code={typeTokenCode}
        label="Aura type tokens"
        language="css"
      />
    </section>
  );
}
