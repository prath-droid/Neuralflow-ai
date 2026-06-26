"use client";

import { useState } from "react";
import type { BillingCycle } from "@/config/pricing.config";

interface BillingToggleProps {
  onChange: (billing: BillingCycle) => void;
  onAnnualChange: (isAnnual: boolean) => void;
}

export default function BillingToggle({ onChange, onAnnualChange }: BillingToggleProps) {
  const [isAnnual, setIsAnnual] = useState(false);

  const handleToggle = (annual: boolean) => {
    setIsAnnual(annual);
    onChange(annual ? "annual" : "monthly");
    onAnnualChange(annual);
  };

  return (
    <div
      role="group"
      aria-label="Billing cycle selection"
      style={{ display: "flex", alignItems: "center", gap: "16px" }}
    >
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          color: !isAnnual ? "#F1F6F4" : "#D9E8E2",
          fontWeight: !isAnnual ? 600 : 400,
          transition: "color 150ms ease-out, font-weight 150ms ease-out",
        }}
      >
        Monthly
      </span>

      {/* Toggle pill */}
      <button
        role="switch"
        aria-checked={isAnnual}
        aria-label="Toggle annual billing"
        onClick={() => handleToggle(!isAnnual)}
        style={{
          width: "52px",
          height: "28px",
          borderRadius: "14px",
          background: isAnnual
            ? "linear-gradient(135deg, #FF9932, #FFC801)"
            : "rgba(217, 232, 226, 0.15)",
          border: "1px solid rgba(217, 232, 226, 0.2)",
          cursor: "pointer",
          position: "relative",
          transition: "background 200ms cubic-bezier(0.0, 0.0, 0.2, 1)",
          flexShrink: 0,
          padding: 0,
        }}
      >
        <span
          className="toggle-pill"
          style={{
            position: "absolute",
            top: "3px",
            left: isAnnual ? "27px" : "3px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "#F1F6F4",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            transition: "left 150ms cubic-bezier(0.0, 0.0, 0.2, 1)",
            willChange: "transform",
          }}
        />
      </button>

      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          color: isAnnual ? "#F1F6F4" : "#D9E8E2",
          fontWeight: isAnnual ? 600 : 400,
          transition: "color 150ms ease-out",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        Annual
        <span
          className="annual-badge"
          style={{
            opacity: isAnnual ? 1 : 0,
            background: "rgba(255, 200, 1, 0.15)",
            border: "1px solid rgba(255, 200, 1, 0.3)",
            color: "#FFC801",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            fontWeight: 700,
            padding: "2px 8px",
            borderRadius: "20px",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
          aria-hidden={!isAnnual}
        >
          SAVE 20%
        </span>
      </span>
    </div>
  );
}
