import RiskBadge from "@/components/RiskBadge";

export default function ExplainerPage() {
  return (
    <div style={{ padding: "var(--space-8)", maxWidth: 900 }}>

      {/* ── Hero ── */}
      <div style={{ marginBottom: "var(--space-10)" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-2)" }}>
          How It Works
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, lineHeight: 1.1, marginBottom: "var(--space-4)" }}>
          Fuzzy Logic — Explained<br />in Plain English
        </h1>
        <p style={{ fontSize: "var(--text-base)", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 680 }}>
          This page walks through exactly what this system does, how fuzzy logic works,
          and why it's a better fit for supply chain risk than a simple score or threshold —
          all with real examples from the dataset.
        </p>
      </div>

      {/* ── Section 1: The Problem ── */}
      <Section label="01" title="What are we trying to do? This is for you to understand so that you can explain it tomorrow :)">
        <p style={prose}>
          Imagine you're a manager at a company that buys raw materials from 150 different
          suppliers — metal factories, plastic makers, textile producers. Your job is to
          figure out: <Strong>"Which of these suppliers could disrupt our supply chain?"</Strong>
        </p>
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          You have three measurable signals for each supplier:
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-4)", marginTop: "var(--space-5)" }}>
          {[
            { num: "1", title: "Supplier Reliability", desc: "How consistently do they deliver on time? High reliability = low risk." },
            { num: "2", title: "Transport Delay Risk", desc: "How likely are goods to be delayed in transit? Port strikes, bad roads, customs." },
            { num: "3", title: "Demand Uncertainty", desc: "How unpredictable is demand for their product? Wild swings make planning hard." },
          ].map(c => (
            <div key={c.num} style={{ background: "var(--primary-light)", border: "1px solid #bfdbfe", borderRadius: "var(--radius-lg)", padding: "var(--space-4)" }}>
              <span style={{ fontSize: "var(--text-xs)", fontWeight: 800, color: "var(--primary)", display: "block", marginBottom: "var(--space-2)" }}>INPUT {c.num}</span>
              <p style={{ fontWeight: 700, fontSize: "var(--text-sm)", marginBottom: "var(--space-2)" }}>{c.title}</p>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", lineHeight: 1.6 }}>{c.desc}</p>
            </div>
          ))}
        </div>
        <p style={{ ...prose, marginTop: "var(--space-5)" }}>
          You want one final answer per supplier: is this supplier{" "}
          <RiskBadge level="low" />{" "}<RiskBadge level="medium" />{" "}
          <RiskBadge level="high" />{" "}<RiskBadge level="critical" /> risk?
        </p>
      </Section>

      {/* ── Section 2: The Dumb Way ── */}
      <Section label="02" title='The "dumb" way — Hard Thresholds'>
        <p style={prose}>
          The first instinct is to set hard cutoff rules, like a school grading system:
        </p>
        <CodeBlock lines={[
          "if overall_score > 80  →  CRITICAL",
          "if overall_score > 60  →  HIGH",
          "if overall_score > 30  →  MEDIUM",
          "else                   →  LOW",
        ]} color="#dc2626" />
        <Callout color="critical" icon="❌">
          <strong>The Problem:</strong> Supplier A scores 79.9 → <RiskBadge level="high" />.
          Supplier B scores 80.1 → <RiskBadge level="critical" />.
          These two suppliers are <em>virtually identical</em> but get completely different labels.
          A single decimal point shouldn't flip someone from "manageable" to "emergency."
        </Callout>
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          This is exactly like saying a student who scores 59.9% is a <strong>Fail</strong> but
          60.0% is a <strong>Pass</strong> — even though both students know essentially the same amount.
          Real risk doesn't work in sharp jumps. It transitions gradually.
        </p>
      </Section>

      {/* ── Section 3: Fuzzy Logic ── */}
      <Section label="03" title='The "smart" way — Fuzzy Logic'>
        <p style={prose}>
          Fuzzy Logic says: <Strong>things don't belong 100% in one category. They can partially
          belong to multiple categories at the same time.</Strong>
        </p>
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          Take <strong>Quartz Link (S041)</strong> — supplier reliability 60, transport risk 58,
          demand uncertainty 52. Is reliability of 60 "medium" or "high"? A human expert would
          say: <em>"it's kinda medium, leaning a bit towards risky."</em> Fuzzy logic captures
          exactly that:
        </p>
        <CodeBlock lines={[
          "Supplier risk = 100 − 60 = 40",
          "",
          "  40% member of LOW",
          "  60% member of MEDIUM",
          "   0% member of HIGH",
        ]} color="#1d4ed8" />
        <Callout color="low" icon="✅">
          It's <strong>not</strong> fully in one bucket. It straddles two. That partial membership
          is the core idea of fuzzy logic — it mirrors how humans actually think about risk.
        </Callout>
      </Section>

      {/* ── Section 4: Membership Functions ── */}
      <Section label="04" title="Membership Functions — The Overlapping Hills">
        <p style={prose}>
          For each input, we define three fuzzy sets using <strong>triangular membership
          functions</strong>: Low, Medium, High. Instead of sharp fence lines between zones,
          you have overlapping hills. For any input value, you check how tall it is on each
          hill — that's its <Strong>degree of membership</Strong>.
        </p>

        {/* ASCII-art chart */}
        <div style={{ background: "#0f172a", borderRadius: "var(--radius-lg)", padding: "var(--space-5)", marginTop: "var(--space-5)", overflowX: "auto" }}>
          <pre style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 1.8, color: "#94a3b8", margin: 0 }}>{
`Membership
  1.0 ┤  LOW            MEDIUM              HIGH
      │  /\\               /\\                /\\
      │ /  \\             /  \\              /  \\
      │/    \\           /    \\            /    \\
      /      \\         /      \\          /      \\
  0.0 ┤--------\\-------/--------\\--------/--------\\--→ Input (0-100)
      0        35    25          75     65          100
                   ↑ overlap zones — where partial membership happens`
          }</pre>
        </div>

        <p style={{ ...prose, marginTop: "var(--space-5)" }}>
          <Strong>Real example — Transport delay risk of 58:</Strong>
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-3)", marginTop: "var(--space-3)" }}>
          {[
            { label: "Low Membership", pct: 0, note: "58 is past where Low ends at 35" },
            { label: "Medium Membership", pct: 65, note: "Peaks at 50, fades by 75 → ~65% at 58" },
            { label: "High Membership", pct: 0, note: "Starts rising at 65 → 0% at 58 yet" },
          ].map(m => (
            <div key={m.label} style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "var(--space-4)" }}>
              <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--text-muted)", marginBottom: "var(--space-3)" }}>{m.label}</p>
              <p style={{ fontSize: "var(--text-xl)", fontWeight: 800, lineHeight: 1, marginBottom: "var(--space-2)", color: m.pct > 0 ? "var(--primary)" : "var(--text-faint)" }}>{m.pct}%</p>
              <div style={{ height: 6, background: "var(--surface-offset)", borderRadius: "var(--radius-full)", overflow: "hidden", marginBottom: "var(--space-2)" }}>
                <div style={{ height: "100%", width: `${m.pct}%`, background: "var(--primary)", borderRadius: "var(--radius-full)" }} />
              </div>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", lineHeight: 1.5 }}>{m.note}</p>
            </div>
          ))}
        </div>
        <p style={{ ...prose, marginTop: "var(--space-5)" }}>
          So transport risk of 58 is <Strong>65% medium</Strong> — it mostly sits in the medium zone
          but is starting to approach high. That nuance is lost entirely in a hard threshold system.
        </p>
      </Section>

      {/* ── Section 5: Rules ── */}
      <Section label="05" title="Fuzzy Rules — The Expert's Knowledge">
        <p style={prose}>
          We encode what a supply chain expert would say as IF-THEN rules. These rules fire{" "}
          <Strong>partially</Strong> based on membership degrees — not on/off like a switch.
        </p>
        <div style={{ marginTop: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {[
            { rule: "Rule 1", cond: "IF supplier=low  AND transport=low  AND demand=low", out: "→ overall = LOW", color: "var(--low)", outBg: "var(--low-bg)", border: "var(--low-border)" },
            { rule: "Rule 2", cond: "IF any one factor is medium", out: "→ overall = MEDIUM", color: "var(--medium)", outBg: "var(--medium-bg)", border: "var(--medium-border)" },
            { rule: "Rule 3", cond: "IF supplier=high  AND transport=medium", out: "→ overall = HIGH", color: "var(--high)", outBg: "var(--high-bg)", border: "var(--high-border)" },
            { rule: "Rule 4", cond: "IF supplier=high  AND transport=high", out: "→ overall = CRITICAL", color: "var(--critical)", outBg: "var(--critical-bg)", border: "var(--critical-border)" },
            { rule: "Rule 5", cond: "IF transport=high AND demand=high", out: "→ overall = CRITICAL", color: "var(--critical)", outBg: "var(--critical-bg)", border: "var(--critical-border)" },
            { rule: "Rule 6", cond: "IF supplier=high  AND demand=high", out: "→ overall = CRITICAL", color: "var(--critical)", outBg: "var(--critical-bg)", border: "var(--critical-border)" },
          ].map(r => (
            <div key={r.rule} style={{ display: "flex", gap: "var(--space-3)", alignItems: "stretch" }}>
              <span style={{ fontSize: "var(--text-xs)", fontWeight: 800, color: r.color, background: r.outBg, border: `1px solid ${r.border}`, borderRadius: "var(--radius-md)", padding: "var(--space-2) var(--space-3)", whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>{r.rule}</span>
              <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "var(--space-3) var(--space-4)", flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--space-3)", flexWrap: "wrap" }}>
                <code style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontFamily: "monospace" }}>{r.cond}</code>
                <code style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: r.color, fontFamily: "monospace", whiteSpace: "nowrap" }}>{r.out}</code>
              </div>
            </div>
          ))}
        </div>
        <p style={{ ...prose, marginTop: "var(--space-5)" }}>
          If transport is 65% medium, Rule 2 fires at <Strong>65% strength</Strong> — not fully,
          not zero. All rules that fire at any strength contribute proportionally to the final output.
        </p>
      </Section>

      {/* ── Section 6: Real Walkthrough — Kraken Steel ── */}
      <Section label="06" title="Full Walkthrough — Kraken Steel (S087)">
        <p style={prose}>Let's trace exactly what the fuzzy engine does for the worst supplier in the dataset.</p>

        <SupplierCard
          id="S087" name="Kraken Steel"
          fields={[
            { label: "Supplier Reliability", raw: 27, converted: "→ supplier risk = 100−27 = 73" },
            { label: "Transport Delay Risk", raw: 99, converted: null },
            { label: "Demand Uncertainty", raw: 99, converted: null },
          ]}
        />

        <Step num={1} title="Fuzzify each input">
          <FuzzTable rows={[
            { input: "Supplier Risk (73)", low: "0%", medium: "~10%", high: "~90%" },
            { input: "Transport Risk (99)", low: "0%", medium: "0%", high: "100%" },
            { input: "Demand Risk (99)", low: "0%", medium: "0%", high: "100%" },
          ]} />
        </Step>

        <Step num={2} title="Fire the rules">
          <FuzzTable rows={[
            { input: "Rule 4 — supplier=high(90%) AND transport=high(100%)", low: "fires at 90%", medium: "→", high: "CRITICAL output" },
            { input: "Rule 5 — transport=high(100%) AND demand=high(100%)", low: "fires at 100%", medium: "→", high: "CRITICAL output" },
            { input: "Rule 6 — supplier=high(90%) AND demand=high(100%)", low: "fires at 90%", medium: "→", high: "CRITICAL output" },
          ]} headers={["Condition", "Strength", "", "Output"]} />
        </Step>

        <Step num={3} title="Defuzzify — find the center of gravity">
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>
            All three critical rules fire at very high strength. The engine aggregates all the
            output fuzzy shapes and finds the center of gravity of the combined area.
            This gives a single crisp number.
          </p>
        </Step>

        <ResultCard score={93.0} level="critical" note='All three critical rules fired at near-maximum strength. The defuzzified center of gravity lands at 93 — deep in the CRITICAL zone.' />
      </Section>

      {/* ── Section 7: Alpha Metals ── */}
      <Section label="07" title="Full Walkthrough — Alpha Metals (S001)">
        <p style={prose}>Now the opposite — the safest supplier in the dataset.</p>

        <SupplierCard
          id="S001" name="Alpha Metals"
          fields={[
            { label: "Supplier Reliability", raw: 92, converted: "→ supplier risk = 100−92 = 8" },
            { label: "Transport Delay Risk", raw: 18, converted: null },
            { label: "Demand Uncertainty", raw: 22, converted: null },
          ]}
        />

        <Step num={1} title="Fuzzify each input">
          <FuzzTable rows={[
            { input: "Supplier Risk (8)", low: "~95%", medium: "~5%", high: "0%" },
            { input: "Transport Risk (18)", low: "~95%", medium: "~5%", high: "0%" },
            { input: "Demand Risk (22)", low: "~90%", medium: "~10%", high: "0%" },
          ]} />
        </Step>

        <Step num={2} title="Fire the rules">
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>
            Rule 1 fires: all three inputs are deep in "low."<br />
            Strength = min(95%, 95%, 90%) = <Strong>90%</Strong> → pushes output toward LOW.
            Other rules barely fire at 5–10% at most.
          </p>
        </Step>

        <Step num={3} title="Defuzzify">
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>
            The output shape is heavily weighted toward the Low zone.
            Center of gravity lands near 12.
          </p>
        </Step>

        <ResultCard score={12.0} level="low" note="Rule 1 dominated at 90% strength. Output is firmly in the LOW zone — this supplier is safe and reliable." />
      </Section>

      {/* ── Section 8: Boundary Case ── */}
      <Section label="08" title="The Interesting One — Quartz Link (S041)">
        <p style={prose}>
          This is where fuzzy logic really shines — a supplier that sits right on a boundary.
        </p>

        <SupplierCard
          id="S041" name="Quartz Link"
          fields={[
            { label: "Supplier Reliability", raw: 60, converted: "→ supplier risk = 100−60 = 40" },
            { label: "Transport Delay Risk", raw: 58, converted: null },
            { label: "Demand Uncertainty", raw: 52, converted: null },
          ]}
        />

        <Step num={1} title="Fuzzify each input">
          <FuzzTable rows={[
            { input: "Supplier Risk (40)", low: "~50%", medium: "~50%", high: "0%" },
            { input: "Transport Risk (58)", low: "0%", medium: "~65%", high: "~35%" },
            { input: "Demand Risk (52)", low: "~30%", medium: "~70%", high: "0%" },
          ]} />
          <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginTop: "var(--space-3)", lineHeight: 1.6 }}>
            Notice: every input straddles two zones simultaneously. This is exactly the scenario a hard threshold handles poorly.
          </p>
        </Step>

        <Step num={2} title="Multiple rules fire — partially">
          <FuzzTable rows={[
            { input: "Rule 1 (all low)", low: "min(50%, 0%, 30%) = 0%", medium: "→", high: "LOW at 0%" },
            { input: "Rule 2 (any medium)", low: "~65%", medium: "→", high: "MEDIUM at 65%" },
            { input: "Rule 3 (supplier high, transport medium)", low: "min(0%, 65%) = 0%", medium: "→", high: "HIGH at 0%" },
          ]} headers={["Condition", "Strength", "", "Output contribution"]} />
        </Step>

        <Step num={3} title="Defuzzify">
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>
            Medium rule fired at 65%. Low and High rules barely contributed.
            Center of gravity of combined output shape lands around 48.
          </p>
        </Step>

        <ResultCard score={48.0} level="medium" note="In a hard threshold system, a score of 48 vs 50 would behave identically. In fuzzy logic, the score reflects exactly how much each zone contributed — the 65% medium membership is preserved in the output." />

        <Callout color="medium" icon="💡">
          A hard-threshold system would also call this "medium" — but it would do so blindly.
          The fuzzy system gives you the <strong>score of 48</strong> which tells you this supplier
          is in medium but leaning toward the safer end, not close to high. That granularity matters
          when you're prioritising which medium suppliers to review first.
        </Callout>
      </Section>

      {/* ── Section 9: Crisp vs Fuzzy ── */}
      <Section label="09" title="Crisp vs Fuzzy — Side by Side">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-5)" }}>
          <div style={{ background: "var(--critical-bg)", border: "1px solid var(--critical-border)", borderRadius: "var(--radius-lg)", padding: "var(--space-5)" }}>
            <p style={{ fontWeight: 700, color: "var(--critical)", marginBottom: "var(--space-4)", fontSize: "var(--text-sm)" }}>❌ Crisp / Binary Thresholds</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              {[
                "if score < 30 → LOW",
                "if score < 60 → MEDIUM",
                "if score < 80 → HIGH",
                "else          → CRITICAL",
                "",
                "Score 59.9 → MEDIUM",
                "Score 60.1 → HIGH",
                "↑ treated as completely different",
              ].map((line, i) => (
                <code key={i} style={{ fontSize: 12, fontFamily: "monospace", color: i > 4 ? "#dc2626" : "var(--text-muted)", display: "block", lineHeight: 1.8 }}>{line}</code>
              ))}
            </div>
          </div>
          <div style={{ background: "var(--low-bg)", border: "1px solid var(--low-border)", borderRadius: "var(--radius-lg)", padding: "var(--space-5)" }}>
            <p style={{ fontWeight: 700, color: "var(--low)", marginBottom: "var(--space-4)", fontSize: "var(--text-sm)" }}>✅ Fuzzy Inference System</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              {[
                "µ_medium(60) = 0.62",
                "µ_high(60)   = 0.38",
                "Defuzzify → crisp output score",
                "",
                "Score 59.9 → Medium(0.65), High(0.35)",
                "Score 60.1 → Medium(0.63), High(0.37)",
                "↑ smooth, proportional transition",
              ].map((line, i) => (
                <code key={i} style={{ fontSize: 12, fontFamily: "monospace", color: i > 3 ? "#16a34a" : "var(--text-muted)", display: "block", lineHeight: 1.8 }}>{line}</code>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── Section 10: Why not Weighted Average ── */}
      <Section label="10" title="Why not just a Weighted Average?">
        <p style={prose}>
          You might think: <em>"Why not just do{" "}
          <code style={{ background: "var(--surface-offset)", padding: "2px 6px", borderRadius: 4, fontSize: 13 }}>
            (supplier_risk × 0.4) + (transport × 0.3) + (demand × 0.3)
          </code>{" "}
          and threshold that?"</em>
        </p>
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          The problem is that a weighted average <Strong>treats all combinations the same.</Strong>
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", marginTop: "var(--space-5)" }}>
          {[
            { title: "Supplier A", scores: "Reliability risk: 90, Transport: 10, Demand: 10", avg: "Weighted avg = (90×0.4)+(10×0.3)+(10×0.3) = 42", problem: "This supplier is catastrophically unreliable — but the other two perfect factors hide it in the average." },
            { title: "Supplier B", scores: "Reliability risk: 37, Transport: 37, Demand: 36", avg: "Weighted avg = (37×0.4)+(37×0.3)+(36×0.3) = 36.9", problem: "This supplier is moderately risky across all three factors — consistent, spread-out risk." },
          ].map(s => (
            <div key={s.title} style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "var(--space-4)" }}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-3)" }}>{s.title}</p>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginBottom: "var(--space-2)" }}>{s.scores}</p>
              <code style={{ fontSize: 11, fontFamily: "monospace", display: "block", background: "var(--surface-offset)", padding: "var(--space-2) var(--space-3)", borderRadius: "var(--radius-sm)", marginBottom: "var(--space-3)", color: "var(--text-muted)" }}>{s.avg}</code>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", lineHeight: 1.6 }}>{s.problem}</p>
            </div>
          ))}
        </div>
        <Callout color="medium" icon="🎯" style={{ marginTop: "var(--space-5)" }}>
          Both suppliers produce <em>similar</em> weighted averages — but Supplier A has a single
          catastrophic dimension while Supplier B is spread. Fuzzy rules capture this:{" "}
          <strong>IF supplier_risk=HIGH AND everything_else=LOW → still HIGH.</strong>{" "}
          A formula cannot encode this non-linear judgment.
        </Callout>
      </Section>

      {/* ── Section 11: Output Bands ── */}
      <Section label="11" title="The Four Output Risk Levels">
        <p style={{ ...prose, marginBottom: "var(--space-5)" }}>
          The final fuzzy output score (0–100) maps to one of four action levels:
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {[
            { level: "low",      range: "0 – 30",  action: "Safe. Keep monitoring normally. No intervention needed.", mf: "trimf [0, 0, 30]" },
            { level: "medium",   range: "30 – 60", action: "Watch closely. Review contracts. May need intervention soon.", mf: "trimf [20, 45, 65]" },
            { level: "high",     range: "60 – 80", action: "Take action. Review contracts, build buffer stock, explore alternates.", mf: "trimf [55, 72, 88]" },
            { level: "critical", range: "80 – 100",action: "Immediate escalation. Activate backup suppliers. Escalate to leadership.", mf: "trimf [80, 100, 100]" },
          ].map(row => {
            const colors: Record<string, string> = { low: "var(--low)", medium: "var(--medium)", high: "var(--high)", critical: "var(--critical)" };
            const bgs: Record<string, string> = { low: "var(--low-bg)", medium: "var(--medium-bg)", high: "var(--high-bg)", critical: "var(--critical-bg)" };
            const borders: Record<string, string> = { low: "var(--low-border)", medium: "var(--medium-border)", high: "var(--high-border)", critical: "var(--critical-border)" };
            return (
              <div key={row.level} style={{ display: "grid", gridTemplateColumns: "auto 80px 1fr auto", gap: "var(--space-4)", alignItems: "center", background: bgs[row.level], border: `1px solid ${borders[row.level]}`, borderRadius: "var(--radius-lg)", padding: "var(--space-4) var(--space-5)" }}>
                <RiskBadge level={row.level} size="md" />
                <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums", color: colors[row.level], fontSize: "var(--text-sm)" }}>{row.range}</span>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.5 }}>{row.action}</p>
                <code style={{ fontSize: 11, fontFamily: "monospace", color: "var(--text-faint)", whiteSpace: "nowrap" }}>{row.mf}</code>
              </div>
            );
          })}
        </div>
        <p style={{ ...prose, marginTop: "var(--space-5)" }}>
          These aren't sharp fences either — the output membership functions overlap too.
          A score of 59.8 sits mostly in medium with a small tail into high.
          The <Strong>label</Strong> is medium, but the <Strong>score</Strong> tells you how close to the edge it is.
        </p>
      </Section>

      {/* ── Summary ── */}
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)", borderRadius: "var(--radius-xl)", padding: "var(--space-8)", marginTop: "var(--space-12)", color: "white" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, opacity: 0.7, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-3)" }}>Summary</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: "var(--space-5)" }}>
          Why Fuzzy Logic was the right tool here
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-5)" }}>
          {[
            { title: "Handles imprecision", body: "Supply chain variables are inherently imprecise. Fuzzy sets handle this with partial memberships instead of forcing a hard cutoff." },
            { title: "Mirrors expert judgment", body: "When a manager says 'this supplier is somewhat risky,' they're reasoning in fuzzy terms. The rule base encodes this exact thinking." },
            { title: "Smooth, proportional outputs", body: "No abrupt jumps at thresholds. A supplier scoring 59.9 and 60.1 behave almost identically — as they should." },
          ].map(s => (
            <div key={s.title}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2)", fontSize: "var(--text-sm)" }}>{s.title}</p>
              <p style={{ fontSize: "var(--text-xs)", opacity: 0.75, lineHeight: 1.7 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────

const prose: React.CSSProperties = {
  fontSize: "var(--text-sm)",
  color: "var(--text-muted)",
  lineHeight: 1.8,
  maxWidth: 760,
};

function Strong({ children }: { children: React.ReactNode }) {
  return <strong style={{ color: "var(--text-primary)", fontWeight: 700 }}>{children}</strong>;
}

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: "var(--space-12)", paddingBottom: "var(--space-10)", borderBottom: "1px solid var(--divider)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-5)" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xs)", fontWeight: 800, color: "var(--primary)", background: "var(--primary-light)", border: "1px solid #bfdbfe", borderRadius: "var(--radius-full)", padding: "3px 10px" }}>
          {label}
        </span>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 700 }}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function CodeBlock({ lines, color }: { lines: string[]; color: string }) {
  return (
    <div style={{ background: "#0f172a", borderRadius: "var(--radius-lg)", padding: "var(--space-5)", marginTop: "var(--space-4)", overflowX: "auto" }}>
      {lines.map((line, i) => (
        <div key={i} style={{ fontFamily: "monospace", fontSize: 13, lineHeight: 2, color: line.includes("→") ? color : "#94a3b8" }}>
          {line || "\u00A0"}
        </div>
      ))}
    </div>
  );
}

function Callout({ color, icon, children, style }: { color: string; icon: string; children: React.ReactNode; style?: React.CSSProperties }) {
  const configs: Record<string, { bg: string; border: string; text: string }> = {
    critical: { bg: "var(--critical-bg)", border: "var(--critical-border)", text: "var(--critical)" },
    low:      { bg: "var(--low-bg)",      border: "var(--low-border)",      text: "var(--low)" },
    medium:   { bg: "var(--medium-bg)",   border: "var(--medium-border)",   text: "var(--medium)" },
    high:     { bg: "var(--high-bg)",     border: "var(--high-border)",     text: "var(--high)" },
  };
  const c = configs[color];
  return (
    <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: "var(--radius-lg)", padding: "var(--space-4) var(--space-5)", marginTop: "var(--space-4)", display: "flex", gap: "var(--space-3)", alignItems: "flex-start", ...style }}>
      <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
      <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>{children}</p>
    </div>
  );
}

