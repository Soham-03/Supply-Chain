"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = {
  low: "#22c55e",
  medium: "#eab308",
  high: "#f97316",
  critical: "#ef4444",
};

export default function RiskChart({ distribution }: { distribution: Record<string, number> }) {
  const data = Object.entries(distribution).map(([name, value]) => ({ name, value }));

  return (
    <div style={{ width: "100%", height: 320, background: "#fff", padding: "20px", borderRadius: "12px" }}>
      <h3>Overall Risk Distribution</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value">
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[entry.name as keyof typeof COLORS]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}