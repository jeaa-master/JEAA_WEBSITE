// ComparisonStrip.jsx — horizontal product variant strip
function ComparisonStrip({ items, onSelect }) {
  return (
    <div style={{
      display: "flex", gap: 20, overflowX: "auto",
      padding: "10px 4px 20px", scrollSnapType: "x mandatory"
    }}>
      {items.map((it, i) => (
        <div key={i} onClick={() => onSelect && onSelect(it)}
          style={{
            flex: "0 0 220px", background: "#fff", borderRadius: 12,
            padding: 20, scrollSnapAlign: "start", cursor: "pointer",
            boxShadow: "rgba(0,0,0,0.22) 3px 5px 30px 0px"
          }}>
          <div style={{
            width: "100%", height: 120,
            background: "#f5f5f7", borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <div style={{
              width: "50%", height: "60%",
              background: "linear-gradient(180deg,#d9dadd 0%,#b7b8bc 100%)",
              borderRadius: 6
            }}/>
          </div>
          <div style={{
            fontFamily: "var(--font-display)", fontSize: 21, fontWeight: 700,
            lineHeight: 1.19, letterSpacing: "0.231px", marginTop: 14,
            color: "#1d1d1f"
          }}>{it.name}</div>
          <div style={{
            fontFamily: "var(--font-text)", fontSize: 14, color: "rgba(0,0,0,0.8)",
            marginTop: 4, letterSpacing: "-0.224px"
          }}>{it.spec}</div>
          <div style={{
            fontFamily: "var(--font-text)", fontSize: 12, color: "rgba(0,0,0,0.48)",
            marginTop: 14, letterSpacing: "-0.12px"
          }}>From {it.price}</div>
        </div>
      ))}
    </div>
  );
}
Object.assign(window, { ComparisonStrip });