function SupplierCard({ id, name, fields }: { id: string; name: string; fields: { label: string; raw: number; converted: string | null }[] }) {
  return (
    <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "var(--space-5)", marginTop: "var(--space-4)", marginBottom: "var(--space-6)" }}>
      <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", marginBottom: "var(--space-4)" }}>
        <code style={{ fontFamily: "monospace", fontSize: "var(--text-xs)", color: "var(--text-faint)", background: "var(--surface-offset)", padding: "3px 8px", borderRadius: "var(--radius-sm)" }}>{id}</code>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)", fontWeight: 700 }}>{name}</h3>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
        {fields.map(f => (
          <div key={f.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "var(--space-2) 0", borderBottom: "1px solid var(--divider)" }}>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{f.label}</span>
            <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{f.raw}</span>
              {f.converted && <code style={{ fontSize: 11, fontFamily: "monospace", color: "var(--primary)" }}>{f.converted}</code>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Step({ num, title, children }: { num: number; title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "var(--space-5)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-3)" }}>
        <span style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--primary)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "var(--text-xs)", fontWeight: 800, flexShrink: 0 }}>{num}</span>
        <h4 style={{ fontSize: "var(--text-sm)", fontWeight: 700 }}>{title}</h4>
      </div>
      <div style={{ marginLeft: 38 }}>{children}</div>
    </div>
  );
}

