import { useState, useEffect } from "react";

const screens = ["Onboarding", "Dashboard", "Sunday Sync", "Disruption Alert", "Payout Success", "Admin Dashboard", "Team Details"];

function TeamDetails() {
  const members = [
    { name: "Kulukuri Praneeth", email: "2300090274csitelge@gmail.com", role: "Team Lead" },
    { name: "Prudhvi", email: "Team Member", role: "Developer" },
    { name: "Roshan", email: "Team Member", role: "Designer" }
  ];

  return (
    <div style={{ padding: "40px 24px", color: "#fff", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ marginBottom: 40, textAlign: "center" }}>
        <div style={{ display: "inline-flex", padding: "12px 24px", borderRadius: 100, background: "rgba(0,245,160,0.1)", border: "1px solid rgba(0,245,160,0.2)", marginBottom: 20 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#00f5a0", textTransform: "uppercase", letterSpacing: 1.5 }}>Project GroceryGuard</span>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>Team Nicromancer</h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 15 }}>The force behind GroceryGuard</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {members.map((m, i) => (
          <div key={i} style={{ padding: 20, borderRadius: 24, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, border: "1px solid rgba(255,255,255,0.1)" }}>
              {i === 0 ? "👑" : "👤"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 2 }}>{m.name}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "'Outfit', sans-serif" }}>{m.email}</div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: i === 0 ? "#00f5a0" : "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 0.5, padding: "4px 10px", borderRadius: 8, background: i === 0 ? "rgba(0,245,160,0.05)" : "rgba(255,255,255,0.02)" }}>
              {m.role}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, padding: 24, borderRadius: 24, background: "linear-gradient(135deg, #00f5a022, #00d8f411)", border: "1px solid rgba(0,245,160,0.2)", textAlign: "center" }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 4 }}>System Status</div>
        <div style={{ fontSize: 12, color: "#00f5a0", fontWeight: 700 }}>Nicromancer Engine Active</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREEN 1: Onboarding
