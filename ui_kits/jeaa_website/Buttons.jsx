// Buttons.jsx — shared CTAs
const { useState } = React;

function PillLink({ children = "Learn more", onDark = false, href = "#", onClick }) {
  const color = onDark ? "#fff" : "#005f99";
  return (
    <a href={href} onClick={e => { e.preventDefault(); onClick && onClick(); }}
      style={{
        display: "inline-flex", alignItems: "center", gap: 4,
        background: "transparent", color, border: `1px solid ${color}`,
        borderRadius: 980, padding: "7px 18px",
        fontFamily: "var(--font-text)", fontSize: 14, fontWeight: 400,
        letterSpacing: "-0.224px", textDecoration: "none", cursor: "pointer"
      }}>
      {children} <span style={{ fontSize: 16, lineHeight: 1 }}>›</span>
    </a>
  );
}

function PillFilled({ children = "Apply", href = "#", onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <a href={href} onClick={e => { e.preventDefault(); onClick && onClick(); }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center",
        background: hover ? "#008fda" : "#0078BF", color: "#fff",
        border: "1px solid transparent", borderRadius: 980,
        padding: "8px 19px",
        fontFamily: "var(--font-text)", fontSize: 14, fontWeight: 400,
        letterSpacing: "-0.224px", textDecoration: "none",
        transition: "background 160ms cubic-bezier(0.4,0,0.2,1)", cursor: "pointer"
      }}>{children}</a>
  );
}

function PrimaryButton({ children, onClick, variant = "blue" }) {
  const [active, setActive] = useState(false);
  const bg = variant === "dark" ? "#1d1d1f" : (active ? "#ededf2" : "#0078BF");
  const fg = (variant === "dark" || !active) ? "#fff" : "#1d1d1f";
  return (
    <button onMouseDown={() => setActive(true)} onMouseUp={() => setActive(false)} onMouseLeave={() => setActive(false)}
      onClick={onClick}
      style={{
        background: bg, color: fg,
        border: "1px solid transparent", borderRadius: 8,
        padding: "8px 15px",
        fontFamily: "var(--font-text)", fontSize: 17, fontWeight: 400,
        letterSpacing: "-0.374px", cursor: "pointer"
      }}>{children}</button>
  );
}

function MediaButton({ children, label, onClick }) {
  const [press, setPress] = useState(false);
  return (
    <button aria-label={label} onClick={onClick}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)} onMouseLeave={() => setPress(false)}
      style={{
        width: 44, height: 44, border: 0, borderRadius: "50%",
        background: "rgba(210,210,215,0.64)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        transform: press ? "scale(0.9)" : "scale(1)",
        transition: "transform 160ms cubic-bezier(0.4,0,0.2,1)", cursor: "pointer"
      }}>{children}</button>
  );
}

Object.assign(window, { PillLink, PillFilled, PrimaryButton, MediaButton });
