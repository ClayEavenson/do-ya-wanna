import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ background: "#F5F7F2", borderTop: "1px solid #D9DDD5" }}>
      <div
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "24px clamp(20px,4.5vw,32px)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {/* Approved app icon from ask-refined/icon.png */}
        <Image
          src="/brand/icon.png"
          alt=""
          aria-hidden="true"
          width={28}
          height={28}
          style={{ borderRadius: "6px", flexShrink: 0 }}
        />
        <span style={{ fontSize: "14px", fontWeight: 800, color: "#0D1012" }}>
          Do Ya Wanna?
        </span>
        <a
          href="#plans"
          style={{
            fontSize: "13.5px",
            fontWeight: 600,
            color: "#596269",
            textDecoration: "none",
          }}
        >
          Plans
        </a>
        <span
          style={{
            marginLeft: "auto",
            fontSize: "13px",
            color: "#596269",
            whiteSpace: "nowrap",
          }}
        >
          © 2026 Do Ya Wanna? · Founded by Clay Eavenson
        </span>
      </div>
    </footer>
  );
}
