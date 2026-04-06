type Props = {
  summary: {
    total_suppliers: number;
    average_overall_risk_score: number;
    risk_distribution: Record<string, number>;
  };
};

export default function SummaryCards({ summary }: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
      <div style={{ padding: "20px", background: "#fff", borderRadius: "12px" }}>
        <h3>Total Suppliers</h3>
        <p>{summary.total_suppliers}</p>
      </div>
      <div style={{ padding: "20px", background: "#fff", borderRadius: "12px" }}>
        <h3>Average Risk Score</h3>
        <p>{summary.average_overall_risk_score}</p>
      </div>
      <div style={{ padding: "20px", background: "#fff", borderRadius: "12px" }}>
        <h3>Critical Cases</h3>
        <p>{summary.risk_distribution.critical}</p>
      </div>
    </div>
  );
}