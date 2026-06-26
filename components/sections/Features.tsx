"use client";

import { useActiveFeature } from "@/hooks/useActiveFeature";
import BentoGrid from "@/components/ui/BentoGrid";
import Accordion from "@/components/ui/Accordion";

const features = [
  {
    id: 0,
    title: "Real-Time Data Pipeline",
    description:
      "Process over 10 million events per second with sub-millisecond latency. Our distributed engine ingests, transforms, and routes data from any source to any destination — live.",
    accent: "rgba(255, 153, 50, 0.1)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 11H19M19 11L14 6M19 11L14 16" stroke="#FF9932" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="3" cy="11" r="2" fill="#FFC801" />
      </svg>
    ),
  },
  {
    id: 1,
    title: "Intelligent Automation Engine",
    description:
      "Build complex automation workflows visually or via code. Our AI suggests trigger rules, detects anomalies, and self-heals broken pipelines before you notice.",
    accent: "rgba(255, 200, 1, 0.08)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="14" height="14" rx="4" stroke="#FF9932" strokeWidth="1.8" />
        <path d="M8 11L10.5 13.5L14 9" stroke="#FFC801" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Multi-Source Integrations",
    description:
      "Connect to 200+ data sources natively — from Postgres to Salesforce, S3 to Kafka. One-click connectors with schema auto-detection and field mapping.",
    accent: "rgba(17, 76, 90, 0.4)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="5" cy="11" r="2.5" stroke="#FF9932" strokeWidth="1.8" />
        <circle cx="17" cy="5" r="2.5" stroke="#FFC801" strokeWidth="1.8" />
        <circle cx="17" cy="17" r="2.5" stroke="#FF9932" strokeWidth="1.8" />
        <path d="M7.5 11H10.5M11.5 5L14.5 5M11.5 17L14.5 17M10.5 11L14.5 6.5M10.5 11L14.5 15.5" stroke="#D9E8E2" strokeWidth="1.2" strokeOpacity="0.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Predictive Analytics",
    description:
      "Surface forward-looking insights with our ML forecasting layer. Detect trends, flag risks, and receive recommendations — automatically surfaced in your dashboards.",
    accent: "rgba(255, 153, 50, 0.08)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M3 17L8 11L12 14L17 7L20 9" stroke="#FF9932" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 7H20V10" stroke="#FFC801" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Enterprise Security & Compliance",
    description:
      "SOC 2 Type II certified. End-to-end encryption, role-based access control, audit logs, and GDPR/HIPAA tooling baked in — not bolted on.",
    accent: "rgba(255, 200, 1, 0.06)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 3L19 6.5V11C19 15 15.5 18.5 11 20C6.5 18.5 3 15 3 11V6.5L11 3Z" stroke="#FF9932" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 11L10 13L14 9" stroke="#FFC801" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 5,
    title: "Collaborative Workspace",
    description:
      "Teams work together in a shared canvas — comment on pipelines, version control workflows, and hand off tasks with full context. Built for async-first engineering teams.",
    accent: "rgba(17, 76, 90, 0.3)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="3" stroke="#FF9932" strokeWidth="1.8" />
        <circle cx="15" cy="8" r="3" stroke="#FFC801" strokeWidth="1.8" />
        <path d="M3 19C3 16.2 5.2 14 8 14H14C16.8 14 19 16.2 19 19" stroke="#D9E8E2" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.6" />
      </svg>
    ),
  },
];

export default function Features() {
  const {
    isMobile,
    accordionOpen,
    activeIndexRef,
    handleBentoHover,
    handleBentoLeave,
    handleAccordionToggle,
  } = useActiveFeature(features.length);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      style={{
        padding: "100px 24px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      {/* Section header */}
      <header style={{ marginBottom: "64px", textAlign: "center" }}>
        <p className="eyebrow" style={{ marginBottom: "16px" }}>
          Platform Capabilities
        </p>
        <div className="section-divider" style={{ margin: "0 auto 24px" }} />
        <h2
          id="features-heading"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
            color: "#F1F6F4",
            letterSpacing: "-0.03em",
            maxWidth: "600px",
            margin: "0 auto 16px",
          }}
        >
          Everything your data team needs.{" "}
          <span className="gradient-text">Nothing it doesn&apos;t.</span>
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            color: "#D9E8E2",
            opacity: 0.7,
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          Six core pillars engineered to take your data operations from reactive to predictive.
        </p>
      </header>

      {/* Responsive: Bento on desktop, Accordion on mobile */}
      {isMobile ? (
        <Accordion
          items={features}
          openIndex={accordionOpen}
          onToggle={handleAccordionToggle}
        />
      ) : (
        <BentoGrid
          features={features}
          onHover={handleBentoHover}
          onLeave={handleBentoLeave}
          activeRef={activeIndexRef}
        />
      )}
    </section>
  );
}
