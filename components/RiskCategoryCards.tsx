"use client";

import Link from "next/link";

type LevelMeta = {
  color: string;
  bg: string;
  border: string;
  label: string;
  desc: string;
};

type Props = {
  levels: readonly string[];
  meta: Record<string, LevelMeta>;
  dist: Record<string, number>;
  total: number;
};

export default function RiskCategoryCards({ levels, meta, dist, total }: Props) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-4)" }}>
      {levels.map(level => {
        const m = meta[level];
        const count = dist[level] ?? 0;
        const pct = ((count / total) * 100).toFixed(1);
        return (
          <Link
            key={level}
            href={`/suppliers?level=${level}`}
            style={{
              background: m.bg, border: `1px solid ${m.border}`,
              borderRadius: "var(--radius-xl)", padding: "var(--space-5)",
              display: "block", textDecoration: "none",
              transition: "transform 180ms cubic-bezier(0.16,1,0.3,1)",
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-4)" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: m.color, display: "block", marginTop: 4 }} />
              <span style={{
                fontSize: "var(--text-xs)", color: m.color, fontWeight: 600,
                background: "white", padding: "2px 8px",
                borderRadius: "var(--radius-full)", border: `1px solid ${m.border}`,
              }}>
                {pct}%
              </span>
            </div>
            <p style={{ fontSize: "var(--text-xl)", fontWeight: 800, color: m.color, lineHeight: 1, marginBottom: "var(--space-2)", fontVariantNumeric: "tabular-nums" }}>
              {count}
            </p>
            <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", marginBottom: 2 }}>{m.label}</p>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{m.desc}</p>
            <div style={{ marginTop: "var(--space-4)", height: 4, background: "rgba(0,0,0,0.06)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: m.color, borderRadius: "var(--radius-full)" }} />
            </div>
            <p style={{ fontSize: "var(--text-xs)", color: m.color, marginTop: "var(--space-2)", fontWeight: 600 }}>
              View suppliers →
            </p>
          </Link>
        );
      })}
    </div>
  );
}