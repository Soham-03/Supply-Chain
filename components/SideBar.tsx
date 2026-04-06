"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Overview", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg> },
  { href: "/suppliers", label: "Suppliers", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  { href: "/analysis", label: "Fuzzy Analysis", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside style={{
      width: 220, flexShrink: 0, background: "var(--surface)",
      borderRight: "1px solid var(--border)", display: "flex",
      flexDirection: "column", padding: "var(--space-6) 0",
    }}>
      <div style={{ padding: "0 var(--space-5) var(--space-6)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#1d4ed8"/>
            <path d="M8 22 L12 14 L16 18 L20 10 L24 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <circle cx="24" cy="16" r="2" fill="white"/>
          </svg>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-sm)" }}>ChainRisk</div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Fuzzy Logic Engine</div>
          </div>
        </div>
      </div>
      <nav style={{ padding: "0 var(--space-3)", flex: 1 }}>
        <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--text-faint)", textTransform: "uppercase", letterSpacing: "0.06em", padding: "var(--space-2)" }}>Navigation</div>
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "var(--space-3)",
              padding: "var(--space-2) var(--space-3)", borderRadius: "var(--radius-md)",
              marginBottom: "var(--space-1)", transition: "all var(--transition)",
              background: active ? "var(--primary-light)" : "transparent",
              color: active ? "var(--primary)" : "var(--text-muted)",
              fontWeight: active ? 600 : 400, fontSize: "var(--text-sm)",
            }}>
              <span style={{ color: active ? "var(--primary)" : "var(--text-faint)" }}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: "var(--space-4) var(--space-5)", borderTop: "1px solid var(--divider)", margin: "0 var(--space-3)" }}>
        <div style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", lineHeight: 1.6 }}>
          Powered by <strong style={{ color: "var(--text-muted)" }}>scikit-fuzzy</strong><br/>FastAPI · Next.js
        </div>
      </div>
    </aside>
  );
}