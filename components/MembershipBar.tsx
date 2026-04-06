type Props = { label: string; value: number; max?: number };

const getColor = (label: string) => {
  if (label === "low") return "#16a34a";
  if (label === "medium") return "#d97706";
  if (label === "high") return "#ea580c";
  return "#dc2626";
};

export default function MembershipBar({ label, value, max = 100 }: Props) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, textTransform: "capitalize", color: "var(--text-muted)" }}>{label}</span>
        <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: getColor(label) }}>{value.toFixed(1)}</span>
      </div>
      <div style={{ height: 8, background: "var(--surface-offset)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`, borderRadius: "var(--radius-full)",
          background: getColor(label), transition: "width 0.6s cubic-bezier(0.16,1,0.3,1)"
        }} />
      </div>
    </div>
  );
}