"use client";

import { useRef, useCallback } from "react";
import {
  PRICING_MATRIX,
  computePrice,
  type TierId,
  type CurrencyCode,
  type BillingCycle,
} from "@/config/pricing.config";

type PriceRefs = {
  [K in TierId]: React.RefObject<HTMLSpanElement>;
};

type SymbolRefs = {
  [K in TierId]: React.RefObject<HTMLSpanElement>;
};

export function usePricing() {
  const tierIds = Object.keys(PRICING_MATRIX.tiers) as TierId[];

  // Refs for price amount text nodes — direct DOM mutation, no re-render
  const priceRefs = useRef<PriceRefs>(
    Object.fromEntries(
      tierIds.map((id) => [id, { current: null }])
    ) as PriceRefs
  );

  // Refs for currency symbol text nodes
  const symbolRefs = useRef<SymbolRefs>(
    Object.fromEntries(
      tierIds.map((id) => [id, { current: null }])
    ) as SymbolRefs
  );

  // Current state held in refs — no useState to avoid re-renders
  const currencyRef = useRef<CurrencyCode>("USD");
  const billingRef = useRef<BillingCycle>("monthly");

  const updatePriceNodes = useCallback(
    (currency: CurrencyCode, billing: BillingCycle) => {
      tierIds.forEach((tierId) => {
        const priceEl = priceRefs.current[tierId].current;
        const symbolEl = symbolRefs.current[tierId].current;
        if (!priceEl || !symbolEl) return;

        const { display, symbol } = computePrice(tierId, currency, billing);

        // Direct DOM text node mutation — zero parent re-render
        priceEl.textContent = display;
        symbolEl.textContent = symbol;
      });
    },
    [tierIds]
  );

  const handleCurrencyChange = useCallback(
    (currency: CurrencyCode) => {
      currencyRef.current = currency;
      updatePriceNodes(currency, billingRef.current);
    },
    [updatePriceNodes]
  );

  const handleBillingChange = useCallback(
    (billing: BillingCycle) => {
      billingRef.current = billing;
      updatePriceNodes(currencyRef.current, billing);
    },
    [updatePriceNodes]
  );

  return {
    priceRefs: priceRefs.current,
    symbolRefs: symbolRefs.current,
    handleCurrencyChange,
    handleBillingChange,
    getInitialPrice: (tierId: TierId) =>
      computePrice(tierId, "USD", "monthly"),
  };
}
