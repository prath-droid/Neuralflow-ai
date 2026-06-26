"use client";

const testimonials = [
  {
    id: 1,
    quote:
      "NeuralFlow cut our pipeline build time by 70%. What used to take our team two weeks now ships in a day.",
    author: "Priya Mehta",
    role: "Head of Data Engineering",
    company: "Finova Technologies",
    avatar: "PM",
  },
  {
    id: 2,
    quote:
      "The state isolation on the pricing module alone sold me. This is engineered by people who actually care about performance.",
    author: "James O'Brien",
    role: "CTO",
    company: "Stackline Labs",
    avatar: "JO",
  },
  {
    id: 3,
    quote:
      "We process 50 TB daily through NeuralFlow. The reliability and observability tooling is genuinely enterprise-grade.",
    author: "Ananya Krishnan",
    role: "VP of Infrastructure",
    company: "GrowthOS",
    avatar: "AK",
  },
];

const logos = [
  { name: "Finova Technologies", abbr: "FINOVA" },
  { name: "Stackline Labs", abbr: "STACKLINE" },
  { name: "GrowthOS", abbr: "GROWTHOS" },
  { name: "NexaCloud", abbr: "NEXACLOUD" },
  { name: "DataBridge", abbr: "DATABRIDGE" },
];

export default function SocialProof() {
  return (
    <section
      id="social-proof"
      aria-labelledby="social-proof-heading"
      style={{
        padding: "100px 24px",
        background: "rgba(17, 76, 90, 0.15)",
        borderTop: "1px solid rgba(217, 232, 226, 0.06)",
        borderBottom: "1px solid rgba(217, 232, 226, 0.06)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Logo strip */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
              color: "#D9E8E2",
              opacity: 0.5,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}
          >
            Trusted by data teams at
          </p>
          <div
            role="list"
            aria-label="Companies using NeuralFlow AI"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            {logos.map((logo) => (
              <div
                key={logo.name}
                role="listitem"
                aria-label={logo.name}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  color: "#D9E8E2",
                  opacity: 0.35,
                  transition: "opacity 150ms ease-out",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.opacity = "0.7";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.opacity = "0.35";
                }}
              >
                {logo.abbr}
              </div>
            ))}
          </div>
        </div>

        {/* Section header */}
        <header style={{ textAlign: "center", marginBottom: "48px" }}>
          <p className="eyebrow" style={{ marginBottom: "16px" }}>
            Customer Stories
          </p>
          <div className="section-divider" style={{ margin: "0 auto 24px" }} />
          <h2
            id="social-proof-heading"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              color: "#F1F6F4",
              letterSpacing: "-0.03em",
            }}
          >
            Teams that move faster with{" "}
            <span className="gradient-text">NeuralFlow</span>
          </h2>
        </header>

        {/* Testimonials grid */}
        <div
          role="list"
          aria-label="Customer testimonials"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {testimonials.map((t) => (
            <figure
              key={t.id}
              role="listitem"
              style={{
                background: "rgba(23, 43, 54, 0.8)",
                border: "1px solid rgba(217, 232, 226, 0.08)",
                borderRadius: "16px",
                padding: "28px",
                margin: 0,
                transition: "border-color 150ms ease-out, transform 150ms ease-out",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(255, 153, 50, 0.25)";
                el.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(217, 232, 226, 0.08)";
                el.style.transform = "translateY(0)";
              }}
            >
              {/* Quote mark */}
              <div
                aria-hidden="true"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "3rem",
                  color: "#FF9932",
                  lineHeight: 1,
                  marginBottom: "12px",
                  opacity: 0.6,
                }}
              >
                "
              </div>

              <blockquote
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: "0.95rem",
                  color: "#D9E8E2",
                  lineHeight: 1.7,
                  margin: "0 0 24px",
                  fontStyle: "normal",
                }}
              >
                {t.quote}
              </blockquote>

              <figcaption
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                {/* Avatar */}
                <div
                  aria-hidden="true"
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, #FF9932 0%, #FFC801 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    color: "#172B36",
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>

                <div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: "#F1F6F4",
                      marginBottom: "2px",
                    }}
                  >
                    {t.author}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.75rem",
                      color: "#D9E8E2",
                      opacity: 0.6,
                    }}
                  >
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
