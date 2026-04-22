// Footer.jsx + Modal.jsx
function Footer() {
  const cols = [
    ["Shop", ["Find a store", "JEAA Pro", "Studio", "Accessories"]],
    ["Services", ["Support", "Apply", "Trade in", "Financing"]],
    ["Account", ["Manage", "Sign in", "Find order"]],
    ["About JEAA", ["Newsroom", "Leadership", "Careers"]]
  ];
  return (
    <footer style={{
      background: "#f5f5f7", color: "rgba(0,0,0,0.8)",
      padding: "40px 24px 24px"
    }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40 }}>
          {cols.map(([head, items]) => (
            <div key={head}>
              <div style={{ fontFamily: "var(--font-text)", fontSize: 12, fontWeight: 600, letterSpacing: "-0.12px", color: "#1d1d1f" }}>{head}</div>
              <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 7 }}>
                {items.map(i => (
                  <li key={i} style={{ fontSize: 12, fontFamily: "var(--font-text)", letterSpacing: "-0.12px", color: "rgba(0,0,0,0.8)", cursor: "pointer" }}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)", marginTop: 30, paddingTop: 14, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontSize: 12, color: "rgba(0,0,0,0.48)", letterSpacing: "-0.12px" }}>Copyright © 2026 JEAA Inc. All rights reserved.</span>
          <span style={{ fontSize: 12, color: "rgba(0,0,0,0.48)", letterSpacing: "-0.12px" }}>Privacy policy · Terms of use · Legal</span>
        </div>
      </div>
    </footer>
  );
}

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 50,
      background: "rgba(0,0,0,0.48)",
      backdropFilter: "saturate(180%) blur(20px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#f5f5f7", borderRadius: 12, padding: "40px 32px",
        maxWidth: 520, width: "100%", position: "relative",
        boxShadow: "rgba(0,0,0,0.22) 3px 5px 30px 0px"
      }}>
        <button onClick={onClose} aria-label="Close"
          style={{
            position: "absolute", top: 14, right: 14,
            width: 32, height: 32, borderRadius: "50%", border: 0,
            background: "rgba(0,0,0,0.06)", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="1.75" strokeLinecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, lineHeight: 1.14, letterSpacing: "-0.01em", margin: 0, color: "#1d1d1f" }}>{title}</h2>
        <div style={{ marginTop: 18 }}>{children}</div>
      </div>
    </div>
  );
}

Object.assign(window, { Footer, Modal });
