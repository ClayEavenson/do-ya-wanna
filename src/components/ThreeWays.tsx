const CARDS = [
  {
    tag: "ASK YOUR PEOPLE",
    body: "Send a Wanna to a person or group. Add a date, time or place when the plan needs it.",
  },
  {
    tag: "GET CLEAR REPLIES",
    body: "Yes, No, Maybe, Let’s Talk, or a custom reply. See who has answered and who is still deciding.",
  },
  {
    tag: "KNOW WHO’S IN",
    body: "Keep the headcount in view, including the organizer. Set a capacity when spaces are limited, or edit details later with change alerts.",
  },
];

export default function SimpleQuestions() {
  return (
    <section
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #D9DDD5",
        borderBottom: "1px solid #D9DDD5",
      }}
    >
      <div
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding:
            "clamp(56px,10vw,88px) clamp(20px,4.5vw,32px)",
        }}
      >
        <p
          style={{
            margin: "0 0 10px",
            fontSize: "12px",
            fontWeight: 800,
            letterSpacing: "1.8px",
            color: "#596269",
          }}
        >
          SIMPLE QUESTIONS. EVERY DAY.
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
          Simple questions, every day.
        </h2>
        <p
          style={{
            margin: "0 0 clamp(28px,6vw,42px)",
            fontSize: "clamp(15px,4vw,17px)",
            lineHeight: 1.55,
            color: "#596269",
            maxWidth: "56ch",
          }}
        >
          Dinner tonight? A weekend get-together? Ask once and keep the answers
          together. Save the Wannas you use often, then send them again or
          schedule a one-time or recurring send.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(14px,3vw,24px)",
          }}
        >
          {CARDS.map(({ tag, body }) => (
            <div
              key={tag}
              style={{
                background: "#F5F7F2",
                border: "1px solid #D9DDD5",
                borderRadius: "20px",
                padding: "clamp(18px,4vw,24px)",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "max-content",
                  background: "#B8FF3D",
                  color: "#0D1012",
                  fontSize: "10.5px",
                  fontWeight: 800,
                  letterSpacing: "1px",
                  padding: "5px 10px",
                  borderRadius: "999px",
                }}
              >
                {tag}
              </span>
              <p
                style={{
                  margin: "4px 0 0",
                  fontSize: "16px",
                  lineHeight: 1.5,
                  color: "#596269",
                }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
