import Image from "next/image";

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "#F5F7F2",
        borderBottom: "1px solid #D9DDD5",
      }}
    >
      <div
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "12px clamp(12px,4vw,32px)",
          display: "flex",
          alignItems: "center",
          gap: "clamp(8px,2.5vw,18px)",
        }}
      >
        <a
          href="#"
          aria-label="Wanna? home"
          style={{
            display: "inline-flex",
            alignItems: "center",
            flexShrink: 0,
            textDecoration: "none",
          }}
        >
          <Image
            src="/brand/lockup-light.png"
            alt="Wanna?"
            width={2000}
            height={430}
            priority
            style={{
              height: "clamp(20px,5.5vw,30px)",
              width: "auto",
              display: "block",
            }}
          />
        </a>
        <nav
          aria-label="Primary"
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: "clamp(8px,2.5vw,18px)",
          }}
        >
          <a
            href="#plans"
            id="header-plans"
            style={{
              fontSize: "clamp(12.5px,3.4vw,14px)",
              fontWeight: 700,
              textDecoration: "none",
              color: "#0D1012",
              padding: "10px 4px",
              whiteSpace: "nowrap",
              minHeight: "44px",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Plans
          </a>
          <a
            href="#invite"
            id="header-cta"
            className="btn-dark"
            style={{
              fontSize: "clamp(12px,3.4vw,14px)",
              fontWeight: 800,
              textDecoration: "none",
              background: "#0D1012",
              color: "#F5F7F2",
              padding: "10px clamp(11px,3.5vw,16px)",
              borderRadius: "12px",
              whiteSpace: "nowrap",
              minHeight: "44px",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Get Early Access
          </a>
        </nav>
      </div>
    </header>
  );
}
