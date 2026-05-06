import { useState } from "react";

const RATE = 14;
const GOLD = "#C9A84C";
const GOLD_ITALIC = "#D4A843";

function fmt(n) {
  return "KSh " + Math.round(n).toLocaleString();
}
function calcMonthly(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  return (principal * (r * Math.pow(1 + r, months))) / (Math.pow(1 + r, months) - 1);
}

const inputStyle = {
  width: "100%",
  background: "#1e1e1e",
  border: "1px solid #2e2e2e",
  borderRadius: 6,
  padding: "11px 14px",
  fontSize: 14,
  color: "#ccc",
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 0.2s",
  boxSizing: "border-box",
};

function DarkInput({ placeholder, type = "text", prefix, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      {prefix && (
        <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: "#555", pointerEvents: "none" }}>
          {prefix}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...inputStyle,
          paddingLeft: prefix ? 38 : 14,
          borderColor: focused ? GOLD : "#2e2e2e",
          color: focused ? "#e8e8e8" : "#888",
        }}
      />
    </div>
  );
}

function DarkSelect({ options, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      value={value}
      onChange={onChange}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{ ...inputStyle, cursor: "pointer", appearance: "none", borderColor: focused ? GOLD : "#2e2e2e" }}
    >
      {options.map((o) => typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  );
}

function Field({ label, required, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "#555" }}>
        {label}{required && <span style={{ color: GOLD, marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function BadgeGroup({ options, selected, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {options.map((opt) => (
        <button key={opt} onClick={() => onSelect(opt)} style={{
          fontSize: 12, padding: "5px 14px", borderRadius: 20,
          border: `1px solid ${selected === opt ? GOLD : "#2e2e2e"}`,
          cursor: "pointer",
          background: selected === opt ? "rgba(201,168,76,0.12)" : "transparent",
          color: selected === opt ? GOLD : "#555",
          fontFamily: "inherit", transition: "all 0.15s",
        }}>{opt}</button>
      ))}
    </div>
  );
}

function SummaryRow({ label, value, total }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: total ? "12px 0 0" : "6px 0",
      borderBottom: total ? "none" : "1px solid #222",
      marginTop: total ? 4 : 0,
    }}>
      <span style={{ fontSize: 13, color: "#555" }}>{label}</span>
      <span style={{ fontSize: total ? 17 : 13, fontWeight: total ? 600 : 400, color: total ? GOLD : "#888" }}>{value}</span>
    </div>
  );
}

const section = { padding: "1.6rem 2rem", borderBottom: "1px solid #1e1e1e" };
const grid2 = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 };
const grid3 = { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 };

