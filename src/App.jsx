import { useState, useEffect } from "react";

const CATS = ["Food", "Transport", "Housing", "Health", "Salary", "Other"];
const fmt = n => "₹" + n.toLocaleString("en-IN");
const SAMPLE = [
  { id: "1", title: "Salary", amt: 75000, cat: "Salary", type: "income", date: "2026-03-01" },
  { id: "2", title: "Rent", amt: 18000, cat: "Housing", type: "expense", date: "2026-03-02" },
  { id: "3", title: "Groceries", amt: 4200, cat: "Food", type: "expense", date: "2026-03-05" },
];

export default function App() {
  const [txn, setTxn] = useState(() => JSON.parse(localStorage.getItem("txn")) || SAMPLE);
  const [bud, setBud] = useState(() => JSON.parse(localStorage.getItem("bud")) || 50000);
  const [pg, setPg] = useState("dash");

  useEffect(() => localStorage.setItem("txn", JSON.stringify(txn)), [txn]);
  useEffect(() => localStorage.setItem("bud", JSON.stringify(bud)), [bud]);

  const inc = txn.filter(t => t.type === "income").reduce((s, t) => s + t.amt, 0);
  const exp = txn.filter(t => t.type === "expense").reduce((s, t) => s + t.amt, 0);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 100%)", color: "#fff", fontFamily: "sans-serif", paddingBottom: 80 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap'); body { font-family: 'Inter', sans-serif; } input:focus, select:focus { background: rgba(42, 42, 62, 0.9) !important; border-color: rgba(59, 130, 246, 0.8) !important; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15) !important; }`}</style>
      
      <div style={{ background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)", padding: "20px", textAlign: "center", fontSize: 24, fontWeight: "bold", boxShadow: "0 4px 20px rgba(59, 130, 246, 0.3)" }}>💹 FinTrack</div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 15px" }}>
        {pg === "dash" && <Dashboard txn={txn} inc={inc} exp={exp} />}
        {pg === "txn" && <Txns txn={txn} setTxn={setTxn} />}
        {pg === "add" && <Add setTxn={setTxn} txn={txn} setPg={setPg} />}
        {pg === "bud" && <Budget bud={bud} setBud={setBud} exp={exp} />}
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "rgba(26, 26, 46, 0.95)", backdropFilter: "blur(10px)", borderTop: "2px solid rgba(59, 130, 246, 0.3)", display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", maxWidth: 800, width: "100%" }}>
          {[{ id: "dash", icon: "📊" }, { id: "txn", icon: "💼" }, { id: "add", icon: "➕" }, { id: "bud", icon: "💰" }].map(n => (
            <button key={n.id} onClick={() => setPg(n.id)} style={{ flex: 1, background: "none", border: "none", padding: 16, cursor: "pointer", color: pg === n.id ? "#3b82f6" : "#888", fontSize: 22, transition: "all 0.3s", borderBottom: pg === n.id ? "3px solid #3b82f6" : "3px solid transparent" }}>
              {n.icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Dashboard({ txn, inc, exp }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 20px 0", fontSize: 22, fontWeight: 700 }}>Dashboard</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        <Card label="Income" value={fmt(inc)} color="#10b981" icon="📈" />
        <Card label="Expense" value={fmt(exp)} color="#ef4444" icon="📉" />
      </div>
      <div style={{ background: "rgba(26, 26, 46, 0.8)", padding: 20, borderRadius: 12, backdropFilter: "blur(10px)", border: "1px solid rgba(59, 130, 246, 0.2)" }}>
        <h3 style={{ margin: "0 0 15px 0", fontSize: 16, fontWeight: 600 }}>📝 Recent</h3>
        {txn.slice(0, 5).map(t => (
          <div key={t.id} style={{ padding: "12px 0", borderBottom: "1px solid rgba(59, 130, 246, 0.1)", fontSize: 13 }}>
            <div style={{ fontWeight: 600, color: "#e0e0e0", marginBottom: 4 }}>{t.title}</div>
            <div style={{ color: "#aaa", fontSize: 11, marginBottom: 4 }}>{t.cat} • {t.date}</div>
            <div style={{ color: t.type === "income" ? "#10b981" : "#ef4444", fontWeight: 700, fontSize: 14 }}>{t.type === "income" ? "+" : "-"}{fmt(t.amt)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Card({ label, value, color, icon }) {
  return (
    <div style={{ background: "rgba(26, 26, 46, 0.8)", padding: 18, borderRadius: 12, backdropFilter: "blur(10px)", border: `1px solid rgba(${color === "#10b981" ? "16, 185, 129" : "239, 68, 68"}, 0.2)`, transition: "all 0.3s", cursor: "pointer", boxShadow: `0 4px 15px ${color === "#10b981" ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)"}` }}>
      <div style={{ color: "#aaa", fontSize: 12, marginBottom: 8 }}>{icon} {label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

function Txns({ txn, setTxn }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 20px 0", fontSize: 22, fontWeight: 700 }}>💼 Transactions</h2>
      {txn.length === 0 ? <div style={{ textAlign: "center", color: "#666", padding: "40px 20px" }}>No transactions yet</div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {txn.map(t => (
            <div key={t.id} style={{ background: "rgba(26, 26, 46, 0.8)", padding: 14, borderRadius: 10, borderLeft: `4px solid ${t.type === "income" ? "#10b981" : "#ef4444"}`, display: "flex", justifyContent: "space-between", backdropFilter: "blur(10px)", border: "1px solid rgba(59, 130, 246, 0.1)", transition: "all 0.3s" }}>
              <div><div style={{ fontWeight: 600, color: "#e0e0e0" }}>{t.title}</div><div style={{ fontSize: 11, color: "#aaa", marginTop: 4 }}>{t.cat}</div></div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: t.type === "income" ? "#10b981" : "#ef4444", fontWeight: 700, marginBottom: 6 }}>{t.type === "income" ? "+" : "-"}{fmt(t.amt)}</div>
                <button onClick={() => setTxn(txn.filter(x => x.id !== t.id))} style={{ background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)", border: "none", borderRadius: 6, padding: "4px 12px", color: "#fff", cursor: "pointer", fontSize: 11, fontWeight: 600, transition: "all 0.3s", boxShadow: "0 2px 10px rgba(239, 68, 68, 0.2)" }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Add({ setTxn, txn, setPg }) {
  const [form, setForm] = useState({ title: "", amt: "", cat: "Food", type: "expense", date: new Date().toISOString().split("T")[0] });
  const add = () => {
    if (!form.title || !form.amt) return;
    setTxn([{ ...form, id: Date.now().toString(), amt: Number(form.amt) }, ...txn]);
    setPg("txn");
  };
  return (
    <div>
      <h2 style={{ margin: "0 0 20px 0", fontSize: 22, fontWeight: 700 }}>➕ Add Transaction</h2>
      <div style={{ background: "rgba(26, 26, 46, 0.8)", padding: 20, borderRadius: 12, backdropFilter: "blur(10px)", border: "1px solid rgba(59, 130, 246, 0.2)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={{ background: "rgba(42, 42, 62, 0.6)", border: "1.5px solid rgba(59, 130, 246, 0.3)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, transition: "all 0.3s" }} />
          <input type="number" placeholder="Amount" value={form.amt} onChange={(e) => setForm({ ...form, amt: e.target.value })} style={{ background: "rgba(42, 42, 62, 0.6)", border: "1.5px solid rgba(59, 130, 246, 0.3)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, transition: "all 0.3s" }} />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} style={{ background: "rgba(42, 42, 62, 0.6)", border: "1.5px solid rgba(59, 130, 246, 0.3)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, transition: "all 0.3s" }}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} style={{ background: "rgba(42, 42, 62, 0.6)", border: "1.5px solid rgba(59, 130, 246, 0.3)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, transition: "all 0.3s" }}>
            {CATS.map(c => <option key={c}>{c}</option>)}
          </select>
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ background: "rgba(42, 42, 62, 0.6)", border: "1.5px solid rgba(59, 130, 246, 0.3)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, transition: "all 0.3s" }} />
          <button onClick={add} style={{ background: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)", border: "none", borderRadius: 8, padding: "14px 20px", color: "#fff", fontWeight: 700, cursor: "pointer", transition: "all 0.3s", boxShadow: "0 4px 15px rgba(16, 185, 129, 0.3)", fontSize: 15 }}>Add Transaction</button>
        </div>
      </div>
    </div>
  );
}

function Budget({ bud, setBud, exp }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 20px 0", fontSize: 22, fontWeight: 700 }}>💰 Budget</h2>
      <div style={{ background: "rgba(26, 26, 46, 0.8)", padding: 20, marginBottom: 20, borderRadius: 12, backdropFilter: "blur(10px)", border: "1px solid rgba(59, 130, 246, 0.2)" }}>
        <label style={{ display: "block", marginBottom: 12, color: "#aaa", fontSize: 13, fontWeight: 600 }}>Set Monthly Budget (₹)</label>
        <div style={{ display: "flex", gap: 10 }}>
          <input type="number" value={bud} onChange={(e) => setBud(Number(e.target.value))} style={{ flex: 1, background: "rgba(42, 42, 62, 0.6)", border: "1.5px solid rgba(59, 130, 246, 0.3)", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, transition: "all 0.3s" }} />
          <button onClick={() => localStorage.setItem("bud", JSON.stringify(bud))} style={{ background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)", border: "none", borderRadius: 8, padding: "12px 24px", color: "#fff", cursor: "pointer", fontWeight: 700, transition: "all 0.3s", boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)" }}>Save</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Card label="Budget" value={fmt(bud)} color="#3b82f6" icon="🎯" />
        <Card label="Spent" value={fmt(exp)} color={exp > bud ? "#ef4444" : "#10b981"} icon={exp > bud ? "⚠️" : "✅"} />
      </div>
    </div>
  );
}
