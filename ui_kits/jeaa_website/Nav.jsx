// Nav.jsx — sticky translucent glass nav
function Nav({ current = "home", onNavigate }) {
  const items = [
    ["products", "Products"], ["studio", "Studio"], ["pro", "Pro"],
    ["support", "Support"], ["apply", "Apply"]
  ];
  return (
    <nav style={{
      position: "sticky", top: 0, left: 0, right: 0, zIndex: 10,
      height: 48,
      background: "rgba(0,0,0,0.8)",
      backdropFilter: "saturate(180%) blur(20px)",
      WebkitBackdropFilter: "saturate(180%) blur(20px)",
      display: "flex", alignItems: "center",
      padding: "0 22px", color: "#fff",
      fontFamily: "var(--font-text)", fontSize: 12, letterSpacing: "-0.12px",
      gap: 28
    }}>
      <a href="#" onClick={e => { e.preventDefault(); onNavigate && onNavigate("home"); }}
        style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
        <img src="../../assets/logo-horizontal-white.svg" alt="JEAA" style={{ height: 20, display: "block" }}/>
      </a>
      <div style={{ display: "flex", gap: 24, marginLeft: 18 }}>
        {items.map(([id, label]) => (
          <a key={id} href="#" onClick={e => { e.preventDefault(); onNavigate && onNavigate(id); }}
            style={{
              color: current === id ? "#fff" : "rgba(255,255,255,0.88)",
              textDecoration: "none", cursor: "pointer", fontWeight: 400
            }}>{label}</a>
        ))}
      </div>
      <div style={{ marginLeft: "auto", display: "flex", gap: 20 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.75" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.75" strokeLinecap="round"><path d="M6 2 L6 22 L12 17 L18 22 L18 2 Z"/></svg>
      </div>
    </nav>
  );
}
Object.assign(window, { Nav });
