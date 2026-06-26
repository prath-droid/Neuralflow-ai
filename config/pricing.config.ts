export const PRICING_MATRIX = {
  tiers: {
    starter: {
      id: "starter",
      name: "Starter",
      baseRateUSD: 29,
      description: "Perfect for small teams exploring AI automation.",
      features: [
        "Up to 5 data pipelines",
        "10GB data processing/mo",
        "3 source integrations",
        "Standard analytics",
        "Email support",
        "99.5% uptime SLA",
      ],
      cta: "Get Started",
      featured: false,
      badge: null,
    },
    pro: {
      id: "pro",
      name: "Pro",
      baseRateUSD: 79,
      description: "For growing teams that need advanced automation at scale.",
      features: [
        "Unlimited data pipelines",
        "500GB data processing/mo",
        "25 source integrations",
        "Predictive analytics",
        "Priority support",
        "99.9% uptime SLA",
        "Custom automation rules",
        "Team collaboration tools",
      ],
      cta: "Start Free Trial",
      featured: true,
      badge: "Most Popular",
    },
    enterprise: {
      id: "enterprise",
      name: "Enterprise",
      baseRateUSD: 199,
      description: "Full-scale intelligence for mission-critical operations.",
      features: [
        "Unlimited everything",
        "5TB+ data processing/mo",
        "Unlimited integrations",
        "Advanced AI forecasting",
        "Dedicated success manager",
        "99.99% uptime SLA",
        "SOC 2 Type II compliant",
        "Custom deployment options",
        "White-label available",
      ],
      cta: "Contact Sales",
      featured: false,
      badge: null,
    },
  },
  currencyTariffs: {
    USD: { symbol: "$", code: "USD", label: "USD", multiplier: 1.0 },
    INR: { symbol: "₹", code: "INR", label: "INR", multiplier: 83.5 },
    EUR: { symbol: "€", code: "EUR", label: "EUR", multiplier: 0.92 },
  },
  annualDiscountMultiplier: 0.8,
} as const;

export type TierId = keyof typeof PRICING_MATRIX.tiers;
export type CurrencyCode = keyof typeof PRICING_MATRIX.currencyTariffs;
export type BillingCycle = "monthly" | "annual";

export function computePrice(
  tierId: TierId,
  currency: CurrencyCode,
  billing: BillingCycle
): { display: string; symbol: string } {
  const tier = PRICING_MATRIX.tiers[tierId];
  const tariff = PRICING_MATRIX.currencyTariffs[currency];
  const discount =
    billing === "annual" ? PRICING_MATRIX.annualDiscountMultiplier : 1;

  const raw = tier.baseRateUSD * tariff.multiplier * discount;
  const rounded = Math.round(raw);

  const display =
    currency === "INR"
      ? rounded.toLocaleString("en-IN")
      : rounded.toLocaleString("en-US");

  return { display, symbol: tariff.symbol };
}
