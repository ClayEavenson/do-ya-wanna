const CORE_BULLETS = [
  "Private or shared results, with no group chat clutter",
  "Notification center for invitations, replies and plan edits",
  "Saved Wannas and one-time or recurring send schedules",
  "Built for iPhone and Android — ad-free in the private beta",
];

const RECENT_ADDITIONS = [
  {
    label: "Photo invitations",
    detail:
      "Attach a photo to an Advanced Wanna for recipients to view for free; combined photo/video selection is pending device verification.",
  },
  {
    label: "Short video invitations (up to 10 seconds)",
    detail:
      "Record a short invitation clip for an Advanced Wanna; currently pending paired-phone beta verification.",
  },
  {
    label: "Optional sender reply reactions",
    detail:
      "Acknowledge an invitee’s answer without starting a chat thread; currently in beta testing.",
  },
  {
    label: "Home-screen widgets & unread badges",
    detail:
      "Quick-send, waiting-on-you and active-plan widgets plus unread badges; in internal iPhone TestFlight and Android testing builds.",
  },
  {
    label: "Reply-deadline countdowns & reminders",
    detail:
      "Live deadline countdowns and final-window reminders for unanswered invitees; in development, pending release verification.",
  },
];

export default function Trust() {
  return (
    <section
      style={{
        background: "#F5F7F2",
      }}
    >
      <div
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "clamp(56px,10vw,88px) clamp(20px,4.5vw,32px)",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "clamp(32px,6vw,52px)",
          alignItems: "start",
        }}
      >
        {/* ── Left: core beta product ── */}
        <div>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "1.8px",
              color: "#596269",
            }}
          >
            BUILT WITH INTENTION
          </p>
          <h2
            style={{
              margin: "0 0 14px",
              fontSize: "clamp(26px,6.4vw,34px)",
              lineHeight: 1.15,
              fontWeight: 900,
              letterSpacing: "-0.5px",
              color: "#0D1012",
            }}
          >
            Simple to ask. Easy to keep track.
          </h2>
          <p
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(15px,4vw,17px)",
              lineHeight: 1.55,
              color: "#596269",
              maxWidth: "46ch",
            }}
          >
            Keep active invitations, sent Wannas and archived plans organized.
            Check invitation and reply updates in the notification center,
            and choose private results when answers are just for you.
          </p>

          <ul
            style={{
              listStyleType: "disc",
              listStylePosition: "outside",
              margin: 0,
              paddingLeft: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              color: "#0D1012",
            }}
          >
            {CORE_BULLETS.map((text) => (
              <li
                key={text}
                style={{
                  fontSize: "15.5px",
                  lineHeight: 1.48,
                  fontWeight: 500,
                  color: "#0D1012",
                  paddingLeft: "4px",
                }}
              >
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: concise recent additions card ── */}
        <div
          style={{
            background: "#FFFFFF",
            border: "1px solid #D9DDD5",
            borderRadius: "20px",
            padding: "clamp(22px,4.5vw,28px)",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "clamp(19px,4.5vw,22px)",
              lineHeight: 1.2,
              fontWeight: 800,
              letterSpacing: "-0.3px",
              color: "#0D1012",
            }}
          >
            In testing &amp; in development
          </h3>

          <ul
            style={{
              listStyleType: "disc",
              listStylePosition: "outside",
              margin: 0,
              paddingLeft: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              color: "#0D1012",
            }}
          >
            {RECENT_ADDITIONS.map(({ label, detail }) => (
              <li
                key={label}
                style={{
                  fontSize: "14.5px",
                  lineHeight: 1.48,
                  color: "#596269",
                  paddingLeft: "4px",
                }}
              >
                <strong style={{ color: "#0D1012", fontWeight: 700 }}>
                  {label}:
                </strong>{" "}
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
