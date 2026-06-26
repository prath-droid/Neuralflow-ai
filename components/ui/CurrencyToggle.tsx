"use client";

import { useState, useRef, useEffect } from "react";
import type { CurrencyCode } from "@/config/pricing.config";
import { PRICING_MATRIX } from "@/config/pricing.config";

interface CurrencyToggleProps {
  onChange: (currency: CurrencyCode) => void;
}

const currencies = Object.entries(PRICING_MATRIX.currencyTariffs).map(
  ([code, val]) => ({
    ...val,
    code: code as CurrencyCode,
  })
);
export default function CurrencyToggle({ onChange }: CurrencyToggleProps) {
  const [selected, setSelected] = useState<CurrencyCode>("USD");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const handleSelect = (code: CurrencyCode) => {
    setSelected(code);
    setOpen(false);
    onChange(code);
  };

  const selectedCurrency = PRICING_MATRIX.currencyTariffs[selected];

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", display: "inline-block" }}
    >
      {/* Trigger button */}
      <button
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${selected}`}
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 14px",
          background: "rgba(217, 232, 226, 0.08)",
          border: "1px solid rgba(217, 232, 226, 0.15)",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "border-color 150ms ease-out, background 150ms ease-out",
          color: "#F1F6F4",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.875rem",
          fontWeight: 600,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255, 153, 50, 0.4)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(217, 232, 226, 0.15)";
        }}
      >
        <span aria-hidden="true">{selectedCurrency.symbol}</span>
        {selected}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 150ms ease-out",
          }}
        >
          <path
            d="M2 4L6 8L10 4"
            stroke="#D9E8E2"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown */}
      <ul
        role="listbox"
        aria-label="Select currency"
        className={`currency-dropdown ${open ? "visible-dropdown" : "hidden-dropdown"}`}
        style={{
          position: "absolute",
          top: "calc(100% + 8px)",
          left: 0,
          minWidth: "140px",
          background: "#114C5A",
          border: "1px solid rgba(217, 232, 226, 0.15)",
          borderRadius: "10px",
          overflow: "hidden",
          zIndex: 50,
          listStyle: "none",
          padding: "4px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        {currencies.map((currency) => (
          <li
            key={currency.code}
            role="option"
            aria-selected={selected === currency.code}
            onClick={() => handleSelect(currency.code)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleSelect(currency.code);
            }}
            tabIndex={0}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              cursor: "pointer",
              borderRadius: "7px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.875rem",
              fontWeight: selected === currency.code ? 700 : 500,
              color: selected === currency.code ? "#FFC801" : "#F1F6F4",
              background:
                selected === currency.code
                  ? "rgba(255, 200, 1, 0.1)"
                  : "transparent",
              transition: "background 150ms ease-out, color 150ms ease-out",
            }}
            onMouseEnter={(e) => {
              if (selected !== currency.code) {
                (e.currentTarget as HTMLLIElement).style.background =
                  "rgba(217, 232, 226, 0.08)";
              }
            }}
            onMouseLeave={(e) => {
              if (selected !== currency.code) {
                (e.currentTarget as HTMLLIElement).style.background = "transparent";
              }
            }}
          >
            <span style={{ width: "16px", textAlign: "center" }}>
              {currency.symbol}
            </span>
            <span>{currency.label}</span>
            {selected === currency.code && (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                style={{ marginLeft: "auto" }}
              >
                <path
                  d="M2 6L5 9L10 3"
                  stroke="#FFC801"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
