// Hero.jsx — cinematic full-bleed headline block
function Hero({
  eyebrow, title, subtitle,
  primaryLabel = "Apply", secondaryLabel = "Learn more",
  onPrimary, onSecondary, variant = "dark", productSlot
}) {
  const dark = variant === "dark";
  return (
    <section style={{
      width: "100%",
      background: dark ? "#000" : "#f5f5f7",
      color: dark ? "#fff" : "#1d1d1f",
      padding: "90px 24px 60px",
      display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center"
    }}>
      {eyebrow && <div style={{
        fontFamily: "var(--font-text)", fontSize: 17, fontWeight: 600, letterSpacing: "-0.374px",
        color: dark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.8)", marginBottom: 10
      }}>{eyebrow}</div>}
      <h1 style={{
        fontFamily: "var(--font-display)",
        fontSize: 56, fontWeight: 600, lineHeight: 1.07, letterSpacing: "-0.28px",
        margin: 0, maxWidth: 820
      }}>{title}</h1>
      {subtitle && <p style={{
        fontFamily: "var(--font-display)",
        fontSize: 21, fontWeight: 400, lineHeight: 1.19, letterSpacing: "0.231px",
        marginTop: 16, maxWidth: 720,
        color: dark ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.88)"
      }}>{subtitle}</p>}
      <div style={{ display: "flex", gap: 18, marginTop: 24 }}>
        <PillLink onDark={dark} onClick={onSecondary}>{secondaryLabel}</PillLink>
        <PillFilled onClick={onPrimary}>{primaryLabel}</PillFilled>
      </div>
      {productSlot && <div style={{ marginTop: 50 }}>{productSlot}</div>}
    </section>
  );
}
Object.assign(window, { Hero });
