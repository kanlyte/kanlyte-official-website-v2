import { prices } from "./pricing";

export const odooPlans = [
  {
    category: "odoo", tier: "community", title: "Odoo Community", order: 0,
    description: "Open source, self-hosted version.",
    ...prices(900_000, 100_000), period: "/ year",
    isPopular: false, buttonText: "Get Started Now", isActive: true,
    features: [
      "Full Odoo Community Edition", "Self-hosted (On-premise)", "Unlimited users",
      "All community apps included", "Community support", "Customization at agreed cost",
    ],
  },
  {
    category: "odoo", tier: "standard", title: "Standard", order: 1,
    description: "Basic Odoo Online plan — per user.",
    ...prices(1_200_000, 130_000), period: "/ user / year",
    isPopular: true, buttonText: "Buy Now", isActive: true,
    features: [
      "Access to all standard apps", "Odoo Online hosting", "Standard support",
      "One Company per database", "No Integrations", "Basic customization",
    ],
  },
  {
    category: "odoo", tier: "custom", title: "Custom", order: 2,
    description: "Enterprise-grade solution — per user.",
    ...prices(1_700_000, 185_000), period: "/ user / year",
    isPopular: false, buttonText: "Contact Sales", isActive: true,
    features: [
      "All apps + Odoo Studio", "Odoo Online/On-premise", "Multi-company ready",
      "External API access", "One-time implementation fee", "Priority support",
    ],
  },
];
