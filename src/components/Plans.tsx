const PLANS = [
  {
    id: "wanna-free",
    name: "Wanna Free",
    background: "#F5F7F2",
    border: "1px solid #D9DDD5",
    accentBar: false,
    features: [
      "Send Simple Wannas to people and groups",
      "Save and schedule Simple Wannas for one-time or recurring sends",
      "Receive and reply to any invitation, including Advanced",
    ],
  },
  {
    id: "wanna-advanced",
    name: "Wanna Advanced",
    background: "#FFFFFF",
    border: "2px solid #0D1012",
    accentBar: true,
    features: [
      "Everything in Wanna Free",
      "Set reply deadlines",
      "Create claim lists for items and jobs",
      "Invite guests by link",
      "Add a photo or short video (up to 10 seconds) to invitations",
    ],
  },
];

export default function Plans() {
  return (
    <section
      id="plans"
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #D9DDD5",
        borderBottom: "1px solid #D9DDD5",
        scrollMarginTop: "84px",
      }}
    >
      <div
        style={{
          maxWidth: "1160px",
          margin: "0 auto",
          padding: "clamp(56px,10vw,88px) clamp(20px,4.5vw,32px)",
        }}
      >
        <h2
          style={{
            margin: "0 0 12px",
            fontSize: "clamp(26px,6.4vw,34px)",
            lineHeight: 1.15,
            fontWeight: 900,
            letterSpacing: "-0.5px",
            color: "#0D1012",
          }}
        >
          Wanna plans
        </h2>
        <p
          style={{
            margin: "0 0 clamp(24px,5vw,36px)",
            fontSize: "clamp(15px,4vw,17px)",
            lineHeight: 1.55,
            color: "#596269",
            maxWidth: "58ch",
          }}
        >
          Wanna Advanced is complimentary during the private beta. Both plans
          are ad-free, and anyone can reply on Wanna Free.
        </p>

        <div className="plans-grid">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              data-plan={plan.id}
              style={{
                background: plan.background,
                border: plan.border,
                borderRadius: "20px",
                padding: "clamp(22px,4.5vw,30px)",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {plan.accentBar && (
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "6px",
                    background: "#B8FF3D",
                  }}
                />
              )}

              <h3
                style={{
                  margin: 0,
                  fontSize: "clamp(22px,5vw,26px)",
                  lineHeight: 1.2,
                  fontWeight: 900,
                  letterSpacing: "-0.4px",
                  color: "#0D1012",
                }}
              >
                {plan.name}
              </h3>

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
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    style={{
                      fontSize: "15.5px",
                      lineHeight: 1.48,
                      fontWeight: 500,
                      color: "#0D1012",
                      paddingLeft: "4px",
                    }}
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
