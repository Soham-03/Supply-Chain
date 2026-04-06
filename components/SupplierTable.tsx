import RiskBadge from "./RiskBadge";

export default function SupplierTable({ suppliers }: { suppliers: any[] }) {
  return (
    <div style={{ background: "#fff", padding: "20px", borderRadius: "12px", overflowX: "auto" }}>
      <h3>Supplier Risk Assessment</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Supplier Risk</th>
            <th>Transport Risk</th>
            <th>Demand Risk</th>
            <th>Overall Score</th>
            <th>Overall Level</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((item) => (
            <tr key={item.supplier_id}>
              <td>{item.supplier_id}</td>
              <td>{item.supplier_name}</td>
              <td><RiskBadge level={item.supplier_risk_level} /></td>
              <td><RiskBadge level={item.transport_risk_level} /></td>
              <td><RiskBadge level={item.demand_risk_level} /></td>
              <td>{item.overall_risk_score}</td>
              <td><RiskBadge level={item.overall_risk_level} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}