"use client";

import { useRef } from "react";

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  span?: "wide" | "tall" | "normal";
  accent?: string;
}

interface BentoGridProps {
  features: Feature[];
  onHover: (index: number) => void;
  onLeave: () => void;
  activeRef: React.MutableRefObject<number | null>;
}

export default function BentoGrid({ features, onHover, onLeave, activeRef }: BentoGridProps) {
  return (
    <div
      role="list"
      aria-label="Platform features"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "auto",
        gap: "16px",
        gridTemplateAreas: `
          "feat0 feat0 feat1"
          "feat2 feat3 feat1"
          "feat2 feat4 feat5"
        `,
      }}
    >
      {features.map((feature, index) => (
        <article
          key={feature.id}
          role="listitem"
          className="bento-card"
          tabIndex={0}
          aria-label={feature.title}
          onMouseEnter={() => onHover(index)}
          onMouseLeave={onLeave}
          onFocus={() => onHover(index)}
          onBlur={onLeave}
          style={{
            gridArea: `feat${index}`,
            background: "rgba(17, 76, 90, 0.3)",
            border: "1px solid rgba(217, 232, 226, 0.1)",
            borderRadius: "16px",
            padding: "28px",
            cursor: "default",
            position: "relative",
            overflow: "hidden",
            minHeight: index === 0 || index === 1 || index === 2 ? "200px" : "180px",
          }}
        >
          {/* Background accent glow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${feature.accent || "rgba(255, 153, 50, 0.08)"} 0%, transparent 70%)`,
              filter: "blur(20px)",
              pointerEvents: "none",
            }}
          />

          {/* Icon */}
          <div
            aria-hidden="true"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "rgba(255, 153, 50, 0.12)",
              border: "1px solid rgba(255, 153, 50, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
              flexShrink: 0,
            }}
          >
            {feature.icon}
          </div>

          <h3
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "1rem",
              color: "#F1F6F4",
              marginBottom: "10px",
              lineHeight: 1.3,
            }}
          >
            {feature.title}
          </h3>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "0.875rem",
              color: "#D9E8E2",
              opacity: 0.75,
              lineHeight: 1.6,
            }}
          >
            {feature.description}
          </p>
        </article>
      ))}
    </div>
  );
}
