import { getSummary, getSuppliers, type Supplier } from "@/lib/api";
import RiskBadge from "@/components/RiskBadge";
import RiskCategoryCards from "@/components/RiskCategoryCards";
import Link from "next/link";

const LEVELS = ["low", "medium", "high", "critical"] as const;
const LEVEL_META = {
  low:      { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0", label: "Low Risk",      desc: "Stable, reliable" },
  medium:   { color: "#d97706", bg: "#fffbeb", border: "#fde68a", label: "Medium Risk",   desc: "Monitor closely" },
  high:     { color: "#ea580c", bg: "#fff7ed", border: "#fed7aa", label: "High Risk",     desc: "Intervention needed" },
  critical: { color: "#dc2626", bg: "#fef2f2", border: "#fecaca", label: "Critical Risk", desc: "Immediate action" },
};

export default async function HomePage() {
  const summary = await getSummary();
  const suppliers: Supplier[] = await getSuppliers();
  const dist = summary.risk_distribution;

  const topCritical: Supplier[] = suppliers
    .filter((s: Supplier) => s.overall_risk_level === "critical")
    .sort((a: Supplier, b: Supplier) => b.overall_risk_score - a.overall_risk_score)
    .slice(0, 5);

  return (
    <div style={{ padding: "var(--space-8)", maxWidth: 1200 }}>

      {/* Page Header */}
      <div style={{ marginBottom: "var(--space-8)" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-2)" }}>
          Fuzzy Logic Risk Engine
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, lineHeight: 1.1, marginBottom: "var(--space-3)" }}>
          Supply Chain Disruption<br/>Risk Overview
        </h1>
        <p style={{ color: "var(--text-muted)", maxWidth: 540, lineHeight: 1.7, fontSize: "var(--text-sm)" }}>
          Each supplier's disruption risk is computed using a fuzzy inference system
          with three input variables: supplier reliability, transportation delay, and
          demand uncertainty. Outputs are graduated — not hard cut.
        </p>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-4)", marginBottom: "var(--space-8)" }}>
        {[
          { label: "Total Suppliers", value: summary.total_suppliers, sub: "in dataset" },
          { label: "Average Risk Score", value: summary.average_overall_risk_score.toFixed(1), sub: "out of 100" },
          { label: "Critical Suppliers", value: dist.critical, sub: "need immediate action" },
          { label: "Safe Suppliers", value: dist.low, sub: "within acceptable range" },
        ].map(kpi => (
          <div key={kpi.label} style={{
            background: "var(--surface)", border: "1px solid var(--border)",
            borderRadius: "var(--radius-xl)", padding: "var(--space-5)",
            boxShadow: "var(--shadow-sm)",
          }}>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginBottom: "var(--space-2)", fontWeight: 500 }}>{kpi.label}</p>
            <p style={{ fontSize: "var(--text-xl)", fontWeight: 700, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{kpi.value}</p>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", marginTop: "var(--space-1)" }}>{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Risk Category Cards — Client Component for hover interactivity */}
      <div style={{ marginBottom: "var(--space-8)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: "var(--space-4)" }}>Risk Categories</h2>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-5)", maxWidth: 560 }}>
          Click any category to see the suppliers that fall under it. Fuzzy logic means
          a supplier with score 59.8 sits in "medium" with partial membership in "high" — unlike a binary threshold.
        </p>
        <RiskCategoryCards
          levels={LEVELS}
          meta={LEVEL_META}
          dist={dist}
          total={summary.total_suppliers}
        />
      </div>

      {/* Top Critical Suppliers */}
      {topCritical.length > 0 && (
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", boxShadow: "var(--shadow-sm)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-5)" }}>
            <div>
              <h2 style={{ fontSize: "var(--text-lg)", fontWeight: 700 }}>Critical Suppliers — Immediate Attention</h2>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginTop: 4 }}>Highest overall fuzzy risk scores</p>
            </div>
            <Link href="/suppliers?level=critical" style={{ fontSize: "var(--text-xs)", color: "var(--primary)", fontWeight: 600 }}>View all →</Link>
          </div>
          <table>
            <thead>
              <tr>
                {["ID", "Supplier", "Reliability", "Transport Risk", "Demand Uncertainty", "Overall Score", "Level"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--divider)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topCritical.map((s: Supplier, i: number) => (
                <tr key={s.supplier_id} style={{ background: i % 2 === 0 ? "transparent" : "var(--surface-2)" }}>
                  <td style={{ padding: "10px 12px", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontFamily: "monospace" }}>{s.supplier_id}</td>
                  <td style={{ padding: "10px 12px", fontWeight: 600, fontSize: "var(--text-sm)" }}>{s.supplier_name}</td>
                  <td style={{ padding: "10px 12px", fontSize: "var(--text-sm)", fontVariantNumeric: "tabular-nums" }}>{s.supplier_reliability}</td>
                  <td style={{ padding: "10px 12px", fontSize: "var(--text-sm)", fontVariantNumeric: "tabular-nums" }}>{s.transportation_delay_risk}</td>
                  <td style={{ padding: "10px 12px", fontSize: "var(--text-sm)", fontVariantNumeric: "tabular-nums" }}>{s.demand_uncertainty}</td>
                  <td style={{ padding: "10px 12px", fontWeight: 700, fontSize: "var(--text-sm)", color: "#dc2626", fontVariantNumeric: "tabular-nums" }}>{s.overall_risk_score.toFixed(1)}</td>
                  <td style={{ padding: "10px 12px" }}><RiskBadge level={s.overall_risk_level} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}