export default function Financing() {
  const [amount, setAmount] = useState(500000);
  const [term, setTerm] = useState("36");
  const [purpose, setPurpose] = useState("Business expansion");
  const [rateType, setRateType] = useState("Fixed rate");
  const [empStatus, setEmpStatus] = useState("Employed");
  const [collateral, setCollateral] = useState("None");
  const [submitted, setSubmitted] = useState(false);

  const monthly = calcMonthly(amount, RATE, Number(term));
  const total = monthly * Number(term);

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: "#141414", minHeight: "100vh", padding: "2rem 1rem" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 620, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: GOLD, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>
            FINANCING APPLICATION
          </p>
          <h1 style={{ fontSize: 42, fontWeight: 500, color: "#e8e2d4", margin: "0 0 14px", lineHeight: 1.15 }}>
            Let's fund your{" "}
            <em style={{ color: GOLD_ITALIC, fontStyle: "italic", fontWeight: 400 }}>vision</em>
          </h1>
          <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7, margin: 0, fontFamily: "'DM Sans', sans-serif", maxWidth: 420, marginLeft: "auto", marginRight: "auto" }}>
            Fill in the form below and our financing team will review your application within 24 hours.
          </p>
        </div>

        {/* Card */}
        <div style={{ background: "#181818", borderRadius: 16, border: "1px solid #222", overflow: "hidden" }}>

          {/* Loan Details */}
          <div style={section}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3a3a3a", marginBottom: 18, fontFamily: "'DM Sans', sans-serif" }}>Loan details</p>
            <div style={{ background: "#111", borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, border: "1px solid #1e1e1e" }}>
              <span style={{ fontSize: 13, color: "#444", fontFamily: "'DM Sans', sans-serif" }}>Requested amount</span>
              <span style={{ fontSize: 24, fontWeight: 600, color: GOLD, letterSpacing: "0.01em" }}>{fmt(amount)}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <span style={{ fontSize: 11, color: "#333", minWidth: 48, fontFamily: "'DM Sans', sans-serif" }}>KSh 50K</span>
              <input type="range" min={50000} max={5000000} step={50000} value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{ flex: 1, accentColor: GOLD, cursor: "pointer", height: 2 }} />
              <span style={{ fontSize: 11, color: "#333", minWidth: 40, fontFamily: "'DM Sans', sans-serif" }}>KSh 5M</span>
            </div>
            <div style={{ ...grid2, marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>
              <Field label="Loan purpose">
                <DarkSelect value={purpose} onChange={e => setPurpose(e.target.value)}
                  options={["Business expansion","Equipment purchase","Working capital","Real estate","Vehicle","Personal","Education","Other"]} />
              </Field>
              <Field label="Repayment period">
                <DarkSelect value={term} onChange={e => setTerm(e.target.value)}
                  options={[12,24,36,48,60].map(m => ({ v: String(m), l: `${m} months` }))} />
              </Field>
            </div>
            <Field label="Interest type">
              <BadgeGroup options={["Fixed rate","Variable rate"]} selected={rateType} onSelect={setRateType} />
            </Field>
          </div>

          {/* Personal Info */}
          <div style={{ ...section, fontFamily: "'DM Sans', sans-serif" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3a3a3a", marginBottom: 18 }}>Personal information</p>
            <div style={{ ...grid2, marginBottom: 14 }}>
              <Field label="First name"><DarkInput placeholder="Jane" /></Field>
              <Field label="Last name"><DarkInput placeholder="Mwangi" /></Field>
            </div>
            <div style={{ ...grid2, marginBottom: 14 }}>
              <Field label="National ID / Passport"><DarkInput placeholder="12345678" /></Field>
              <Field label="Date of birth"><DarkInput type="date" /></Field>
            </div>
            <div style={grid2}>
              <Field label="Phone" required><DarkInput type="tel" placeholder="+254 7XX XXX XXX" /></Field>
              <Field label="Email address" required><DarkInput type="email" placeholder="jane@example.com" /></Field>
            </div>
          </div>

          {/* Employment */}
          <div style={{ ...section, fontFamily: "'DM Sans', sans-serif" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3a3a3a", marginBottom: 18 }}>Employment & income</p>
            <div style={{ marginBottom: 16 }}>
              <Field label="Employment status">
                <BadgeGroup options={["Employed","Self-employed","Business owner","Other"]} selected={empStatus} onSelect={setEmpStatus} />
              </Field>
            </div>
            <div style={{ ...grid2, marginBottom: 14 }}>
              <Field label="Employer / business"><DarkInput placeholder="Acme Ltd" /></Field>
              <Field label="Job title"><DarkInput placeholder="Manager" /></Field>
            </div>
            <div style={grid3}>
              <Field label="Monthly income"><DarkInput placeholder="80,000" prefix="KSh" type="number" /></Field>
              <Field label="Other income"><DarkInput placeholder="0" prefix="KSh" type="number" /></Field>
              <Field label="Monthly expenses"><DarkInput placeholder="40,000" prefix="KSh" type="number" /></Field>
            </div>
          </div>

          {/* Collateral */}
          <div style={{ ...section, fontFamily: "'DM Sans', sans-serif" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3a3a3a", marginBottom: 18 }}>Collateral & guarantor</p>
            <div style={{ marginBottom: 14 }}>
              <Field label="Collateral type">
                <DarkSelect value={collateral} onChange={e => setCollateral(e.target.value)}
                  options={["None","Land / property title","Motor vehicle logbook","Fixed deposit","Shares / securities","Salary assignment","Other"]} />
              </Field>
            </div>
            <div style={grid2}>
              <Field label="Guarantor full name"><DarkInput placeholder="Optional" /></Field>
              <Field label="Guarantor phone"><DarkInput type="tel" placeholder="Optional" /></Field>
            </div>
          </div>

          {/* Estimate */}
          <div style={section}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#3a3a3a", marginBottom: 18, fontFamily: "'DM Sans', sans-serif" }}>Loan estimate</p>
            <div style={{ background: "#111", borderRadius: 10, padding: "14px 18px", border: "1px solid #1e1e1e" }}>
              <SummaryRow label="Loan amount" value={fmt(amount)} />
              <SummaryRow label="Interest rate" value={`${RATE}% p.a.`} />
              <SummaryRow label="Term" value={`${term} months`} />
              <SummaryRow label="Est. monthly repayment" value={fmt(monthly)} />
              <SummaryRow label="Total repayable" value={fmt(total)} total />
            </div>
            <p style={{ fontSize: 11, color: "#333", marginTop: 8, fontFamily: "'DM Sans', sans-serif" }}>Estimates are indicative only. Final terms subject to credit assessment.</p>
          </div>

          {/* Notes */}
          <div style={{ ...section, fontFamily: "'DM Sans', sans-serif" }}>
            <Field label="Additional notes">
              <textarea placeholder="Tell us anything else about your application..." rows={3}
                style={{ ...inputStyle, resize: "vertical", minHeight: 80, lineHeight: 1.6, color: "#888" }} />
            </Field>
          </div>

          {/* Footer */}
          <div style={{ padding: "1.25rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #1e1e1e", background: "#141414" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#2d6a4f", display: "inline-block" }} />
              <span style={{ fontSize: 12, color: "#3a5940", fontFamily: "'DM Sans', sans-serif" }}>
                {submitted ? "Application submitted successfully" : "Usually reviews within a day"}
              </span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setAmount(500000); setTerm("36"); setSubmitted(false); }}
                style={{ background: "transparent", border: "1px solid #2a2a2a", borderRadius: 8, padding: "9px 18px", fontSize: 13, color: "#444", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s" }}>
                Reset
              </button>
              <button onClick={() => setSubmitted(true)}
                style={{ background: GOLD, border: "none", borderRadius: 8, padding: "9px 22px", fontSize: 13, color: "#1a1100", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, letterSpacing: "0.02em", transition: "opacity 0.15s" }}>
                Submit application →
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
