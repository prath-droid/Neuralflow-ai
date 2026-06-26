"use client";

export default function CTASection() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      style={{
        padding: "80px 24px 100px",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, rgba(17, 76, 90, 0.4) 0%, rgba(23, 43, 54, 0) 60%)",
        borderTop: "1px solid rgba(217, 232, 226, 0.06)",
      }}
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(255, 153, 50, 0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Eyebrow */}
        <p className="eyebrow" style={{ marginBottom: "20px" }}>
          Get Started Today
        </p>

        <h2
          id="cta-heading"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
            color: "#F1F6F4",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: "20px",
          }}
        >
          Ready to move at the{" "}
          <span className="gradient-text">speed of intelligence?</span>
        </h2>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            color: "#D9E8E2",
            opacity: 0.7,
            lineHeight: 1.7,
            maxWidth: "480px",
            margin: "0 auto 40px",
          }}
        >
          Join 500+ enterprise teams that trust NeuralFlow to power their most
          critical data operations. No credit card required.
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#pricing"
            className="btn-primary"
            style={{
              padding: "16px 36px",
              borderRadius: "12px",
              fontSize: "1rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Start Free Trial
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#"
            className="btn-secondary"
            style={{
              padding: "16px 36px",
              borderRadius: "12px",
              fontSize: "1rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Book a Demo
          </a>
        </div>

        {/* Micro reassurances */}
        <div
          role="list"
          aria-label="Why choose NeuralFlow"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
            marginTop: "36px",
            flexWrap: "wrap",
          }}
        >
          {[
            "No credit card required",
            "14-day free trial",
            "Cancel anytime",
          ].map((item) => (
            <div
              key={item}
              role="listitem"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem",
                color: "#D9E8E2",
                opacity: 0.6,
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="7" cy="7" r="6" fill="rgba(255, 200, 1, 0.15)" />
                <path
                  d="M4.5 7L6.5 9L9.5 5"
                  stroke="#FFC801"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
