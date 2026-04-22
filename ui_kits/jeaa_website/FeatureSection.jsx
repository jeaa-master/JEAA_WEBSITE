// FeatureSection.jsx + ContentTile.jsx
function FeatureSection({ variant = "light", children, padding = "80px 24px" }) {
  const dark = variant === "dark";
  return (
    <section style={{
      width: "100%",
      background: dark ? "#000" : "#f5f5f7",
      color: dark ? "#fff" : "#1d1d1f",
      padding
    }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

function ContentTile({ title, description, onDark = false, onLearnMore, onApply, visual }) {
  return (
    <div style={{
      background: onDark ? "#1d1d1f" : "#fff",
      borderRadius: 12,
      padding: 28,
      display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
      gap: 14, minHeight: 340
    }}>
      <div style={{
        width: "100%", height: 180,
        background: onDark ? "#0b0b0c" : "#f5f5f7",
        borderRadius: 8,
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        {visual || (
          <div style={{
            width: "46%", height: "58%",
            background: onDark ? "linear-gradient(180deg,#3a3a3d 0%,#1d1d1f 100%)" : "linear-gradient(180deg,#d9dadd 0%,#b7b8bc 100%)",
            borderRadius: 6,
            boxShadow: "rgba(0,0,0,0.22) 3px 5px 30px 0px"
          }}/>
        )}
      </div>
      <h3 style={{
        fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 400,
        lineHeight: 1.14, letterSpacing: "0.196px", margin: "10px 0 0",
        color: onDark ? "#fff" : "#1d1d1f"
      }}>{title}</h3>
      {description && <p style={{
        fontFamily: "var(--font-text)", fontSize: 14, fontWeight: 400,
        lineHeight: 1.29, letterSpacing: "-0.224px", margin: 0, maxWidth: 320,
        color: onDark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.8)"
      }}>{description}</p>}
      <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
        <PillLink onDark={onDark} onClick={onLearnMore}>Learn more</PillLink>
        <PillFilled onClick={onApply}>Apply</PillFilled>
      </div>
    </div>
  );
}

Object.assign(window, { FeatureSection, ContentTile });
