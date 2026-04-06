type Props = { score: number; level: string };

const levelColor: Record<string, string> = {
  low: "#16a34a", medium: "#d97706", high: "#ea580c", critical: "#dc2626",
};

export default function ScoreGauge({ score, level }: Props) {
  const color = levelColor[level] || "#64748b";
  const pct = Math.min(score / 100, 1);
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ * 0.75;
  const gap = circ - dash;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width="130" height="100" viewBox="0 0 130 100">
        <circle cx="65" cy="75" r={r} fill="none" stroke="var(--surface-offset)" strokeWidth="10"
          strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
          strokeDashoffset={circ * 0.125}
          strokeLinecap="round"
        />
        <circle cx="65" cy="75" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={`${dash} ${gap + circ * 0.25}`}
          strokeDashoffset={circ * 0.125}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 0.8s cubic-bezier(0.16,1,0.3,1)" }}
        />
        <text x="65" y="72" textAnchor="middle" fill="var(--text-primary)"
          fontSize="22" fontWeight="700" fontFamily="var(--font-body)">
          {score.toFixed(1)}
        </text>
        <text x="65" y="88" textAnchor="middle" fill={color}
          fontSize="11" fontWeight="600" fontFamily="var(--font-body)"
          style={{ textTransform: "capitalize" }}>
          {level.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}