// ─────────────────────────────────────────────
function Screen1() {
  const [linked, setLinked] = useState(false);
  const [upiLinked, setUpiLinked] = useState(false);
  return (
    <div style={{ background: "linear-gradient(160deg,#0a0a14 0%,#0f172a 60%,#0a0a14 100%)", minHeight: "100%", padding: "0 0 32px 0", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ padding: "54px 24px 28px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#00f5a0,#00d8f4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: "0 8px 20px rgba(0,245,160,0.2)" }}>🛡️</div>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 24, color: "#fff", letterSpacing: "-0.8px" }}>GroceryGuard</span>
        </div>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, color: "#00f5a0", letterSpacing: 2.2, textTransform: "uppercase", fontWeight: 700, opacity: 0.9 }}>Built for India's gig workers</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 8, fontWeight: 500 }}>Zero manual claims · Auto payouts</div>
      </div>

      {/* Rider card */}
      <div style={{ margin: "0 20px 20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "24px 20px 20px", backdropFilter: "blur(10px)" }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1.8, marginBottom: 16, fontWeight: 600 }}>Rider Profile</div>
        {linked ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#00f5a0,#00d8f4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👤</div>
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 17, color: "#fff" }}>Ravi Kumar</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#00f5a0", fontWeight: 600, opacity: 0.8 }}>ID: ZPT-VIZ-003-7842</div>
              </div>
              <div style={{ marginLeft: "auto", background: "rgba(0,245,160,0.1)", border: "1px solid rgba(0,245,160,0.2)", borderRadius: 20, padding: "4px 10px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 10, color: "#00f5a0", fontWeight: 700 }}>✓ VERIFIED</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[["Zone","VIZ-003"],["Avg hrs/wk","24 hrs"],["Dark Store","Madhurawada"]].map(([k,v]) => (
                <div key={k} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "10px 12px", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.3)", fontWeight: 500, textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#fff", marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 20, lineHeight: 1.6, fontWeight: 400 }}>Connect your Zepto ID to instantly pull your rider profile and historical dark store data.</div>
            <button onClick={() => setLinked(true)} style={{ width: "100%", padding: "16px", background: "linear-gradient(135deg,#ff7b45,#ff5510)", border: "none", borderRadius: 16, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 14, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, letterSpacing: "-0.2px", boxShadow: "0 10px 25px rgba(255,123,69,0.2)" }}>
              <span style={{ fontSize: 18 }}>⚡</span> Connect Mock Zepto ID
            </button>
          </div>
        )}
      </div>

      {/* UPI Section */}
      <div style={{ margin: "0 20px 20px", background: upiLinked ? "rgba(0,245,160,0.04)" : "rgba(255,107,53,0.04)", border: `1px solid ${upiLinked ? "rgba(0,245,160,0.15)" : "rgba(255,107,53,0.15)"}`, borderRadius: 24, padding: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ fontSize: 20 }}>💳</span>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>Link UPI via Razorpay</div>
          {upiLinked && <div style={{ marginLeft: "auto", background: "rgba(0,245,160,0.12)", borderRadius: 20, padding: "3px 10px", fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "#00f5a0", fontWeight: 800, letterSpacing: 0.5 }}>LINKED</div>}
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 18, lineHeight: 1.6 }}>Enable 1-click UPI for auto premium debits every Sunday & instant payouts on approved claims.</div>
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {["Auto Debit","Instant Payout","Zero Fees"].map(f => (
            <div key={f} style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: "8px 4px", textAlign: "center", fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.4)", fontWeight: 600, border: "1px solid rgba(255,255,255,0.04)" }}>{f}</div>
          ))}
        </div>
        {!upiLinked && (
          <button onClick={() => setUpiLinked(true)} style={{ width: "100%", padding: "14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", cursor: "pointer" }}>
            Link UPI Account →
          </button>
        )}
        {upiLinked && <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "#00f5a0", textAlign: "center", fontWeight: 600 }}>✓ ravi.kumar@upi linked successfully</div>}
      </div>

      {/* CTA */}
      {linked && upiLinked && (
        <div style={{ margin: "0 20px" }}>
          <button style={{ width: "100%", padding: "18px", background: "linear-gradient(135deg,#00f5a0,#00d8f4)", border: "none", borderRadius: 20, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: "#0a0a14", cursor: "pointer", letterSpacing: "-0.4px", boxShadow: "0 15px 35px rgba(0,245,160,0.25)" }}>
            Activate Coverage →
          </button>
        </div>
      )}

      {/* Scope disclaimer */}
      <div style={{ margin: "20px 20px 0", background: "rgba(255,193,7,0.04)", border: "1px solid rgba(255,193,7,0.15)", borderRadius: 16, padding: "14px 16px", display: "flex", gap: 10, alignItems: "flex-start" }}>
        <span style={{ fontSize: 16, flexShrink: 0 }}>⚠️</span>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,193,7,0.7)", lineHeight: 1.6, fontWeight: 500 }}>
          <strong style={{ fontWeight: 700 }}>Scope Notice:</strong> Coverage is for <strong style={{ color: "#ffc107" }}>Loss of Income ONLY</strong> from external disruptions. No health/vehicle coverage included.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREEN 2: Worker Dashboard
