import Image from "next/image";
import PhoneDemo from "./PhoneDemo";
import StoreLinks from "./StoreLinks";

export default function Hero() {
  return (
    <section
      style={{
        maxWidth: "1160px",
        margin: "0 auto",
        padding: "clamp(44px,8vw,64px) clamp(20px,4.5vw,32px) clamp(56px,9vw,88px)",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
        gap: "clamp(36px,6vw,56px)",
        alignItems: "center",
      }}
    >
      <div>
        <Image
          src="/brand/lockup-light.png"
          alt="Wanna?"
          width={2000}
          height={430}
          priority
          sizes="(max-width: 360px) 90vw, 320px"
          style={{ width: "100%", maxWidth: "320px", height: "auto", display: "block" }}
        />
        <h1
          style={{
            margin: "clamp(22px,5vw,30px) 0 14px",
            fontSize: "clamp(29px,7.2vw,38px)",
            lineHeight: 1.12,
            fontWeight: 800,
            letterSpacing: "-0.5px",
            textWrap: "pretty",
          }}
        >
          Simple questions. Simple replies. A clear headcount.
        </h1>
        <p
          style={{
            margin: "0 0 26px",
            fontSize: "clamp(16px,4.2vw,18px)",
            lineHeight: 1.55,
            color: "#596269",
            maxWidth: "46ch",
          }}
        >
          Ask your people, see who&apos;s in, and get on with the plan. Wanna
          brings invitations, quick RSVPs, and headcounts together.
        </p>
        <div id="download">
          <StoreLinks />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", minWidth: 0 }}>
        <PhoneDemo />
      </div>
    </section>
  );
}
