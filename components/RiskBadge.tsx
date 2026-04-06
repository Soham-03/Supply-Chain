type Props = { level: string; size?: "sm" | "md" };

const config: Record<string, { bg: string; color: string; border: string; dot: string }> = {
  low:      { bg: "var(--low-bg)",      color: "var(--low)",      border: "var(--low-border)",      dot: "#16a34a" },
  medium:   { bg: "var(--medium-bg)",   color: "var(--medium)",   border: "var(--medium-border)",   dot: "#d97706" },
  high:     { bg: "var(--high-bg)",     color: "var(--high)",     border: "var(--high-border)",     dot: "#ea580c" },
  critical: { bg: "var(--critical-bg)", color: "var(--critical)", border: "var(--critical-border)", dot: "#dc2626" },
};

export default function RiskBadge({ level, size = "sm" }: Props) {
  const c = config[level] || { bg: "#f1f5f9", color: "#64748b", border: "#e2e8f0", dot: "#64748b" };
  const pad = size === "md" ? "6px 12px" : "4px 8px";
  const fs = size === "md" ? "var(--text-sm)" : "var(--text-xs)";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      borderRadius: "var(--radius-full)", padding: pad,
      fontSize: fs, fontWeight: 600, textTransform: "capitalize", whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, flexShrink: 0 }} />
      {level}
    </span>
  );
}