import { getSummary, getSuppliers } from "@/lib/api";
import RiskBadge from "@/components/RiskBadge";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default async function AnalysisPage() {
  const suppliers = await getSuppliers();
  const summary = await getSummary();

  // Find boundary suppliers (scores 25–35 low/medium boundary, 55–65 medium/high, 75–85 high/critical)
  const boundary = suppliers.filter((s: { overall_risk_score: number; }) =>
    (s.overall_risk_score >= 24 && s.overall_risk_score <= 36) ||
    (s.overall_risk_score >= 54 && s.overall_risk_score <= 66) ||
    (s.overall_risk_score >= 74 && s.overall_risk_score <= 86)
  ).slice(0, 8);

  const dist = summary.risk_distribution;
  const total = summary.total_suppliers;

  // Average factor scores per level
  const levels = ["low", "medium", "high", "critical"];
  const avgByLevel = levels.map(level => {
    const group = suppliers.filter((s: { overall_risk_level: string; }) => s.overall_risk_level === level);
    if (!group.length) return { level, avgSupplier: 0, avgTransport: 0, avgDemand: 0, avgOverall: 0 };
    return {
      level,
      avgSupplier: +(group.reduce((a: any, b: { supplier_risk_score: any; }) => a + b.supplier_risk_score, 0) / group.length).toFixed(1),
      avgTransport: +(group.reduce((a: any, b: { transportation_delay_risk: any; }) => a + b.transportation_delay_risk, 0) / group.length).toFixed(1),
      avgDemand: +(group.reduce((a: any, b: { demand_uncertainty: any; }) => a + b.demand_uncertainty, 0) / group.length).toFixed(1),
      avgOverall: +(group.reduce((a: any, b: { overall_risk_score: any; }) => a + b.overall_risk_score, 0) / group.length).toFixed(1),
    };
  });

  return (
    <div style={{ padding: "var(--space-8)", maxWidth: 1100 }}>

      {/* Header */}
      <div style={{ marginBottom: "var(--space-8)" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-2)" }}>
          Why Fuzzy Logic?
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, lineHeight: 1.1, marginBottom: "var(--space-3)" }}>
          Fuzzy Inference Analysis
        </h1>
        <p style={{ color: "var(--text-muted)", maxWidth: 600, lineHeight: 1.7, fontSize: "var(--text-sm)" }}>
          This page explains why a fuzzy logic system was a better fit for supply chain
          risk than simple threshold-based scoring — and visualizes how the engine
          produces graduated, human-like judgments from imprecise inputs.
        </p>
      </div>

      {/* Why Fuzzy Logic — 3 Pillars */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)", marginBottom: "var(--space-8)" }}>
        {[
          {
            title: "Handles Imprecision",
            color: "#1d4ed8",
            bg: "#eff6ff",
            border: "#bfdbfe",
            text: `Supply chain variables are rarely precise. "Supplier reliability of 65" is not clearly safe or risky — it sits in an overlap zone. Fuzzy logic handles this naturally using partial membership rather than forcing a hard cutoff.`,
          },
          {
            title: "Mirrors Expert Judgment",
            color: "#7c3aed",
            bg: "#f5f3ff",
            border: "#ddd6fe",
            text: `When a supply chain manager says "this supplier is somewhat risky," they're reasoning in fuzzy terms. Fuzzy inference encodes this linguistic reasoning into mathematical rules, matching how humans actually think about risk.`,
          },
          {
            title: "Smooth Output Zones",
            color: "#0891b2",
            bg: "#ecfeff",
            border: "#a5f3fc",
            text: `Binary scoring (if score > 70, then high) creates abrupt jumps. A supplier scoring 69.9 would be misclassified. Fuzzy membership functions create gradual transitions so risk labels reflect the true closeness to each zone boundary.`,
          },
        ].map(p => (
          <div key={p.title} style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: "var(--radius-xl)", padding: "var(--space-5)" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: p.color, marginBottom: "var(--space-3)" }} />
            <h3 style={{ fontSize: "var(--text-base)", fontWeight: 700, marginBottom: "var(--space-3)", color: p.color }}>{p.title}</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>{p.text}</p>
          </div>
        ))}
      </div>

      {/* Crisp vs Fuzzy Comparison */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-sm)", marginBottom: "var(--space-8)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: "var(--space-2)" }}>
          Crisp Threshold vs Fuzzy Inference
        </h2>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-5)", maxWidth: 620 }}>
          The key difference: with crisp thresholds, two suppliers with scores 59.9 and 60.1 get completely different labels. With fuzzy logic, the transition is smooth — both are "partially medium, partially high."
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-5)" }}>
          {/* Crisp */}
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "var(--radius-lg)", padding: "var(--space-4)" }}>
            <p style={{ fontWeight: 700, color: "#dc2626", fontSize: "var(--text-sm)", marginBottom: "var(--space-3)" }}>❌ Crisp / Binary Thresholds</p>
            <div style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 2, color: "var(--text-muted)", background: "#fff", borderRadius: "var(--radius-md)", padding: "var(--space-3)" }}>
              <div>if score &lt; 30 → LOW</div>
              <div>if score &lt; 60 → MEDIUM</div>
              <div>if score &lt; 80 → HIGH</div>
              <div>else → CRITICAL</div>
              <br/>
              <div style={{ color: "#dc2626" }}>Score 59.9 → MEDIUM ✗</div>
              <div style={{ color: "#dc2626" }}>Score 60.1 → HIGH ✗</div>
              <div style={{ color: "#dc2626" }}>These are treated as completely different</div>
            </div>
          </div>
          {/* Fuzzy */}
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "var(--radius-lg)", padding: "var(--space-4)" }}>
            <p style={{ fontWeight: 700, color: "#16a34a", fontSize: "var(--text-sm)", marginBottom: "var(--space-3)" }}>✅ Fuzzy Inference System</p>
            <div style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 2, color: "var(--text-muted)", background: "#fff", borderRadius: "var(--radius-md)", padding: "var(--space-3)" }}>
              <div>µ_medium(60) = 0.62</div>
              <div>µ_high(60)   = 0.38</div>
              <div>Defuzzify → output score</div>
              <br/>
              <div style={{ color: "#16a34a" }}>Score 59.9 → Medium (0.65), High (0.35) ✓</div>
              <div style={{ color: "#16a34a" }}>Score 60.1 → Medium (0.63), High (0.37) ✓</div>
              <div style={{ color: "#16a34a" }}>Smooth, proportional transition</div>
            </div>
          </div>
        </div>
      </div>

      {/* Average factor scores per level */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-sm)", marginBottom: "var(--space-8)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: "var(--space-2)" }}>
          Average Factor Scores by Risk Level
        </h2>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-5)" }}>
          This shows how multiple input factors combine in the fuzzy inference to determine an output level. Notice that no single factor alone determines the output — all three contribute.
        </p>
        <table>
          <thead style={{ background: "var(--surface-2)" }}>
            <tr>
              {["Risk Level", "Avg Supplier Risk Score", "Avg Transport Risk", "Avg Demand Uncertainty", "Avg Overall Score"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--border)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {avgByLevel.map((row, i) => (
              <tr key={row.level} style={{ background: i % 2 === 0 ? "var(--surface)" : "var(--surface-2)", borderBottom: "1px solid var(--divider)" }}>
                <td style={{ padding: "12px 14px" }}><RiskBadge level={row.level} size="md" /></td>
                <td style={{ padding: "12px 14px", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{row.avgSupplier}</td>
                <td style={{ padding: "12px 14px", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{row.avgTransport}</td>
                <td style={{ padding: "12px 14px", fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{row.avgDemand}</td>
                <td style={{ padding: "12px 14px", fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{row.avgOverall}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Boundary Zone Suppliers */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-sm)", marginBottom: "var(--space-8)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: "var(--space-2)" }}>
          Boundary Zone Suppliers
        </h2>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-2)", maxWidth: 620 }}>
          These suppliers fall near the transition boundaries between risk levels (scores 24–36, 54–66, 74–86). In a crisp system, a single-point shift would change their label entirely.
          <strong style={{ color: "var(--text-primary)" }}> Fuzzy logic preserves the ambiguity</strong> — their label reflects proportional membership in two zones.
        </p>
        <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "var(--radius-md)", padding: "var(--space-3) var(--space-4)", marginBottom: "var(--space-4)" }}>
          <p style={{ fontSize: "var(--text-xs)", color: "#92400e", fontWeight: 600 }}>
            💡 A supplier with score 29.7 is not just "low" — they have ~70% low membership and ~30% medium membership. The defuzzified label is "low" but the engine tracks both.
          </p>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead style={{ background: "var(--surface-2)" }}>
              <tr>
                {["Supplier", "Supplier Risk", "Transport Risk", "Demand Risk", "Overall Score", "Level", "Boundary Note"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {boundary.map((s: { overall_risk_score: any; supplier_id: Key | null | undefined; supplier_name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; supplier_risk_level: string; transport_risk_level: string; demand_risk_level: string; overall_risk_level: string; }, i: number) => {
                const score = s.overall_risk_score;
                let note = "";
                if (score >= 24 && score <= 36) note = "Low ↔ Medium boundary";
                else if (score >= 54 && score <= 66) note = "Medium ↔ High boundary";
                else note = "High ↔ Critical boundary";
                return (
                  <tr key={s.supplier_id} style={{ background: i % 2 === 0 ? "var(--surface)" : "var(--surface-2)", borderBottom: "1px solid var(--divider)" }}>
                    <td style={{ padding: "12px 14px", fontWeight: 600, fontSize: "var(--text-sm)", whiteSpace: "nowrap" }}>{s.supplier_name}</td>
                    <td style={{ padding: "12px 14px" }}><RiskBadge level={s.supplier_risk_level} /></td>
                    <td style={{ padding: "12px 14px" }}><RiskBadge level={s.transport_risk_level} /></td>
                    <td style={{ padding: "12px 14px" }}><RiskBadge level={s.demand_risk_level} /></td>
                    <td style={{ padding: "12px 14px", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{score.toFixed(2)}</td>
                    <td style={{ padding: "12px 14px" }}><RiskBadge level={s.overall_risk_level} size="md" /></td>
                    <td style={{ padding: "12px 14px", fontSize: "var(--text-xs)", color: "#d97706", fontWeight: 600 }}>{note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Membership Function Description */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-sm)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: "var(--space-5)" }}>
          Fuzzy Membership Functions Used
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "var(--space-5)" }}>
          {[
            { title: "Input Variables (0–100)", items: ["Low: trimf [0, 0, 35] — peaks at 0, fades to 0 at 35", "Medium: trimf [25, 50, 75] — peaks at 50, symmetric overlap with low and high", "High: trimf [65, 100, 100] — rises from 65, peaks and holds at 100"] },
            { title: "Output Variable — Overall Risk", items: ["Low: trimf [0, 0, 30]", "Medium: trimf [20, 45, 65]", "High: trimf [55, 72, 88]", "Critical: trimf [80, 100, 100]", "Defuzzification: centroid method"] },
            { title: "Key Fuzzy Rules", items: ["IF supplier=low AND transport=low AND demand=low → low", "IF any factor=medium → medium (partial activation)", "IF supplier=high AND transport=medium → high", "IF supplier=high AND transport=high → critical", "IF transport=high AND demand=high → critical"] },
            { title: "Why Triangular MFs?", items: ["Simple and computationally light — important for 150+ rows", "Linear slope gives proportional partial membership", "Overlap zones at 25–35 and 65–75 create smooth transitions", "Adequate for supply chain domain where exact function shape is unknown"] },
          ].map(card => (
            <div key={card.title} style={{ background: "var(--surface-2)", border: "1px solid var(--divider)", borderRadius: "var(--radius-lg)", padding: "var(--space-4)" }}>
              <h3 style={{ fontSize: "var(--text-sm)", fontWeight: 700, marginBottom: "var(--space-3)" }}>{card.title}</h3>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                {card.items.map(item => (
                  <li key={item} style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", display: "flex", gap: "var(--space-2)", lineHeight: 1.6 }}>
                    <span style={{ color: "var(--primary)", flexShrink: 0, marginTop: 2 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}