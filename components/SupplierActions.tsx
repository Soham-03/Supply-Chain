"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupplier, updateSupplier, deleteSupplier, type Supplier } from "@/lib/api";
import RiskBadge from "@/components/RiskBadge";

type Mode = "add" | "edit" | "delete" | null;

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

type FormData = {
  supplier_id: string; supplier_name: string;
  supplier_reliability: string; transportation_delay_risk: string; demand_uncertainty: string;
};

const empty: FormData = {
  supplier_id: "", supplier_name: "",
  supplier_reliability: "", transportation_delay_risk: "", demand_uncertainty: "",
};

export default function SupplierActions({ suppliers }: { suppliers: Supplier[] }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(null);
  const [form, setForm] = useState<FormData>(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState("");

  const close = () => { setMode(null); setForm(empty); setError(""); setDeleteId(""); };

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

  const openDelete = (id: string) => { setDeleteId(id); setMode("delete"); };

  const set = (k: keyof FormData, v: string) => setForm(f => ({ ...f, [k]: v }));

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
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteSupplier(deleteId);
      close();
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Add button */}
      <button
        onClick={() => { setForm(empty); setMode("add"); }}
        style={{
          display: "inline-flex", alignItems: "center", gap: "var(--space-2)",
          padding: "8px 16px", borderRadius: "var(--radius-md)",
          background: "var(--primary)", color: "white",
          fontSize: "var(--text-sm)", fontWeight: 600,
          border: "none", cursor: "pointer",
        }}
      >
        + Add Supplier
      </button>

      {/* Inline action buttons rendered per row — passed as render prop via children */}
      <div style={{ display: "none" }} id="supplier-actions-registry">
        {suppliers.map(s => (
          <div key={s.supplier_id} data-id={s.supplier_id}>
            <button onClick={() => openEdit(s)}>Edit</button>
            <button onClick={() => openDelete(s.supplier_id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* Modal overlay */}
      {mode && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 1000, padding: "var(--space-4)",
        }}
          onClick={e => { if (e.target === e.currentTarget) close(); }}
        >
          <div style={{
            background: "var(--surface)", borderRadius: "var(--radius-xl)",
            padding: "var(--space-6)", width: "100%", maxWidth: 480,
            boxShadow: "var(--shadow-lg)", border: "1px solid var(--border)",
          }}>
            {/* Modal header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-5)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700 }}>
                {mode === "add" ? "Add New Supplier" : mode === "edit" ? "Edit Supplier" : "Delete Supplier"}
              </h2>
              <button onClick={close} style={{ fontSize: 20, color: "var(--text-faint)", lineHeight: 1 }}>✕</button>
            </div>

            {/* Delete confirmation */}
            {mode === "delete" ? (
              <>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-5)", lineHeight: 1.7 }}>
                  Are you sure you want to delete <strong>{deleteId}</strong>?
                  This will permanently remove them from the CSV dataset.
                </p>
                {error && <p style={{ color: "var(--critical)", fontSize: "var(--text-xs)", marginBottom: "var(--space-3)" }}>{error}</p>}
                <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "flex-end" }}>
                  <button onClick={close} style={{ padding: "8px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", fontSize: "var(--text-sm)", fontWeight: 600, background: "var(--surface-2)", cursor: "pointer" }}>Cancel</button>
                  <button onClick={handleDelete} disabled={loading} style={{ padding: "8px 16px", borderRadius: "var(--radius-md)", background: "#dc2626", color: "white", fontSize: "var(--text-sm)", fontWeight: 600, border: "none", cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
                    {loading ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </>
            ) : (
              /* Add / Edit form */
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
                    <input style={inputStyle} type="number" min={0} max={100} placeholder="e.g. 85" value={form.supplier_reliability} onChange={e => set("supplier_reliability", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Transportation Delay Risk <span style={{ color: "var(--text-faint)", fontWeight: 400 }}>(0–100, higher = more risky)</span></label>
                    <input style={inputStyle} type="number" min={0} max={100} placeholder="e.g. 30" value={form.transportation_delay_risk} onChange={e => set("transportation_delay_risk", e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Demand Uncertainty <span style={{ color: "var(--text-faint)", fontWeight: 400 }}>(0–100, higher = more uncertain)</span></label>
                    <input style={inputStyle} type="number" min={0} max={100} placeholder="e.g. 45" value={form.demand_uncertainty} onChange={e => set("demand_uncertainty", e.target.value)} />
                  </div>
                </div>

                <p style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", marginTop: "var(--space-3)", lineHeight: 1.5 }}>
                  Risk levels will be computed automatically by the fuzzy inference engine.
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
    </>
  );
}

// Separate tiny component for per-row Edit/Delete buttons
export function RowActions({ supplier, onEdit, onDelete }: {
  supplier: Supplier;
  onEdit: (s: Supplier) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div style={{ display: "flex", gap: "var(--space-2)" }}>
      <button
        onClick={() => onEdit(supplier)}
        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)", fontSize: "var(--text-xs)", fontWeight: 600, background: "var(--surface-2)", cursor: "pointer", color: "var(--primary)" }}
      >
        Edit
      </button>
      <button
        onClick={() => onDelete(supplier.supplier_id)}
        style={{ padding: "4px 10px", borderRadius: "var(--radius-sm)", border: "1px solid #fecaca", fontSize: "var(--text-xs)", fontWeight: 600, background: "#fef2f2", cursor: "pointer", color: "#dc2626" }}
      >
        Delete
      </button>
    </div>
  );
}