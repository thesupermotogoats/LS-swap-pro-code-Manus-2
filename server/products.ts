/**
 * Stripe product and price configurations
 * These should match products created in Stripe Dashboard
 */

export const SUBSCRIPTION_PLANS = {
  MONTHLY: {
    name: "LS Swap Pro Monthly",
    priceId: process.env.STRIPE_PRICE_MONTHLY || "price_1SjKqICXwXPowyJZqTsAdiTt",
    amount: 29.99,
    interval: "month" as const,
    features: [
      "Unlimited guide generations",
      "VIN decoder access",
      "AI chat assistant",
      "Parts database with affiliate links",
      "Project tracking",
      "Priority support"
    ]
  },
  YEARLY: {
    name: "LS Swap Pro Yearly",
    priceId: process.env.STRIPE_PRICE_YEARLY || "price_1SjKqKCXwXPowyJZgBF7ihSH",
    amount: 299.99,
    interval: "year" as const,
    features: [
      "Unlimited guide generations",
      "VIN decoder access",
      "AI chat assistant",
      "Parts database with affiliate links",
      "Project tracking",
      "Priority support",
      "Save 17% vs monthly"
    ]
  }
} as const;

export const ONE_TIME_GUIDE_PRICE = {
  name: "Individual Swap Guide",
  amount: 49.99,
  description: "One-time purchase for a specific LS swap guide"
} as const;

export const AFFILIATE_COMMISSION_RATES = {
  SUBSCRIPTION: 0.20, // 20% commission on subscription sales
  GUIDE: 0.15, // 15% commission on guide purchases
  PART: 0.10  // 10% commission on part purchases through affiliate links
} as const;

export type SubscriptionPlan = keyof typeof SUBSCRIPTION_PLANS;
