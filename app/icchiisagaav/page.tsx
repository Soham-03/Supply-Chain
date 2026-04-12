// app/techstack/page.tsx

export default function TechStackPage() {
  return (
    <div style={{ padding: "var(--space-8)", maxWidth: 900 }}>

    {/* ── Dear Puranpoli ── */}
<div style={{
  background: "linear-gradient(135deg, #fff7ed 0%, #fef9f0 100%)",
  border: "1px solid #fed7aa",
  borderRadius: "var(--radius-xl)",
  padding: "var(--space-6) var(--space-8)",
  marginBottom: "var(--space-10)",
  position: "relative",
  overflow: "hidden",
}}>
  {/* decorative blob */}
  <div style={{
    position: "absolute", top: -20, right: -20,
    width: 120, height: 120, borderRadius: "50%",
    background: "radial-gradient(circle, #fed7aa55, transparent 70%)",
    pointerEvents: "none",
  }} />

  <p style={{
    fontSize: "var(--text-xs)", fontWeight: 700,
    color: "#ea580c", textTransform: "uppercase",
    letterSpacing: "0.1em", marginBottom: "var(--space-3)",
  }}>
    🍂 He tari read kar AALSHII
  </p>

  <p style={{
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-lg)", fontWeight: 700,
    color: "#7c2d12", marginBottom: "var(--space-3)", lineHeight: 1.3,
  }}>
    Dear Puranpoli,
  </p>

  <p style={{
    fontSize: "var(--text-sm)", color: "#92400e",
    lineHeight: 1.9, maxWidth: 620, marginBottom: "var(--space-3)",
  }}>
    It's going kinda overwhelming and hectic for you I know. And this was all I 
    could help with in that. I hope it makes at least a little bit of it easier. 🙂
  </p>

  <p style={{
    fontSize: "var(--text-sm)", color: "#92400e",
    lineHeight: 1.9, maxWidth: 620,
  }}>
    Also, it's kinda good of us, people living in cities, to think about and help{" "}
    <span style={{ fontWeight: 700, color: "#7c2d12" }}>gavakadche log</span>. 
  </p>
</div>

      {/* Hero */}
      <div style={{ marginBottom: "var(--space-10)" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-2)" }}>
          Under The Hood
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", fontWeight: 700, lineHeight: 1.1, marginBottom: "var(--space-4)" }}>
          Tech Stack — Explained<br />for Complete Beginners
        </h1>
        <p style={{ fontSize: "var(--text-base)", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 680 }}>
          This page explains every technology used to build this project — what it is,
          why we chose it, and what it actually does — using plain, simple language and
          real analogies. No jargon assumed.
        </p>
      </div>

      {/* Big picture */}
      <Section label="00" title="The Big Picture — How It All Fits Together">
        <p style={prose}>
          Think of this project like a <Strong>restaurant</Strong>. The <Strong>backend</Strong> is
          the kitchen — it does all the real work: reading data, running the fuzzy logic
          math, computing risk scores. The <Strong>frontend</Strong> is the dining room — it's
          what you see and interact with: the tables, charts, buttons, and pages.
          The <Strong>API</Strong> is the waiter — it carries requests from the dining room to the
          kitchen and brings results back.
        </p>
        <div style={{ background: "#0f172a", borderRadius: "var(--radius-lg)", padding: "var(--space-6)", marginTop: "var(--space-5)", overflowX: "auto" }}>
          <pre style={{ fontFamily: "monospace", fontSize: 13, lineHeight: 2, color: "#94a3b8", margin: 0 }}>{
`  ┌─────────────────────────────────────────────────────────┐
  │                    YOUR BROWSER                         │
  │                                                         │
  │   Next.js + React  (the dining room — what you see)     │
  └────────────────────────┬────────────────────────────────┘
                           │  HTTP requests  (the waiter)
                           │  "Give me all suppliers"
                           ▼
  ┌─────────────────────────────────────────────────────────┐
  │                   FastAPI  (the kitchen)                │
  │                                                         │
  │   reads CSV → runs fuzzy logic → sends back JSON        │
  └────────────────────────┬────────────────────────────────┘
                           │
                           ▼
  ┌─────────────────────────────────────────────────────────┐
  │            dummy_supply_chain_data.csv                  │
  │            (the ingredient storage — your data)         │
  └─────────────────────────────────────────────────────────┘`
          }</pre>
        </div>
      </Section>

      {/* ── BACKEND ── */}
      <div style={{ marginBottom: "var(--space-6)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", background: "var(--primary-light)", border: "1px solid #bfdbfe", borderRadius: "var(--radius-full)", padding: "var(--space-2) var(--space-5)", marginBottom: "var(--space-2)" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--primary)", display: "block" }} />
          <span style={{ fontSize: "var(--text-sm)", fontWeight: 800, color: "var(--primary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Backend — The Kitchen</span>
        </div>
        <p style={{ ...prose, marginTop: "var(--space-3)" }}>
          The backend is a program that runs on your computer (or a server) but has no visible interface.
          It just sits there, waits for requests, does the work, and sends answers back.
          You never see it directly — only the frontend talks to it.
        </p>
      </div>

      <Section label="01" title="Python — The Programming Language">
        <TechCard
          name="Python"
          version="3.11+"
          role="The language everything backend is written in"
          color="#3b82f6"
          bg="#eff6ff"
          border="#bfdbfe"
        >
          <p style={prose}>
            Python is a programming language — a way to write instructions that a computer
            can understand and execute. Think of it like a recipe language. You write steps,
            the computer follows them exactly.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            We chose Python specifically because it has the best libraries (pre-built toolkits)
            for data work and math. Nearly all data science, machine learning, and fuzzy logic
            tools are Python-first. Writing the fuzzy engine in Python meant we could use
            NumPy directly rather than reinventing the math from scratch.
          </p>
          <Analogy icon="🍳">
            Python is the <strong>language of the kitchen</strong>. All chefs (libraries) in
            our kitchen speak Python. If we had used a different language, most of these
            chefs wouldn't be available.
          </Analogy>
        </TechCard>
      </Section>

      <Section label="02" title="FastAPI — The Web Framework">
        <TechCard
          name="FastAPI"
          version="0.135+"
          role="Creates the API — the waiter that takes orders from the frontend"
          color="#059669"
          bg="#f0fdf4"
          border="#bbf7d0"
        >
          <p style={prose}>
            A <Strong>web framework</Strong> is a toolkit that makes it easy to create a web server
            — a program that listens for requests from the internet and sends responses back.
            Without FastAPI, you'd have to write all that listening/responding logic yourself
            from scratch, which is hundreds of lines of boring code.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            FastAPI specifically lets you define <Strong>endpoints</Strong> — URLs that do specific
            things. We defined three:
          </p>
          <div style={{ marginTop: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {[
              { method: "GET", path: "/risk/suppliers", desc: "Return all 150 suppliers with their fuzzy risk scores" },
              { method: "GET", path: "/risk/summary",   desc: "Return count of low/medium/high/critical suppliers" },
              { method: "POST", path: "/risk/suppliers", desc: "Add a new supplier, compute their fuzzy score, save to CSV" },
              { method: "PUT", path: "/risk/suppliers/:id", desc: "Edit an existing supplier, recompute score, save" },
              { method: "DELETE", path: "/risk/suppliers/:id", desc: "Remove a supplier from the CSV" },
            ].map(e => (
              <div key={e.path + e.method} style={{ display: "flex", gap: "var(--space-3)", alignItems: "center", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "var(--space-3) var(--space-4)" }}>
                <span style={{ fontSize: "var(--text-xs)", fontWeight: 800, background: e.method === "GET" ? "#dbeafe" : e.method === "POST" ? "#dcfce7" : e.method === "PUT" ? "#fef9c3" : "#fee2e2", color: e.method === "GET" ? "#1d4ed8" : e.method === "POST" ? "#16a34a" : e.method === "PUT" ? "#ca8a04" : "#dc2626", padding: "2px 8px", borderRadius: "var(--radius-full)", flexShrink: 0, fontFamily: "monospace" }}>{e.method}</span>
                <code style={{ fontSize: "var(--text-xs)", fontFamily: "monospace", color: "var(--primary)", flexShrink: 0 }}>{e.path}</code>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{e.desc}</span>
              </div>
            ))}
          </div>
          <Analogy icon="🛎️">
            FastAPI is the <strong>waiter at a restaurant</strong>. The frontend (dining room)
            says "I want the list of suppliers." FastAPI takes that order, goes to the kitchen
            (Python code + CSV), gets the data, and brings it back.
          </Analogy>
        </TechCard>
      </Section>

      <Section label="03" title="Pandas — The Data Handler">
        <TechCard
          name="Pandas"
          version="2.x"
          role="Reads, edits, and saves the CSV file"
          color="#7c3aed"
          bg="#f5f3ff"
          border="#ddd6fe"
        >
          <p style={prose}>
            A CSV file is basically a spreadsheet saved as plain text. Every row is a supplier,
            every column is a field (name, reliability score, risk level, etc.).
            <Strong> Pandas</Strong> is a Python library that lets you work with these files
            like a super-powered Excel — read rows, filter them, add new rows, delete rows,
            and save back.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            Every time someone adds, edits, or deletes a supplier in the UI, our backend uses
            Pandas to open the CSV, make the change, and write it back to disk. The file
            is the database — Pandas is the tool that reads and writes it.
          </p>
          <CodeSnip lines={[
            "import pandas as pd",
            "",
            "# Read the CSV into memory",
            "df = pd.read_csv('data/dummy_supply_chain_data.csv')",
            "",
            "# Filter only critical suppliers",
            "critical = df[df['overall_risk_level'] == 'critical']",
            "",
            "# Save changes back to the file",
            "df.to_csv('data/dummy_supply_chain_data.csv', index=False)",
          ]} />
          <Analogy icon="📊">
            Pandas is like a <strong>very fast, programmable Excel</strong>. Instead of clicking
            cells manually, you write one line of code and it instantly filters 150 rows,
            sorts them, adds columns, or deletes entries.
          </Analogy>
        </TechCard>
      </Section>

      <Section label="04" title="NumPy — The Math Engine">
        <TechCard
          name="NumPy"
          version="1.26.x"
          role="Does the fuzzy logic math — array operations, membership functions"
          color="#ea580c"
          bg="#fff7ed"
          border="#fed7aa"
        >
          <p style={prose}>
            NumPy is a Python library built for doing math on large arrays of numbers
            extremely fast. Normal Python is slow at math — if you wanted to add 1000 numbers
            together, a loop in Python takes milliseconds. NumPy does the same in microseconds
            because it uses optimised C code under the hood.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            Our fuzzy logic engine uses NumPy to define the <Strong>universe of discourse</Strong>{" "}
            (1000 points from 0 to 100), compute triangular membership functions across all
            1000 points at once, and defuzzify using the centroid method — all in a few
            milliseconds per supplier.
          </p>
          <CodeSnip lines={[
            "import numpy as np",
            "",
            "# 1000 evenly spaced points between 0 and 100",
            "x = np.linspace(0, 100, 1000)",
            "",
            "# Triangular membership function — computed for ALL 1000 points at once",
            "# This would take 1000 iterations in a loop — NumPy does it in one line",
            "low = np.clip((35 - x) / 35, 0, 1)",
          ]} />
          <Analogy icon="🔢">
            NumPy is like a <strong>scientific calculator that works on entire spreadsheet
            columns at once</strong> instead of one cell at a time. Essential for any math-heavy Python code.
          </Analogy>
        </TechCard>
      </Section>

      <Section label="05" title="Uvicorn — The Server Runner">
        <TechCard
          name="Uvicorn"
          version="0.44+"
          role="Actually runs the FastAPI app and listens for incoming requests"
          color="#0891b2"
          bg="#ecfeff"
          border="#a5f3fc"
        >
          <p style={prose}>
            FastAPI defines what to do when a request comes in — but something needs to
            actually <Strong>listen on a port</Strong>, receive the HTTP request, and hand it
            to FastAPI. That's Uvicorn. It's an <Strong>ASGI server</Strong> — a program that
            handles the low-level networking so FastAPI doesn't have to.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            When you run <code style={{ background: "var(--surface-offset)", padding: "2px 6px", borderRadius: 4, fontSize: 12 }}>python -m uvicorn app.main:app --reload</code>,
            Uvicorn starts up, opens port 8000, and sits there waiting. Every time your
            browser or frontend sends a request to <code style={{ background: "var(--surface-offset)", padding: "2px 6px", borderRadius: 4, fontSize: 12 }}>localhost:8000</code>,
            Uvicorn receives it and passes it to FastAPI to handle.
          </p>
          <Analogy icon="🏠">
            Uvicorn is the <strong>front door of the restaurant</strong>. FastAPI is the kitchen
            staff. The front door needs to be open and staffed before any orders can come in —
            that's what Uvicorn does.
          </Analogy>
        </TechCard>
      </Section>

      <Section label="06" title="Pydantic — The Validator">
        <TechCard
          name="Pydantic"
          version="2.x"
          role="Validates incoming data — makes sure supplier scores are numbers between 0 and 100"
          color="#db2777"
          bg="#fdf2f8"
          border="#fbcfe8"
        >
          <p style={prose}>
            When the frontend sends a new supplier to the backend, how does the backend
            know the data is correct? What if someone sends a reliability score of
            "hello" instead of a number? What if they forget to include a supplier name?
            <Strong> Pydantic</Strong> is the library that checks all of this automatically.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            You define a <Strong>model</Strong> (a blueprint of what valid data looks like),
            and Pydantic automatically rejects anything that doesn't match — before your
            code even runs. This prevents bad data from entering the CSV or crashing the
            fuzzy engine.
          </p>
          <CodeSnip lines={[
            "class SupplierPayload(BaseModel):",
            "    supplier_id: str             # must be a non-empty string",
            "    supplier_name: str           # must be a non-empty string",
            "    supplier_reliability: float  # must be a number",
            "    transportation_delay_risk: float = Field(..., ge=0, le=100)",
            "    # ge=0 means 'greater than or equal to 0'",
            "    # le=100 means 'less than or equal to 100'",
            "    # If you send 150, Pydantic auto-rejects with a clear error",
          ]} />
          <Analogy icon="🛂">
            Pydantic is like <strong>passport control at an airport</strong>. Before any data
            enters the system, it checks: is everything in the right format? Is it within
            valid ranges? Wrong data gets rejected at the gate — it never reaches the backend logic.
          </Analogy>
        </TechCard>
      </Section>

      {/* ── FRONTEND ── */}
      <div style={{ marginBottom: "var(--space-6)", marginTop: "var(--space-4)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", background: "#fdf4ff", border: "1px solid #e9d5ff", borderRadius: "var(--radius-full)", padding: "var(--space-2) var(--space-5)", marginBottom: "var(--space-2)" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#7c3aed", display: "block" }} />
          <span style={{ fontSize: "var(--text-sm)", fontWeight: 800, color: "#7c3aed", textTransform: "uppercase", letterSpacing: "0.06em" }}>Frontend — The Dining Room</span>
        </div>
        <p style={{ ...prose, marginTop: "var(--space-3)" }}>
          The frontend is everything you see in the browser — the pages, tables, badges,
          charts, forms, and buttons. It's built with React and Next.js, and it runs
          inside your browser tab, not on any server.
        </p>
      </div>

      <Section label="07" title="React — The UI Building Block System">
        <TechCard
          name="React"
          version="19.x"
          role="Builds the user interface out of reusable components"
          color="#0ea5e9"
          bg="#f0f9ff"
          border="#bae6fd"
        >
          <p style={prose}>
            React is a JavaScript library for building user interfaces. The key idea is
            <Strong> components</Strong> — small, reusable pieces of UI that you build once
            and use everywhere. In this project, <code style={{ background: "var(--surface-offset)", padding: "2px 5px", borderRadius: 4, fontSize: 12 }}>RiskBadge</code> is
            a component. You write it once and use it in every table row without copying
            the code 150 times.
          </p>
          <p style={{ ...prose, marginTop: "var(--space-3)" }}>
            React also handles <Strong>reactivity</Strong> — when data changes (e.g. you add
            a supplier), React automatically updates only the parts of the page that changed,
            without reloading the whole page. Before React, you had to manually find the
            HTML element and change it — very error-prone.
          </p>
          <CodeSnip lines={[
            "// A component is just a function that returns HTML-like code",
            "function RiskBadge({ level }: { level: string }) {",
            "  const colors = { low: 'green', medium: 'amber', critical: 'red' }",
            "  return (",
            "    <span style={{ color: colors[level] }}>",
            "      ● {level}",
            "    </span>",
            "  )",
            "}",
            "",
            "// Use it anywhere — reusable",
            "<RiskBadge level='critical' />",
          ]} />
          <Analogy icon="🧱">
            React components are like <strong>LEGO bricks</strong>. You design individual
            bricks (RiskBadge, Table, Modal, Button) and then snap them together to build
            the full page. Change one brick and it updates everywhere it's used.
          </Analogy>
        </TechCard>
      </Section>

      <Section label="08" title="Next.js — The React Framework">
        <TechCard
          name="Next.js"
          version="15.3"
          role="Organises the whole app — routing, pages, server rendering, API calls"
          color="#1d4ed8"
          bg="#eff6ff"
          border="#bfdbfe"
        >
          <p style={prose}>
            React on its own just gives you components. It doesn't tell you how to handle
            URLs, how to structure pages, or how to fetch data from the backend efficiently.
            <Strong> Next.js</Strong> is a framework built on top of React that solves all of
            that. It provides the <Strong>App Router</Strong> — a folder structure where the
            folder name becomes the URL.
          </p>
          <div style={{ marginTop: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {[
              { path: "app/page.tsx", url: "localhost:3000/", desc: "Overview dashboard" },
              { path: "app/suppliers/page.tsx", url: "localhost:3000/suppliers", desc: "Suppliers table with CRUD" },
              { path: "app/analysis/page.tsx", url: "localhost:3000/analysis", desc: "Fuzzy analysis page" },
              { path: "app/explainer/page.tsx", url: "localhost:3000/explainer", desc: "Fuzzy logic explanation" },
              { path: "app/techstack/page.tsx", url: "localhost:3000/techstack", desc: "This page!" },
            ].map(r => (
              <div key={r.path} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "var(--space-3)", alignItems: "center", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "var(--space-3) var(--space-4)" }}>
                <code style={{ fontSize: 11, fontFamily: "monospace", color: "var(--primary)" }}>{r.path}</code>
                <code style={{ fontSize: 11, fontFamily: "monospace", color: "var(--text-muted)" }}>{r.url}</code>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{r.desc}</span>
              </div>
            ))}
          </div>
          <p style={{ ...prose, marginTop: "var(--space-4)" }}>
            Next.js also introduced <Strong>Server Components</Strong> — components that run on
            the server, not the browser. This means data fetching happens before the page
            reaches the user, so there's no loading spinner for the initial data. Faster,
            better for SEO, and more secure.
          </p>
          <Analogy icon="🏗️">
            React is the <strong>bricks</strong>. Next.js is the <strong>blueprint and
            construction rules</strong> — it tells you where each room goes, how to move
            between rooms (routing), and which rooms are built before guests arrive
            (server rendering) vs. on demand (client rendering).
          </Analogy>
        </TechCard>
      </Section>

      <Section label="09" title="TypeScript — Typed JavaScript">
        <TechCard
          name="TypeScript"
          version="5.x"
          role="JavaScript with type safety — catches bugs before the code even runs"
          color="#0369a1"
          bg="#f0f9ff"
          border="#bae6fd"
        >
          <p style={prose}>
            JavaScript is the language that runs in browsers. TypeScript is JavaScript
            with one superpower: <Strong>types</Strong>. You tell TypeScript what kind of
            data each variable holds, and it warns you at code-writing time (not runtime)
            if you make a mistake.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", marginTop: "var(--space-4)" }}>
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "var(--radius-md)", padding: "var(--space-4)" }}>
              <p style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "#dc2626", marginBottom: "var(--space-3)" }}>❌ JavaScript — error at runtime</p>
              <code style={{ fontFamily: "monospace", fontSize: 11, color: "#94a3b8", lineHeight: 2, display: "block" }}>
                {`const score = "hello"\nscore.toFixed(1) // CRASHES when user\n               // opens the page`}
              </code>
            </div>
            <div style={{ background: "var(--low-bg)", border: "1px solid var(--low-border)", borderRadius: "var(--radius-md)", padding: "var(--space-4)" }}>
              <p style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--low)", marginBottom: "var(--space-3)" }}>✅ TypeScript — caught while writing</p>
              <code style={{ fontFamily: "monospace", fontSize: 11, color: "#94a3b8", lineHeight: 2, display: "block" }}>
                {`const score: number = "hello"\n// Red underline instantly:\n// "string not assignable to number"`}
              </code>
            </div>
          </div>
          <Analogy icon="🔍">
            TypeScript is like a <strong>spell-checker for code</strong>. Just like Word
            underlines a misspelled word in red before you print the document, TypeScript
            underlines type mismatches before you run the code.
          </Analogy>
        </TechCard>
      </Section>

      {/* ── CONNECTION ── */}
      <div style={{ marginBottom: "var(--space-6)", marginTop: "var(--space-4)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)", background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: "var(--radius-full)", padding: "var(--space-2) var(--space-5)", marginBottom: "var(--space-2)" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ea580c", display: "block" }} />
          <span style={{ fontSize: "var(--text-sm)", fontWeight: 800, color: "#ea580c", textTransform: "uppercase", letterSpacing: "0.06em" }}>The Connection — How They Talk</span>
        </div>
      </div>

      <Section label="10" title="HTTP & JSON — The Language They Speak">
        <p style={prose}>
          The frontend and backend are two completely separate programs. The frontend runs
          in your browser. The backend runs on your computer (or a server) on port 8000.
          They communicate using <Strong>HTTP</Strong> — the same protocol your browser uses
          to load any website.
        </p>
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          The data they exchange is in <Strong>JSON</Strong> format — a simple text format
          for structured data. It looks exactly like a JavaScript object:
        </p>
        <CodeSnip lines={[
          '// FastAPI sends this JSON back for one supplier:',
          '{',
          '  "supplier_id": "S001",',
          '  "supplier_name": "Alpha Metals",',
          '  "supplier_reliability": 92,',
          '  "overall_risk_score": 12.4,',
          '  "overall_risk_level": "low"',
          '}',
          '',
          '// React receives this, stores it in a variable,',
          '// and renders it as a table row automatically.',
        ]} />
        <Analogy icon="📨">
          HTTP is like <strong>postal mail between two buildings</strong>. JSON is the
          <strong> standardised letter format</strong> both buildings agreed to use.
          The frontend writes a letter ("give me suppliers"), puts it in an envelope
          addressed to port 8000, and the backend reads it, prepares the data, and
          mails back the answer in the same JSON format.
        </Analogy>
      </Section>

      <Section label="11" title="fetch() — The Frontend's Postman">
        <p style={prose}>
          Inside the frontend code, whenever we need data from the backend, we use the
          browser's built-in <code style={{ background: "var(--surface-offset)", padding: "2px 5px", borderRadius: 4, fontSize: 12 }}>fetch()</code> function.
          It sends an HTTP request to a URL, waits for the response, and gives you back the data.
        </p>
        <CodeSnip lines={[
          "// This runs on the server (Next.js Server Component)",
          "// before the page is sent to the browser",
          "",
          "const response = await fetch('http://localhost:8000/risk/suppliers')",
          "// response is raw HTTP — we need to extract the JSON:",
          "const suppliers = await response.json()",
          "",
          "// Now 'suppliers' is a JavaScript array of 150 objects",
          "// We pass it to React to render as table rows",
        ]} />
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          In Next.js Server Components, this fetch happens on the server before the page
          reaches the browser. So when you open the Suppliers page, the data is already
          there — you see a fully loaded table instantly, not a spinning loader.
        </p>
      </Section>

      <Section label="12" title="CORS — The Security Handshake">
        <p style={prose}>
          By default, browsers block JavaScript from talking to a different server than
          the one that served the page. Your frontend is at <code style={{ background: "var(--surface-offset)", padding: "2px 5px", borderRadius: 4, fontSize: 12 }}>localhost:3000</code> and
          your backend is at <code style={{ background: "var(--surface-offset)", padding: "2px 5px", borderRadius: 4, fontSize: 12 }}>localhost:8000</code> — different ports,
          so the browser treats them as different "origins" and blocks requests.
        </p>
        <p style={{ ...prose, marginTop: "var(--space-4)" }}>
          <Strong>CORS (Cross-Origin Resource Sharing)</Strong> is a mechanism to explicitly allow this.
          In our FastAPI backend we added a single middleware (a plugin that runs on every request)
          that tells the browser: "yes, requests from localhost:3000 are allowed."
        </p>
        <CodeSnip lines={[
          "# This goes in main.py",
          "app.add_middleware(",
          "    CORSMiddleware,",
          '    allow_origins=["*"],   # allow requests from any origin',
          '    allow_methods=["*"],   # allow GET, POST, PUT, DELETE',
          '    allow_headers=["*"],   # allow any headers',
          ")",
        ]} />
        <Analogy icon="🤝">
          CORS is like a <strong>bouncer at a club with a guest list</strong>. By default,
          the bouncer (browser) blocks anyone from a different address from entering.
          Adding CORS middleware is like telling the bouncer: "anyone from localhost:3000
          is on the guest list — let them in."
        </Analogy>
      </Section>

      <Section label="13" title="Environment Variables — The Config System">
        <p style={prose}>
          How does the frontend know where the backend lives? It could be
          <code style={{ background: "var(--surface-offset)", padding: "2px 5px", borderRadius: 4, fontSize: 12, margin: "0 4px" }}>localhost:8000</code>
          locally but a completely different URL on Render after deployment.
          <Strong> Environment variables</Strong> solve this — they're configuration values
          stored outside the code itself.
        </p>
        <CodeSnip lines={[
          "# .env.local (local development)",
          "NEXT_PUBLIC_API_BASE=http://localhost:8000",
          "",
          "# On Render (production) you set:",
          "NEXT_PUBLIC_API_BASE=https://supply-chain-backend.onrender.com",
          "",
          "# In the code, you just read the variable:",
          'const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000"',
          "",
          "# Same code works in both environments — no changes needed",
        ]} />
        <Analogy icon="⚙️">
          Environment variables are like <strong>settings on your phone</strong>. Your
          WhatsApp app uses the same code everywhere, but reads your phone number from
          settings. Change the setting and the app behaves differently — no need to
          reinstall the app.
        </Analogy>
      </Section>

      {/* Summary card */}
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)", borderRadius: "var(--radius-xl)", padding: "var(--space-8)", marginTop: "var(--space-12)", color: "white" }}>
        <p style={{ fontSize: "var(--text-xs)", fontWeight: 600, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "var(--space-4)" }}>Full Stack at a Glance</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)" }}>
          <div>
            <p style={{ fontWeight: 800, fontSize: "var(--text-base)", marginBottom: "var(--space-4)", color: "#93c5fd" }}>Backend (The Kitchen)</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {[
                { tech: "Python", role: "The language" },
                { tech: "FastAPI", role: "The web server / API" },
                { tech: "Pandas", role: "CSV read/write" },
                { tech: "NumPy", role: "Fuzzy math engine" },
                { tech: "Pydantic", role: "Data validation" },
                { tech: "Uvicorn", role: "Runs the server" },
              ].map(t => (
                <div key={t.tech} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: "var(--text-sm)" }}>{t.tech}</span>
                  <span style={{ fontSize: "var(--text-xs)", opacity: 0.6 }}>{t.role}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontWeight: 800, fontSize: "var(--text-base)", marginBottom: "var(--space-4)", color: "#c4b5fd" }}>Frontend (The Dining Room)</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {[
                { tech: "Next.js 15", role: "App framework + routing" },
                { tech: "React 19", role: "UI components" },
                { tech: "TypeScript", role: "Type-safe JavaScript" },
                { tech: "fetch()", role: "Talks to the backend" },
                { tech: "CSS Variables", role: "Design tokens / theming" },
                { tech: "Vercel / Local", role: "Where it's hosted" },
              ].map(t => (
                <div key={t.tech} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: "var(--text-sm)" }}>{t.tech}</span>
                  <span style={{ fontSize: "var(--text-xs)", opacity: 0.6 }}>{t.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

// ── Sub-components ──────────────────────────────────────────────────────

const prose: React.CSSProperties = {
  fontSize: "var(--text-sm)", color: "var(--text-muted)",
  lineHeight: 1.8, maxWidth: 760,
};

function Strong({ children }: { children: React.ReactNode }) {
  return <strong style={{ color: "var(--text-primary)", fontWeight: 700 }}>{children}</strong>;
}

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: "var(--space-10)", paddingBottom: "var(--space-8)", borderBottom: "1px solid var(--divider)" }}>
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

function TechCard({ name, version, role, color, bg, border, children }: {
  name: string; version: string; role: string;
  color: string; bg: string; border: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", marginBottom: "var(--space-5)", background: bg, border: `1px solid ${border}`, borderRadius: "var(--radius-lg)", padding: "var(--space-4) var(--space-5)" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", fontWeight: 800, color }}>{name}</span>
            <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, color, background: "white", border: `1px solid ${border}`, padding: "2px 8px", borderRadius: "var(--radius-full)" }}>v{version}</span>
          </div>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginTop: 4 }}>{role}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function CodeSnip({ lines }: { lines: string[] }) {
  return (
    <div style={{ background: "#0f172a", borderRadius: "var(--radius-lg)", padding: "var(--space-5)", marginTop: "var(--space-4)", overflowX: "auto" }}>
      {lines.map((line, i) => (
        <div key={i} style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 1.9, color: line.startsWith("#") || line.startsWith("//") ? "#64748b" : line.includes(":") && !line.includes("//") ? "#93c5fd" : "#e2e8f0" }}>
          {line || "\u00A0"}
        </div>
      ))}
    </div>
  );
}

function Analogy({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "var(--space-4) var(--space-5)", marginTop: "var(--space-4)", display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
      <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>
      <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.7 }}>{children}</p>
    </div>
  );
}