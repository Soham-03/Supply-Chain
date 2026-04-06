import { getSuppliers, type Supplier } from "@/lib/api";
import RiskBadge from "@/components/RiskBadge";
import Link from "next/link";

const LEVELS = ["all", "low", "medium", "high", "critical"] as const;

const META: Record<string, { color: string; bg: string; border: string }> = {
  all:      { color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
  low:      { color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
  medium:   { color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
  high:     { color: "#ea580c", bg: "#fff7ed", border: "#fed7aa" },
  critical: { color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
};

const CONTEXT: Record<string, string> = {
  low:      "These suppliers have high reliability and low disruption pressure across all factors.",
  medium:   "Moderate risk across one or more factors — worth monitoring but not critical.",
  high:     "One or more fuzzy inputs are significantly elevated. Intervention may be required.",
  critical: "All or most fuzzy inputs are in high risk bands. Immediate mitigation recommended.",
};

export default async function SuppliersPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string }>;
}) {
  const { level } = await searchParams;
  const suppliers: Supplier[] = await getSuppliers();
  const active = level || "all";
  const filtered = active === "all"
    ? suppliers
    : suppliers.filter((s: Supplier) => s.overall_risk_level === active);

  const countByLevel = (["low", "medium", "high", "critical"] as const).reduce(
    (acc, l) => {
      acc[l] = suppliers.filter((s: Supplier) => s.overall_risk_level === l).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div style={{ padding: "var(--space-8)", maxWidth: 1200 }}>

      {/* Header */}
      <div style={{ marginBottom: "var(--space-6)" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-2)" }}>
          Risk Assessment
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, marginBottom: "var(--space-2)" }}>
          Suppliers
        </h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", maxWidth: 520 }}>
          Filter by risk category to see which suppliers fall into each fuzzy output band.
          Each badge reflects a factor-level fuzzy classification, not a hard threshold.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginBottom: "var(--space-6)" }}>
        {LEVELS.map(lvl => {
          const isActive = active === lvl;
          const count = lvl === "all" ? suppliers.length : countByLevel[lvl];
          const meta = META[lvl];
          return (
            <Link
              key={lvl}
              href={lvl === "all" ? "/suppliers" : `/suppliers?level=${lvl}`}
              style={{
                display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
                padding: "8px 14px", borderRadius: "var(--radius-full)",
                fontSize: "var(--text-sm)", fontWeight: isActive ? 700 : 500,
                border: `1px solid ${isActive ? meta.border : "var(--border)"}`,
                background: isActive ? meta.bg : "var(--surface)",
                color: isActive ? meta.color : "var(--text-muted)",
                transition: "all var(--transition)", textDecoration: "none",
                boxShadow: isActive ? "var(--shadow-sm)" : "none",
              }}
            >
              <span style={{
                width: 7, height: 7, borderRadius: "50%",
                background: isActive ? meta.color : "var(--text-faint)",
                flexShrink: 0,
              }} />
              {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
              <span style={{
                background: isActive ? meta.color : "var(--surface-offset)",
                color: isActive ? "white" : "var(--text-muted)",
                borderRadius: "var(--radius-full)", padding: "1px 8px",
                fontSize: "var(--text-xs)", fontWeight: 700,
              }}>
                {count}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Context Banner */}
      {active !== "all" && (
        <div style={{
          background: META[active].bg, border: `1px solid ${META[active].border}`,
          borderRadius: "var(--radius-lg)", padding: "var(--space-4) var(--space-5)",
          marginBottom: "var(--space-5)", display: "flex", gap: "var(--space-3)", alignItems: "flex-start",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: META[active].color, flexShrink: 0, marginTop: 5 }} />
          <div>
            <p style={{ fontSize: "var(--text-sm)", color: META[active].color, fontWeight: 700, marginBottom: 2 }}>
              {filtered.length} supplier{filtered.length !== 1 ? "s" : ""} in the{" "}
              <span style={{ textTransform: "capitalize" }}>{active}</span> risk category
            </p>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
              {CONTEXT[active]}
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)",
      }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead style={{ background: "var(--surface-2)" }}>
              <tr>
                {["ID", "Supplier", "Reliability", "Supplier Risk", "Transport Risk", "Demand Risk", "Overall Score", "Overall Level"].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s: Supplier, i: number) => (
                <tr key={s.supplier_id} style={{
                  background: i % 2 === 0 ? "var(--surface)" : "var(--surface-2)",
                }}>
                  <td style={{ color: "var(--text-faint)", fontFamily: "monospace", fontSize: "var(--text-xs)" }}>
                    {s.supplier_id}
                  </td>
                  <td style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{s.supplier_name}</td>
                  <td style={{ color: "var(--text-muted)" }}>{s.supplier_reliability}</td>
                  <td><RiskBadge level={s.supplier_risk_level} /></td>
                  <td><RiskBadge level={s.transport_risk_level} /></td>
                  <td><RiskBadge level={s.demand_risk_level} /></td>
                  <td style={{ fontWeight: 700 }}>{s.overall_risk_score.toFixed(1)}</td>
                  <td><RiskBadge level={s.overall_risk_level} size="md" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ padding: "var(--space-16)", textAlign: "center", color: "var(--text-faint)" }}>
            <p style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>No suppliers found</p>
            <p style={{ fontSize: "var(--text-sm)" }}>No suppliers fall into this risk category.</p>
          </div>
        )}
      </div>

      {/* Footer note */}
      <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>
        Showing {filtered.length} of {suppliers.length} suppliers.
        Risk levels are computed using fuzzy inference — not hard thresholds.
      </p>
    </div>
  );
}