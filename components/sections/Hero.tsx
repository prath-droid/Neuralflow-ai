"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.opacity = "1";
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero — NeuralFlow AI platform introduction"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(17, 76, 90, 0.5) 0%, transparent 70%), #172B36",
      }}
    >
      {/* Background grid decoration */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(217, 232, 226, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(217, 232, 226, 0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, black 0%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, black 0%, transparent 80%)",
        }}
      />

      {/* Floating accent orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "15%",
          right: "10%",
          width: "320px",
          height: "320px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255, 153, 50, 0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "20%",
          left: "8%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255, 200, 1, 0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "860px",
          width: "100%",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Eyebrow */}
        <p
          className="eyebrow animate-entry"
          style={{ marginBottom: "20px", animationDelay: "0ms" }}
        >
          ⚡ Next-Gen AI Data Automation
        </p>

        {/* H1 headline */}
        <h1
          className="animate-entry"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(2.25rem, 6vw, 4rem)",
            lineHeight: 1.1,
            color: "#F1F6F4",
            letterSpacing: "-0.03em",
            marginBottom: "24px",
            animationDelay: "80ms",
          }}
        >
          Automate Your Data.{" "}
          <span className="gradient-text">
            Accelerate Your Intelligence.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="animate-entry"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "#D9E8E2",
            lineHeight: 1.7,
            maxWidth: "620px",
            margin: "0 auto 40px",
            animationDelay: "160ms",
          }}
        >
          NeuralFlow connects every data source, orchestrates intelligent pipelines,
          and surfaces predictive insights — all in real-time. Built for teams that
          move fast and think ahead.
        </p>

        {/* CTA buttons */}
        <div
          className="animate-entry"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            flexWrap: "wrap",
            animationDelay: "240px",
          }}
        >
          <a
            href="#pricing"
            className="btn-primary"
            style={{
              padding: "14px 32px",
              borderRadius: "10px",
              fontSize: "1rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Start Free Trial
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#features"
            className="btn-secondary"
            style={{
              padding: "14px 32px",
              borderRadius: "10px",
              fontSize: "1rem",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Explore Features
          </a>
        </div>

        {/* Trust indicators */}
        <div
          className="animate-entry"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "32px",
            marginTop: "56px",
            flexWrap: "wrap",
            animationDelay: "320ms",
          }}
        >
          {[
            { value: "10M+", label: "Events/sec processed" },
            { value: "99.99%", label: "Uptime guarantee" },
            { value: "500+", label: "Enterprise clients" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: "1.5rem",
                  color: "#FFC801",
                  lineHeight: 1,
                  marginBottom: "4px",
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.8rem",
                  color: "#D9E8E2",
                  opacity: 0.7,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="animate-entry"
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          animationDelay: "400ms",
        }}
      >
        <span style={{ fontSize: "0.7rem", color: "#D9E8E2", opacity: 0.5, fontFamily: "'Inter', sans-serif" }}>
          Scroll
        </span>
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
          <rect x="1" y="1" width="14" height="18" rx="7" stroke="#D9E8E2" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="8" cy="6" r="2" fill="#FF9932">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 0,6; 0,0"
              dur="1.8s"
              repeatCount="indefinite"
              calcMode="ease-in-out"
            />
          </circle>
        </svg>
      </div>
    </section>
  );
}