function FuzzTable({ rows, headers }: { rows: { input: string; low: string; medium: string; high: string }[]; headers?: string[] }) {
  const heads = headers || ["Input", "Low µ", "Medium µ", "High µ"];
  return (
    <div style={{ overflowX: "auto", marginTop: "var(--space-2)" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "var(--surface-2)" }}>
            {heads.map(h => (
              <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid var(--border)" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? "var(--surface)" : "var(--surface-2)" }}>
              <td style={{ padding: "10px 12px", fontSize: "var(--text-xs)", fontFamily: "monospace", color: "var(--text-muted)", borderBottom: "1px solid var(--divider)" }}>{row.input}</td>
              <td style={{ padding: "10px 12px", fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--low)", borderBottom: "1px solid var(--divider)" }}>{row.low}</td>
              <td style={{ padding: "10px 12px", fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--medium)", borderBottom: "1px solid var(--divider)" }}>{row.medium}</td>
              <td style={{ padding: "10px 12px", fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--critical)", borderBottom: "1px solid var(--divider)" }}>{row.high}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResultCard({ score, level, note }: { score: number; level: string; note: string }) {
  const colors: Record<string, string> = { low: "var(--low)", medium: "var(--medium)", high: "var(--high)", critical: "var(--critical)" };
  const bgs: Record<string, string> = { low: "var(--low-bg)", medium: "var(--medium-bg)", high: "var(--high-bg)", critical: "var(--critical-bg)" };
  const borders: Record<string, string> = { low: "var(--low-border)", medium: "var(--medium-border)", high: "var(--high-border)", critical: "var(--critical-border)" };
  return (
    <div style={{ background: bgs[level], border: `1px solid ${borders[level]}`, borderRadius: "var(--radius-lg)", padding: "var(--space-5)", marginTop: "var(--space-5)", display: "flex", gap: "var(--space-5)", alignItems: "center" }}>
      <div style={{ textAlign: "center", flexShrink: 0 }}>
        <p style={{ fontSize: "var(--text-xl)", fontWeight: 800, color: colors[level], lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{score.toFixed(1)}</p>
        <p style={{ fontSize: "var(--text-xs)", color: colors[level], marginTop: 4 }}>out of 100</p>
      </div>
      <div style={{ height: 48, width: 1, background: borders[level] }} />
      <div>
        <RiskBadge level={level} size="md" />
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: "var(--space-2)", lineHeight: 1.6 }}>{note}</p>
      </div>
    </div>
  );
}