// ─────────────────────────────────────────────
function Screen2() {
  return (
    <div style={{ background: "#060912", minHeight: "100%", padding: "0 0 32px 0" }}>
      {/* Top bar */}
      <div style={{ padding: "50px 24px 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 4, letterSpacing: 0.5 }}>Good morning,</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 24, color: "#fff", letterSpacing: "-0.5px" }}>Ravi Kumar 👋</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👤</div>
      </div>

      {/* Active Coverage Banner */}
      <div style={{ margin: "0 20px 20px", background: "linear-gradient(135deg,rgba(0,245,160,0.08),rgba(0,216,244,0.05))", border: "1px solid rgba(0,245,160,0.25)", borderRadius: 24, padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(0,245,160,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✅</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: "#00f5a0", textTransform: "uppercase", letterSpacing: 0.5 }}>Pro Tier Active</div>
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 26, fontWeight: 800, color: "#fff", marginBottom: 6 }}>₹6,000 <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>max payout</span></div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Zone VIZ-003 · Renews Sunday 8:00 AM</div>
        <div style={{ marginTop: 18, background: "rgba(255,255,255,0.04)", borderRadius: 10, height: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,0.02)" }}>
          <div style={{ height: "100%", width: "68%", background: "linear-gradient(90deg,#00f5a0,#00d8f4)", borderRadius: 8 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>WEEK 3 OF 4</span>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 10, color: "#00f5a0", fontWeight: 700 }}>4 DAYS UNTIL RENEWAL</span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ margin: "0 20px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: "20px" }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8, fontWeight: 700 }}>Income Saved</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 24, color: "#00f5a0", letterSpacing: "-0.5px" }}>₹2,715</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 4, fontWeight: 500 }}>Lifetime Total</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: "20px" }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8, fontWeight: 700 }}>Recent Claim</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 24, color: "#fff", letterSpacing: "-0.5px" }}>₹480</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 4, fontWeight: 500 }}>Paid Last Mon</div>
        </div>
      </div>

      {/* Weather Radar Widget */}
      <div style={{ margin: "0 20px 20px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 24, padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>🌩️ Weather Radar</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Madhurawada · VIZ-003</div>
          </div>
          <div style={{ background: "rgba(255,87,87,0.1)", border: "1px solid rgba(255,87,87,0.2)", borderRadius: 8, padding: "4px 10px", fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "#ff5757", fontWeight: 800 }}>HIGH RISK</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[
            { day: "Mon", icon: "☀️", risk: 0 },
            { day: "Tue", icon: "⛅", risk: 20 },
            { day: "Wed", icon: "🌧️", risk: 85 },
            { day: "Thu", icon: "🌧️", risk: 90 },
            { day: "Fri", icon: "⛅", risk: 30 },
            { day: "Sat", icon: "☀️", risk: 5 },
            { day: "Sun", icon: "☀️", risk: 5 },
          ].map(({ day, icon, risk }) => (
            <div key={day} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.25)", marginBottom: 6, fontWeight: 600 }}>{day}</div>
              <div style={{ fontSize: 16, marginBottom: 8 }}>{icon}</div>
              <div style={{ height: 40, background: "rgba(255,255,255,0.03)", borderRadius: 6, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", border: "1px solid rgba(255,255,255,0.02)" }}>
                <div style={{ width: "100%", height: `${risk}%`, background: risk > 60 ? "linear-gradient(180deg,#ff5757,#ff8c42)" : risk > 20 ? "rgba(255,193,7,0.4)" : "rgba(0,245,160,0.3)", borderRadius: 4 }} />
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 8, color: risk > 60 ? "#ff5757" : "rgba(255,255,255,0.2)", marginTop: 6, fontWeight: 700 }}>{risk}%</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, padding: "12px 14px", background: "rgba(255,87,87,0.05)", border: "1px solid rgba(255,87,87,0.1)", borderRadius: 14, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,87,87,0.9)", lineHeight: 1.5, fontWeight: 500 }}>
          <span style={{ fontWeight: 700, color: "#ff5757" }}>Rider Alert:</span> Heavy rain forecast for Wed/Thu. Payout triggers highly likely if deliveries stall.
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{ margin: "0 20px", background: "rgba(255,193,7,0.04)", border: "1px solid rgba(255,193,7,0.15)", borderRadius: 16, padding: "14px", display: "flex", gap: 10 }}>
        <span style={{ fontSize: 14 }}>⚠️</span>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,193,7,0.65)", lineHeight: 1.6, fontWeight: 500 }}>
          Coverage limited to <strong style={{ fontWeight: 700 }}>Loss of Income</strong> from climate events. Health/accidental claims not included.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREEN 3: Sunday Sync
// ─────────────────────────────────────────────
function Screen3() {
  const items = [
    { label: "Pro Tier Base", value: "₹125", sign: "base", color: "#fff" },
    { label: "Coastal Risk (VIZ-003)", value: "+₹25", sign: "+", color: "#ff8c42" },
    { label: "Season (Pre-monsoon)", value: "+₹12", sign: "+", color: "#ff8c42" },
    { label: "Forecast (2 rain days)", value: "+₹6", sign: "+", color: "#ff8c42" },
    { label: "Claim History (Clean)", value: "−₹12", sign: "−", color: "#00f5a0" },
  ];
  return (
    <div style={{ background: "#060912", minHeight: "100%", padding: "0 0 32px 0" }}>
      {/* Notification banner */}
      <div style={{ background: "linear-gradient(135deg,#1e1b4b,#0f172a)", padding: "50px 24px 32px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>🔔</div>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>Weekly Premium</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2, fontWeight: 500, letterSpacing: 0.5 }}>SUNDAY 8:00 AM · AUTO-CALC</div>
          </div>
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 6, fontWeight: 500 }}>THIS WEEK'S RATE</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 44, color: "#fff", letterSpacing: "-1.5px" }}>₹156</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "#00f5a0", marginTop: 8, fontWeight: 600 }}>Deducted via UPI · ravi.kumar@upi</div>
      </div>

      {/* AI/ML Breakdown */}
      <div style={{ margin: "24px 20px 0", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 18 }}>🤖</span>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>Risk Allocation</div>
        </div>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.25)", marginBottom: 20, fontWeight: 600, letterSpacing: 0.5 }}>MODEL V2.4.1 · XGBOOST ENSEMBLE</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {items.map(({ label, value, sign, color }, i) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: i < items.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 10px ${color}66` }} />
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{label}</div>
              </div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, padding: "18px", background: "linear-gradient(135deg,rgba(0,245,160,0.08),rgba(255,255,255,0.03))", borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid rgba(0,245,160,0.15)" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>Total Deduction</div>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 22, color: "#00f5a0" }}>₹156</div>
        </div>
      </div>

      {/* UPI Info */}
      <div style={{ margin: "24px 20px 0" }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "16px 18px", display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>🛡️</span>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>Zero-Paperwork Guarantee</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Automatic claim triggers enabled for triggers</div>
          </div>
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)", textAlign: "center", lineHeight: 1.6, fontWeight: 500 }}>
          Pause coverage or change tier before <span style={{ color: "rgba(255,255,255,0.5)" }}>Sunday 07:59 AM</span>.<br/>Premiums are non-refundable after debit.
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREEN 4: Disruption Alert
// ─────────────────────────────────────────────
function Screen4() {
  const [validating, setValidating] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setValidating(false), 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ background: "#0a0505", minHeight: "100%", padding: "0 0 32px 0" }}>
      {/* Alert Header */}
      <div style={{ background: "linear-gradient(135deg,#250808,#1a0505)", padding: "50px 24px 32px", borderBottom: "1px solid rgba(255,87,87,0.1)" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
          <div style={{ width: 48, height: 48, borderRadius: 16, background: "rgba(255,87,87,0.15)", border: "1px solid rgba(255,87,87,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 24, boxShadow: "0 0 30px rgba(255,87,87,0.2)" }}>🚨</div>
          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 17, color: "#ff5757", letterSpacing: "-0.2px" }}>Risk Trigger Active</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 2, fontWeight: 500 }}>WED · 14:32 IST · VIZ-003</div>
          </div>
        </div>
        <div style={{ background: "rgba(255,87,87,0.06)", border: "1px solid rgba(255,87,87,0.2)", borderRadius: 20, padding: "18px", marginBottom: 20 }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "#fff", lineHeight: 1.6, fontWeight: 400 }}>
            <strong style={{ color: "#ff5757", fontWeight: 700 }}>Heavy Rain Event Detected.</strong> Pre-calculated loss of income trigger activated for Madhurawada zone.
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { l: "Rainfall", v: "12.4mm/h", c: "#ff5757" },
            { l: "Duration", v: "4h Est.", c: "#ff8c42" },
            { l: "Status", v: "HALTED", c: "#ff5757" }
          ].map(s => (
            <div key={s.l} style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "12px 10px", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.3)", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>{s.l}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 14, color: s.c }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Fraud Validation */}
      <div style={{ margin: "24px 20px 0", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <span style={{ fontSize: 18 }}>🔍</span>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>Smart-Scan Validation</div>
          <div style={{ marginLeft: "auto", background: validating ? "rgba(255,193,7,0.12)" : "rgba(0,245,160,0.12)", border: `1px solid ${validating ? "rgba(255,193,7,0.2)" : "rgba(0,245,160,0.2)"}`, borderRadius: 20, padding: "4px 10px", fontFamily: "'Outfit', sans-serif", fontSize: 9, color: validating ? "#ffc107" : "#00f5a0", fontWeight: 800 }}>
            {validating ? "SCANNING" : "VERIFIED"}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: "GPS Proximity Check", desc: "Rider confirmed at VIZ-003", done: true },
            { label: "Velocity Check", desc: "No abnormal speed detected", done: !validating },
            { label: "Dark Store Status", desc: "Zepto API confirms halt", done: !validating },
          ].map(({ label, desc, done }) => (
            <div key={label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 22, height: 22, borderRadius: 8, background: done ? "rgba(0,245,160,0.15)" : "rgba(255,255,255,0.03)", border: `1px solid ${done ? "rgba(0,245,160,0.3)" : "rgba(255,255,255,0.08)"}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: done ? "#00f5a0" : "rgba(255,255,255,0.2)", marginTop: 2 }}>
                {done ? "✓" : "…"}
              </div>
              <div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, fontWeight: 700, color: done ? "#fff" : "rgba(255,255,255,0.3)" }}>{label}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2, fontWeight: 500 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Banner */}
      <div style={{ margin: "24px 20px 0", background: validating ? "rgba(255,255,255,0.03)" : "rgba(0,245,160,0.06)", border: `1px solid ${validating ? "rgba(255,255,255,0.06)" : "rgba(0,245,160,0.2)"}`, borderRadius: 20, padding: "18px 20px" }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: validating ? "rgba(255,255,255,0.5)" : "#00f5a0", fontWeight: 700, marginBottom: 4 }}>
          {validating ? "Reviewing Eligibility..." : "Zero-Touch Claim Initiated"}
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 500, lineHeight: 1.5 }}>
          {validating ? "Running ML anomaly detection patterns..." : "Automatic payout approved. Fund transfer in progress."}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREEN 5: Payout Success
// ─────────────────────────────────────────────
function Screen5() {
  const [confetti, setConfetti] = useState([]);
  useEffect(() => {
    const items = Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 1.5,
      color: ["#00f5a0","#00d8f4","#ffc107","#ff6b35"][Math.floor(Math.random()*4)],
      size: 4 + Math.random() * 8,
    }));
    setConfetti(items);
  }, []);
  return (
    <div style={{ background: "#050a08", minHeight: "100%", padding: "0 0 32px 0", position: "relative", overflow: "hidden" }}>
      {confetti.map(c => (
        <div key={c.id} style={{ position: "absolute", left: `${c.x}%`, top: -20, width: c.size, height: c.size, borderRadius: 2, background: c.color, animationName: "fall", animationDuration: "3s", animationDelay: `${c.delay}s`, animationTimingFunction: "linear", animationFillMode: "both", pointerEvents: "none" }} />
      ))}
      <style>{`@keyframes fall { 0%{transform:translateY(0) rotate(0)} 100%{transform:translateY(900px) rotate(720deg);opacity:0} }`}</style>

      {/* Success Hero */}
      <div style={{ padding: "70px 24px 40px", textAlign: "center" }}>
        <div style={{ width: 100, height: 100, borderRadius: 32, background: "linear-gradient(135deg,#00f5a0,#00d8f4)", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, color: "#060a08", boxShadow: "0 20px 50px rgba(0,245,160,0.3)" }}>✓</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 32, color: "#fff", letterSpacing: "-1.5px", marginBottom: 10 }}>₹480 Sent!</div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.4)", marginBottom: 12, fontWeight: 500 }}>Instantly to <span style={{ color: "#00f5a0" }}>ravi.kumar@upi</span></div>
        <div style={{ background: "rgba(0,245,160,0.08)", border: "1px solid rgba(0,245,160,0.2)", borderRadius: 12, padding: "6px 16px", display: "inline-block", fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "#00f5a0", fontWeight: 800, letterSpacing: 1 }}>ZERO-TOUCH PAYOUT</div>
      </div>

      {/* Calculation */}
      <div style={{ margin: "0 20px 20px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "24px" }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 20, fontWeight: 700 }}>Payout Analysis</div>
        {[
          ["Hours Lost", "4h (Wed 14:00–18:00)"],
          ["Hourly Rate", "₹150/hr base"],
          ["Verified Loss", "₹600"],
          ["Payout Rate", "80% Coverage"],
          ["Net Transfer", "₹480"],
        ].map(([k,v], i, arr) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>{k}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 700, color: i === arr.length - 1 ? "#00f5a0" : "#fff" }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div style={{ margin: "0 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: "16px", textAlign: "center" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff" }}>₹2,715</div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.3)", marginTop: 4, fontWeight: 600 }}>INCOME PROTECTED</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 20, padding: "16px", textAlign: "center" }}>
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 20, color: "#00f5a0" }}>18.3s</div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.3)", marginTop: 4, fontWeight: 600 }}>TOTAL RESOLUTION</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREEN 6: Admin Dashboard (Desktop)
// ─────────────────────────────────────────────
function Screen6() {
  return (
    <div style={{ background: "#080d18", minHeight: "100%", padding: "24px", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#00e5a0,#00b8d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🛡️</div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff" }}>GroceryGuard Admin</span>
          <div style={{ background: "rgba(0,229,160,0.12)", border: "1px solid rgba(0,229,160,0.2)", borderRadius: 20, padding: "2px 10px", fontSize: 11, color: "#00e5a0" }}>LIVE</div>
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Insurer Dashboard · Phase 3 Analytics</div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
        {[
          { icon: "⚡", label: "Premium Calculations", value: "10k/min", sub: "Real-time scale", color: "#00b8d4" },
          { icon: "🛡️", label: "Fraud Reduction", value: "95%", sub: "vs manual claims", color: "#00e5a0" },
          { icon: "📉", label: "Loss Ratio Improvement", value: "30%", sub: "Lower for insurers", color: "#ffc107" },
        ].map(({ icon, label, value, sub, color }) => (
          <div key={label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.3 }}>{label}</div>
            </div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color, letterSpacing: "-0.5px" }}>{value}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Map + Fraud Feed row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 14, marginBottom: 20 }}>
        {/* Heatmap */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>🗺️ Disruption Risk Heatmap</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>Dark store zones · This week forecast</div>
            </div>
            <div style={{ background: "rgba(255,87,87,0.15)", border: "1px solid rgba(255,87,87,0.2)", borderRadius: 8, padding: "3px 8px", fontSize: 10, color: "#ff5757" }}>2 HIGH RISK</div>
          </div>
          {/* Simulated map grid */}
          <div style={{ background: "rgba(0,20,50,0.8)", borderRadius: 12, padding: "16px", marginBottom: 14, position: "relative", minHeight: 160 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 4, marginBottom: 8 }}>
              {[10,15,20,65,35,22,8,12,18,30,80,90,60,25,14,10,22,18,40,55,35,20,12,8,15,12,20,30,25,18,10,8].map((r, i) => (
                <div key={i} style={{ height: 18, borderRadius: 4, background: r > 70 ? `rgba(255,87,87,${r/100})` : r > 40 ? `rgba(255,140,66,${r/100})` : `rgba(0,229,160,${r/100})` }} />
              ))}
            </div>
            {/* Highlighted zone */}
            <div style={{ position: "absolute", top: 28, left: "calc(40% - 2px)", background: "rgba(255,87,87,0.2)", border: "2px solid #ff5757", borderRadius: 8, padding: "4px 8px", fontSize: 9, color: "#ff5757", fontWeight: 700, whiteSpace: "nowrap" }}>
              VIZ-003 ▲35%
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
              {[["Low","#00e5a0"],["Medium","#ffc107"],["High","#ff5757"]].map(([l,c]) => (
                <div key={l} style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "rgba(255,87,87,0.07)", border: "1px solid rgba(255,87,87,0.15)", borderRadius: 10, padding: "10px 12px" }}>
            <div style={{ fontSize: 12, color: "#ff5757", fontWeight: 600, marginBottom: 2 }}>VIZ-003 · Madhurawada</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>35% weekly disruption risk due to coastal weather patterns · Pre-monsoon season elevated</div>
          </div>
        </div>

        {/* Fraud Feed */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "18px", display: "flex", flexDirection: "column" }}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 2 }}>🔴 Fraud Detection Feed</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>Isolation Forest · Live rejections</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
            {[
              { id: "REJ-7741", reason: "GPS velocity >60 km/h during rain event", penalty: "+16%", time: "14:38", color: "#ff5757" },
              { id: "REJ-7739", reason: "Location mismatch: >2km from store", penalty: "+12%", time: "12:11", color: "#ff8c42" },
              { id: "REJ-7731", reason: "Anomaly score 0.94 (threshold: 0.5)", penalty: "Denied", time: "09:52", color: "#ff5757" },
              { id: "OK-7740", reason: "All checks passed · Paid ₹480", penalty: "Approved", time: "14:55", color: "#00e5a0" },
            ].map(({ id, reason, penalty, time, color }) => (
              <div key={id} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}22`, borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color, fontFamily: "'Syne', sans-serif" }}>{id}</div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{time}</div>
                    <div style={{ background: `${color}22`, border: `1px solid ${color}44`, borderRadius: 6, padding: "1px 6px", fontSize: 10, color }}>{penalty}</div>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", lineHeight: 1.4 }}>{reason}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {[
          { label: "Active Riders", value: "2,847", trend: "+12%", up: true },
          { label: "Claims This Week", value: "143", trend: "+8%", up: true },
          { label: "Avg Payout Time", value: "22.1s", trend: "-18%", up: true },
          { label: "Premium Revenue", value: "₹4.4L", trend: "+23%", up: true },
        ].map(({ label, value, trend, up }) => (
          <div key={label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 4 }}>{label}</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: "#fff" }}>{value}</div>
            </div>
            <div style={{ background: "rgba(0,229,160,0.1)", border: "1px solid rgba(0,229,160,0.2)", borderRadius: 8, padding: "4px 8px", fontSize: 11, color: "#00e5a0" }}>{trend}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [activeScreen, setActiveScreen] = useState(0);
  const isDesktop = activeScreen === 5;
  const screenComponents = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, TeamDetails];
  const ActiveScreen = screenComponents[activeScreen];

  return (
    <div style={{ minHeight: "100vh", background: "#04060f", display: "flex", flexDirection: "column", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #04060f; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0d0f1a; } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }
        button:hover { opacity: 0.85; transform: translateY(-1px); transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
        button:active { transform: translateY(0); }
      `}</style>

      {/* Navigation */}
      <div style={{ background: "rgba(4,6,15,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "14px 24px", display: "flex", gap: 8, overflowX: "auto", flexShrink: 0, position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 16, flexShrink: 0 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#00f5a0,#00d8f4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🛡️</div>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 15, color: "#fff", letterSpacing: "-0.5px" }}>GroceryGuard</span>
        </div>
        <div style={{ display: "flex", gap: 8, flex: 1 }}>
          {screens.map((s, i) => (
            <button key={s} onClick={() => setActiveScreen(i)} style={{ padding: "8px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.05)", background: activeScreen === i ? "rgba(255,255,255,0.08)" : "transparent", color: activeScreen === i ? "#00f5a0" : "rgba(255,255,255,0.4)", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: activeScreen === i ? 700 : 500, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.2s" }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Label */}
      <div style={{ padding: "16px 24px 0", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", letterSpacing: 0.5 }}>Stage {activeScreen + 1}</div>
        <div style={{ width: 4, height: 4, borderRadius: "50%", background: activeScreen === 6 ? "#00f5a0" : "rgba(255,255,255,0.1)" }} />
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13, color: activeScreen === 6 ? "#00f5a0" : "rgba(255,255,255,0.5)", fontWeight: 600 }}>{screens[activeScreen]}</div>
      </div>

      {/* Screen area */}
      <div style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "20px 24px 40px" }}>
        {isDesktop ? (
          <div style={{ width: "100%", maxWidth: 1200, background: "#060a12", borderRadius: 32, border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", boxShadow: "0 40px 120px rgba(0,0,0,0.6)" }}>
            <Screen6 />
          </div>
        ) : (
          <div style={{ width: 375, background: "#060a12", borderRadius: 48, border: "10px solid #1a1b26", overflow: "hidden", boxShadow: "0 60px 140px rgba(0,0,0,0.8), inset 0 2px 0 rgba(255,255,255,0.05)", maxHeight: "85vh", overflowY: "auto", flexShrink: 0, position: "relative" }}>
            <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", width: 60, height: 4, borderRadius: 10, background: "rgba(255,255,255,0.05)", zIndex: 20 }} />
            <ActiveScreen />
          </div>
        )}
      </div>
    </div>
  );
}
