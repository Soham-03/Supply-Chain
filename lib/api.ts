const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export type Supplier = {
  supplier_id: string;
  supplier_name: string;
  supplier_reliability: number;
  transportation_delay_risk: number;
  demand_uncertainty: number;
  supplier_risk_score: number;
  supplier_risk_level: string;
  transport_risk_level: string;
  demand_risk_level: string;
  overall_risk_score: number;
  overall_risk_level: string;
};

export type Summary = {
  total_suppliers: number;
  average_overall_risk_score: number;
  risk_distribution: Record<string, number>;
};

export async function getSummary(): Promise<Summary> {
  const res = await fetch(`${API_BASE}/risk/summary`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
}

export async function getSuppliers(): Promise<Supplier[]> {
  const res = await fetch(`${API_BASE}/risk/suppliers`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch suppliers");
  return res.json();
}

export async function createSupplier(data: {
  supplier_id: string; supplier_name: string;
  supplier_reliability: number; transportation_delay_risk: number; demand_uncertainty: number;
}): Promise<Supplier> {
  const res = await fetch(`${API_BASE}/risk/suppliers`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) { const e = await res.json(); throw new Error(e.detail || "Failed"); }
  return res.json();
}

export async function updateSupplier(id: string, data: {
  supplier_name: string; supplier_reliability: number;
  transportation_delay_risk: number; demand_uncertainty: number;
}): Promise<Supplier> {
  const res = await fetch(`${API_BASE}/risk/suppliers/${id}`, {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ supplier_id: id, ...data }),
  });
  if (!res.ok) { const e = await res.json(); throw new Error(e.detail || "Failed"); }
  return res.json();
}

export async function deleteSupplier(id: string): Promise<void> {
  const res = await fetch(`${API_BASE}/risk/suppliers/${id}`, { method: "DELETE" });
  if (!res.ok) { const e = await res.json(); throw new Error(e.detail || "Failed"); }
}