"use client";

import { useState } from "react";
import { usePricing } from "@/hooks/usePricing";
import { PRICING_MATRIX, type TierId, type CurrencyCode, type BillingCycle } from "@/config/pricing.config";
import PricingCard from "@/components/ui/PricingCard";
import BillingToggle from "@/components/ui/BillingToggle";
import CurrencyToggle from "@/components/ui/CurrencyToggle";

const tierIds = Object.keys(PRICING_MATRIX.tiers) as TierId[];

export default function Pricing() {
  const {
    priceRefs,
    symbolRefs,
    handleCurrencyChange,
    handleBillingChange,
    getInitialPrice,
  } = usePricing();

  // Only local UI state — does not trigger card re-renders
  const [showAnnualBadge, setShowAnnualBadge] = useState(false);

  const handleBillingCycleChange = (billing: BillingCycle) => {
    handleBillingChange(billing);
  };

  const handleAnnualToggle = (isAnnual: boolean) => {
    setShowAnnualBadge(isAnnual);
  };

  const handleCurrencySelect = (currency: CurrencyCode) => {
    handleCurrencyChange(currency);
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      style={{
        padding: "100px 24px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      {/* Section header */}
      <header style={{ textAlign: "center", marginBottom: "56px" }}>
        <p className="eyebrow" style={{ marginBottom: "16px" }}>
          Transparent Pricing
        </p>
        <div className="section-divider" style={{ margin: "0 auto 24px" }} />
        <h2
          id="pricing-heading"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
            color: "#F1F6F4",
            letterSpacing: "-0.03em",
            marginBottom: "16px",
          }}
        >
          Scale with confidence.{" "}
          <span className="gradient-text">Pay only for what you use.</span>
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            color: "#D9E8E2",
            opacity: 0.7,
            maxWidth: "460px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          No hidden fees. No lock-in. Cancel anytime. Start free, upgrade when your team needs more.
        </p>
      </header>

      {/* Controls row — billing toggle + currency switcher */}
      <div
        role="group"
        aria-label="Pricing controls"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          marginBottom: "48px",
          flexWrap: "wrap",
        }}
      >
        <BillingToggle
          onChange={handleBillingCycleChange}
          onAnnualChange={handleAnnualToggle}
        />

        {/* Divider */}
        <div
          aria-hidden="true"
          style={{
            width: "1px",
            height: "28px",
            background: "rgba(217, 232, 226, 0.15)",
          }}
        />

        <CurrencyToggle onChange={handleCurrencySelect} />
      </div>

      {/* Pricing cards grid */}
      <div
        role="list"
        aria-label="Pricing tiers"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          alignItems: "start",
        }}
      >
        {tierIds.map((tierId) => {
          const { display, symbol } = getInitialPrice(tierId);
          return (
            <div key={tierId} role="listitem">
              <PricingCard
                tierId={tierId}
                priceRef={priceRefs[tierId]}
                symbolRef={symbolRefs[tierId]}
                initialPrice={display}
                initialSymbol={symbol}
              />
            </div>
          );
        })}
      </div>

      {/* Fine print */}
      <p
        style={{
          textAlign: "center",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.8rem",
          color: "#D9E8E2",
          opacity: 0.45,
          marginTop: "36px",
          lineHeight: 1.6,
        }}
      >
        All prices shown exclude applicable taxes. Annual plans are billed as a single yearly payment.
        <br />
        Enterprise pricing includes custom SLA and dedicated infrastructure options.
      </p>
    </section>
  );
}
