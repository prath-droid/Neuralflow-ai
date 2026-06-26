"use client";

import { memo } from "react";
import type { TierId } from "@/config/pricing.config";
import { PRICING_MATRIX } from "@/config/pricing.config";

interface PricingCardProps {
  tierId: TierId;
  priceRef: React.RefObject<HTMLSpanElement>;
  symbolRef: React.RefObject<HTMLSpanElement>;
  initialPrice: string;
  initialSymbol: string;
}

// memo prevents re-render when parent state changes
const PricingCard = memo(function PricingCard({
  tierId,
  priceRef,
  symbolRef,
  initialPrice,
  initialSymbol,
}: PricingCardProps) {
  const tier = PRICING_MATRIX.tiers[tierId];

  return (
    <article
      aria-label={`${tier.name} pricing tier`}
      style={{
        background: tier.featured
          ? "linear-gradient(145deg, rgba(17, 76, 90, 0.7), rgba(23, 43, 54, 0.9))"
          : "rgba(23, 43, 54, 0.6)",
        border: tier.featured
          ? "2px solid #FFC801"
          : "1px solid rgba(217, 232, 226, 0.1)",
        borderRadius: "20px",
        padding: "36px 28px",
        position: "relative",
        boxShadow: tier.featured
          ? "0 0 40px rgba(255, 200, 1, 0.12)"
          : "none",
        display: "flex",
        flexDirection: "column",
        transition: "transform 150ms ease-out, box-shadow 150ms ease-out",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(-4px)";
        if (!tier.featured) {
          el.style.boxShadow = "0 12px 40px rgba(255, 153, 50, 0.1)";
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(0)";
        if (!tier.featured) {
          el.style.boxShadow = "none";
        }
      }}
    >
      {/* Featured badge */}
      {tier.badge && (
        <div
          aria-label={tier.badge}
          style={{
            position: "absolute",
            top: "-14px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "linear-gradient(135deg, #FF9932, #FFC801)",
            color: "#172B36",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "0.65rem",
            letterSpacing: "0.08em",
            padding: "4px 16px",
            borderRadius: "20px",
            whiteSpace: "nowrap",
          }}
        >
          {tier.badge}
        </div>
      )}

      {/* Tier name */}
      <header>
        <h3
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "0.8rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: tier.featured ? "#FFC801" : "#D9E8E2",
            marginBottom: "8px",
          }}
        >
          {tier.name}
        </h3>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.85rem",
            color: "#D9E8E2",
            opacity: 0.65,
            lineHeight: 1.5,
            marginBottom: "24px",
          }}
        >
          {tier.description}
        </p>

        {/* Price — DOM text nodes updated directly via refs */}
        <div
          style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "8px" }}
        >
          <span
            ref={symbolRef}
            aria-label="Currency symbol"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "1.5rem",
              color: "#FF9932",
            }}
          >
            {initialSymbol}
          </span>
          <span
            ref={priceRef}
            aria-label="Price amount"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "3rem",
              color: "#F1F6F4",
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            {initialPrice}
          </span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.85rem",
              color: "#D9E8E2",
              opacity: 0.5,
              marginBottom: "4px",
            }}
          >
            /mo
          </span>
        </div>
      </header>

      {/* Divider */}
      <div
        aria-hidden="true"
        style={{
          height: "1px",
          background: "rgba(217, 232, 226, 0.1)",
          margin: "20px 0",
        }}
      />

      {/* Features list */}
      <ul
        aria-label={`${tier.name} features`}
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          flex: 1,
          marginBottom: "28px",
        }}
      >
        {tier.features.map((feature) => (
          <li
            key={feature}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "10px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.875rem",
              color: "#D9E8E2",
              lineHeight: 1.5,
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              style={{ flexShrink: 0, marginTop: "2px" }}
            >
              <circle
                cx="8"
                cy="8"
                r="7"
                fill={tier.featured ? "rgba(255, 200, 1, 0.15)" : "rgba(255, 153, 50, 0.1)"}
              />
              <path
                d="M5 8L7 10L11 6"
                stroke={tier.featured ? "#FFC801" : "#FF9932"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#"
        className={tier.featured ? "btn-primary" : "btn-secondary"}
        style={{
          display: "block",
          padding: "14px 24px",
          borderRadius: "10px",
          fontSize: "0.9rem",
          textDecoration: "none",
          textAlign: "center",
          fontWeight: 700,
        }}
        aria-label={`${tier.cta} — ${tier.name} plan`}
      >
        {tier.cta}
      </a>
    </article>
  );
});

export default PricingCard;
