"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RiskBadge from "@/components/RiskBadge";
import { createSupplier, updateSupplier, deleteSupplier, type Supplier } from "@/lib/api";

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

type FormData = {
  supplier_id: string; supplier_name: string;
  supplier_reliability: string; transportation_delay_risk: string; demand_uncertainty: string;
};

const empty: FormData = {
  supplier_id: "", supplier_name: "",
  supplier_reliability: "", transportation_delay_risk: "", demand_uncertainty: "",
};

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "8px 12px",
  border: "1px solid var(--border)", borderRadius: "var(--radius-md)",
  fontSize: "var(--text-sm)", background: "var(--surface-2)",
  color: "var(--text-primary)", outline: "none",
};

const labelStyle: React.CSSProperties = {
  fontSize: "var(--text-xs)", fontWeight: 600,
  color: "var(--text-muted)", marginBottom: "var(--space-2)", display: "block",
};

export default function SuppliersClient({
  suppliers: initial,
  activeLevel,
}: {
  suppliers: Supplier[];
  activeLevel: string;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<"add" | "edit" | "delete" | null>(null);
  const [form, setForm] = useState<FormData>(empty);
  const [deleteId, setDeleteId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const close = () => { setMode(null); setForm(empty); setError(""); setDeleteId(""); };
  const set = (k: keyof FormData, v: string) => setForm(f => ({ ...f, [k]: v }));

  const openEdit = (s: Supplier) => {
    setForm({
      supplier_id: s.supplier_id,
      supplier_name: s.supplier_name,
      supplier_reliability: String(s.supplier_reliability),
      transportation_delay_risk: String(s.transportation_delay_risk),
      demand_uncertainty: String(s.demand_uncertainty),
    });
    setMode("edit");
  };

  const handleSubmit = async () => {
    setError(""); setLoading(true);
    try {
      const payload = {
        supplier_id: form.supplier_id,
        supplier_name: form.supplier_name,
        supplier_reliability: parseFloat(form.supplier_reliability),
        transportation_delay_risk: parseFloat(form.transportation_delay_risk),
        demand_uncertainty: parseFloat(form.demand_uncertainty),
      };
      if (mode === "add") await createSupplier(payload);
      if (mode === "edit") await updateSupplier(form.supplier_id, payload);
      close();
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally { setLoading(false); }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteSupplier(deleteId);
      close();
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally { setLoading(false); }
  };

  const filtered = activeLevel === "all"
    ? initial
    : initial.filter(s => s.overall_risk_level === activeLevel);

  const countByLevel = (["low", "medium", "high", "critical"] as const).reduce(
    (acc, l) => { acc[l] = initial.filter(s => s.overall_risk_level === l).length; return acc; },
    {} as Record<string, number>
  );

  return (
    <div style={{ padding: "var(--space-8)", maxWidth: 1200 }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-6)" }}>
        <div>
          <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-2)" }}>
            Risk Assessment
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, marginBottom: "var(--space-2)" }}>
            Suppliers
          </h1>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", maxWidth: 520 }}>
            Filter by risk category. Edit or delete existing suppliers, or add new ones.
            All changes persist directly to the dataset and fuzzy scores are recomputed instantly.
          </p>
        </div>
        <button
          onClick={() => { setForm(empty); setMode("add"); }}
          style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)", padding: "10px 18px", borderRadius: "var(--radius-md)", background: "var(--primary)", color: "white", fontSize: "var(--text-sm)", fontWeight: 600, border: "none", cursor: "pointer", flexShrink: 0, marginTop: "var(--space-6)" }}
        >
          + Add Supplier
        </button>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginBottom: "var(--space-6)" }}>
        {LEVELS.map(lvl => {
          const isActive = activeLevel === lvl;
          const count = lvl === "all" ? initial.length : countByLevel[lvl];
          const meta = META[lvl];
          return (
            <Link key={lvl} href={lvl === "all" ? "/suppliers" : `/suppliers?level=${lvl}`}
              style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)", padding: "8px 14px", borderRadius: "var(--radius-full)", fontSize: "var(--text-sm)", fontWeight: isActive ? 700 : 500, border: `1px solid ${isActive ? meta.border : "var(--border)"}`, background: isActive ? meta.bg : "var(--surface)", color: isActive ? meta.color : "var(--text-muted)", transition: "all var(--transition)", textDecoration: "none", boxShadow: isActive ? "var(--shadow-sm)" : "none" }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: isActive ? meta.color : "var(--text-faint)", flexShrink: 0 }} />
              {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
              <span style={{ background: isActive ? meta.color : "var(--surface-offset)", color: isActive ? "white" : "var(--text-muted)", borderRadius: "var(--radius-full)", padding: "1px 8px", fontSize: "var(--text-xs)", fontWeight: 700 }}>{count}</span>
            </Link>
          );
        })}
      </div>

      {/* Context Banner */}
      {activeLevel !== "all" && (
        <div style={{ background: META[activeLevel].bg, border: `1px solid ${META[activeLevel].border}`, borderRadius: "var(--radius-lg)", padding: "var(--space-4) var(--space-5)", marginBottom: "var(--space-5)", display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: META[activeLevel].color, flexShrink: 0, marginTop: 5 }} />
          <div>
            <p style={{ fontSize: "var(--text-sm)", color: META[activeLevel].color, fontWeight: 700, marginBottom: 2 }}>
              {filtered.length} supplier{filtered.length !== 1 ? "s" : ""} in the <span style={{ textTransform: "capitalize" }}>{activeLevel}</span> risk category
            </p>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{CONTEXT[activeLevel]}</p>
          </div>
        </div>
      )}

      {/* Table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead style={{ background: "var(--surface-2)" }}>
              <tr>
                {["ID", "Supplier", "Reliability", "Supplier Risk", "Transport Risk", "Demand Risk", "Overall Score", "Overall Level", "Actions"].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <tr key={s.supplier_id} style={{ background: i % 2 === 0 ? "var(--surface)" : "var(--surface-2)" }}>
                  <td style={{ color: "var(--text-faint)", fontFamily: "monospace", fontSize: "var(--text-xs)" }}>{s.supplier_id}</td>
                  <td style={{ fontWeight: 600, whiteSpace: "nowrap" }}>{s.supplier_name}</td>
                  <td style={{ color: "var(--text-muted)" }}>{s.supplier_reliability}</td>
                  <td><RiskBadge level={s.supplier_risk_level} /></td>
                  <td><RiskBadge level={s.transport_risk_level} /></td>
                  <td><RiskBadge level={s.demand_risk_level} /></td>
                  <td style={{ fontWeight: 700 }}>{s.overall_risk_score.toFixed(1)}</td>
                  <td><RiskBadge level={s.overall_risk_level} size="md" /></td>
                  <td>
                    <div style={{ display: "flex", gap: "var(--space-2)" }}>
                      <button onClick={() => openEdit(s)} style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", fontSize: "var(--text-xs)", fontWeight: 600, background: "var(--surface-2)", cursor: "pointer", color: "var(--primary)" }}>Edit</button>
                      <button onClick={() => { setDeleteId(s.supplier_id); setMode("delete"); }} style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)", border: "1px solid #fecaca", fontSize: "var(--text-xs)", fontWeight: 600, background: "#fef2f2", cursor: "pointer", color: "#dc2626" }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: "var(--space-16)", textAlign: "center", color: "var(--text-faint)" }}>
            <p style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-2)" }}>No suppliers found</p>
            <p style={{ fontSize: "var(--text-sm)" }}>No suppliers fall into this risk category.</p>
          </div>
        )}
      </div>

      <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>
        Showing {filtered.length} of {initial.length} suppliers. Risk levels are computed using fuzzy inference — not hard thresholds.
      </p>

      {/* Modal */}
      {mode && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "var(--space-4)" }}
          onClick={e => { if (e.target === e.currentTarget) close(); }}>
          <div style={{ background: "var(--surface)", borderRadius: "var(--radius-xl)", padding: "var(--space-6)", width: "100%", maxWidth: 480, boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)" }}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-5)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700 }}>
                {mode === "add" ? "Add New Supplier" : mode === "edit" ? `Edit — ${form.supplier_id}` : "Delete Supplier"}
              </h2>
              <button onClick={close} style={{ fontSize: 20, color: "var(--text-faint)", lineHeight: 1, cursor: "pointer" }}>✕</button>
            </div>

            {mode === "delete" ? (
              <>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-5)", lineHeight: 1.7 }}>
                  Are you sure you want to delete <strong>{deleteId}</strong>? This will permanently remove them from the CSV dataset.
                </p>
                {error && <p style={{ color: "#dc2626", fontSize: "var(--text-xs)", marginBottom: "var(--space-3)" }}>{error}</p>}
                <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "flex-end" }}>
                  <button onClick={close} style={{ padding: "8px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", fontSize: "var(--text-sm)", fontWeight: 600, background: "var(--surface-2)", cursor: "pointer" }}>Cancel</button>
                  <button onClick={handleDelete} disabled={loading} style={{ padding: "8px 16px", borderRadius: "var(--radius-md)", background: "#dc2626", color: "white", fontSize: "var(--text-sm)", fontWeight: 600, border: "none", cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
                    {loading ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                  {mode === "add" && (
                    <div>
                      <label style={labelStyle}>Supplier ID</label>
                      <input style={inputStyle} placeholder="e.g. S151" value={form.supplier_id} onChange={e => set("supplier_id", e.target.value)} />
                    </div>
                  )}
                  <div>
                    <label style={labelStyle}>Supplier Name</label>
                    <input style={inputStyle} placeholder="e.g. Apex Metals" value={form.supplier_name} onChange={e => set("supplier_name", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Supplier Reliability <span style={{ color: "var(--text-faint)", fontWeight: 400 }}>(0–100, higher = more reliable)</span></label>
                    <input style={inputStyle} type="number" min={0} max={100} placeholder="85" value={form.supplier_reliability} onChange={e => set("supplier_reliability", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Transportation Delay Risk <span style={{ color: "var(--text-faint)", fontWeight: 400 }}>(0–100, higher = more risky)</span></label>
                    <input style={inputStyle} type="number" min={0} max={100} placeholder="30" value={form.transportation_delay_risk} onChange={e => set("transportation_delay_risk", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Demand Uncertainty <span style={{ color: "var(--text-faint)", fontWeight: 400 }}>(0–100, higher = more uncertain)</span></label>
                    <input style={inputStyle} type="number" min={0} max={100} placeholder="45" value={form.demand_uncertainty} onChange={e => set("demand_uncertainty", e.target.value)} />
                  </div>
                </div>

                <p style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", marginTop: "var(--space-3)", lineHeight: 1.5 }}>
                  ✦ Risk levels are auto-computed by the fuzzy inference engine after saving.
                </p>

                {error && <p style={{ color: "#dc2626", fontSize: "var(--text-xs)", marginTop: "var(--space-3)" }}>{error}</p>}

                <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "flex-end", marginTop: "var(--space-5)" }}>
                  <button onClick={close} style={{ padding: "8px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", fontSize: "var(--text-sm)", fontWeight: 600, background: "var(--surface-2)", cursor: "pointer" }}>Cancel</button>
                  <button onClick={handleSubmit} disabled={loading} style={{ padding: "8px 16px", borderRadius: "var(--radius-md)", background: "var(--primary)", color: "white", fontSize: "var(--text-sm)", fontWeight: 600, border: "none", cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
                    {loading ? "Saving…" : mode === "add" ? "Add Supplier" : "Save Changes"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}