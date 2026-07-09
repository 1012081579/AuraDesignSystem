import {
  colorScales,
  colorTokenCode,
  semanticTokens,
} from "@/content/docs";
import { CodeDisclosure } from "@/components/code-disclosure";
import { SectionHeader } from "@/components/docs/section-header";

export function ColorSystem() {
  return (
    <section className="content-section">
      <SectionHeader
        eyebrow="Foundations"
        title="Colors"
        description="Aura separates primitive scales from semantic tokens. Product code should reach for semantic names first, so brand changes and theme work stay centralized."
      />

      <div className="scale-grid">
        {colorScales.map((scale) => (
          <section className="scale-row" key={scale.name}>
            <div>
              <h3>{scale.name}</h3>
              <p>{scale.description}</p>
            </div>
            <div className="swatch-grid">
              {scale.stops.map((stop) => (
                <div className="swatch-cell" key={`${scale.name}-${stop.step}`}>
                  <span style={{ backgroundColor: stop.hex }} />
                  <strong>{stop.step}</strong>
                  <code>{stop.hex}</code>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="token-table">
        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {semanticTokens.map((token) => (
              <tr key={token.token}>
                <td>
                  <code>{token.token}</code>
                </td>
                <td>
                  <span
                    className="inline-swatch"
                    style={{ backgroundColor: token.value }}
                  />
                  {token.value}
                </td>
                <td>{token.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CodeDisclosure
        code={colorTokenCode}
        defaultOpen
        label="Aura color tokens"
        language="css"
      />
    </section>
  );
}
