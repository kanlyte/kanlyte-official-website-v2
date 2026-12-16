import { odooPlans } from "../../lib/odoo-plans";
import { prices, ugx } from "../../lib/pricing";

const goDigital = [
  { tier: "core", title: "Core", amount: 1_000_000, renewal: 300_000, emails: 3, gb: 2, site: "Basic static website" },
  { tier: "advanced", title: "Advanced", amount: 1_500_000, renewal: 500_000, emails: 10, gb: 5, site: "Dynamic website" },
  { tier: "premium", title: "Premium", amount: 3_000_000, renewal: 800_000, emails: 50, gb: 50, site: "Custom dynamic website" },
].map(({ tier, title, amount, renewal, emails, gb, site }, order) => ({
  category: "go-digital", tier, title, order, description: `${site} with hosting and professional email.`,
  ...prices(amount), period: "one-time payment", tagline: `Renewal: ${ugx(renewal)} / year`,
  isPopular: tier === "advanced", buttonText: "Get Started",
  features: [
    "1 domain name (.org, .com, .ug, etc.)", `${emails} professional emails`, site,
    `${gb} GB hosting space`, "Standard SSL certificate", "Support and maintenance",
  ],
}));

const cPanel = [
  { tier: "core", title: "Core", yearly: 100_000, monthly: 10_000, boxes: 3, gb: 2, domains: 1 },
  { tier: "advanced", title: "Advanced", yearly: 200_000, monthly: 20_000, boxes: 10, gb: 5, domains: 2 },
  { tier: "premium", title: "Premium", yearly: 500_000, monthly: 50_000, boxes: 50, gb: 50, domains: 5 },
  { tier: "ultimate", title: "Ultimate", yearly: 1_000_000, monthly: 100_000, boxes: 100, gb: 100, domains: 10 },
].map(({ tier, title, yearly, monthly, boxes, gb, domains }, order) => ({
  tier, title, order, description: "cPanel hosting with SSD storage and email.",
  ...prices(yearly, monthly), period: "/ year", isPopular: tier === "advanced", buttonText: "Get Started",
  features: [
    `${boxes} mailboxes`, `${gb} GB SSD disk space`, domains === 1 ? "1 domain only" : `Up to ${domains} domains`,
    "Standard SSL certificate", "1 Gbit/s unmetered bandwidth", "MySQL and PostgreSQL databases",
  ],
}));

const domains = [
  { tier: "com-org-shop", title: ".com, .org, .shop", yearly: 100_000 },
  { tier: "ug", title: ".ug", yearly: 200_000 },
].map(({ tier, title, yearly }, order) => ({
  category: "domain-names", tier, title, order, description: "Annual registration per domain.",
  ...prices(yearly), period: "/ year", buttonText: "Register a Domain",
  features: ["1 domain name for one year"],
}));

// The base price is the only billing option for monthly-only plans.
const servers = [
  { title: "KULSVRX24", cpu: 1, ram: 2, ssd: 40, monthly: 70_000 },
  { title: "KULSVRX25", cpu: 2, ram: 4, ssd: 80, monthly: 110_000 },
  { title: "KULSVRX26", cpu: 4, ram: 8, ssd: 160, monthly: 200_000 },
  { title: "KULSVRX27", cpu: 8, ram: 16, ssd: 320, monthly: 400_000 },
  { title: "KULSVRX28", cpu: 12, ram: 24, ssd: 480, monthly: 590_000 },
  { title: "KULSVRX29", cpu: 16, ram: 32, ssd: 640, monthly: 760_000 },
].map(({ title, cpu, ram, ssd, monthly }, order) => ({
  category: "cloud-vps", tier: title.toLowerCase(), title, order, description: "Cloud VPS server",
  ...prices(monthly), period: "/ month", buttonText: "Get Started",
  features: [`${cpu} virtual CPU${cpu === 1 ? "" : "s"}`, `${ram} GB RAM`, `${ssd} GB SSD`],
}));

export const catalog = [
  ...goDigital, ...odooPlans, ...domains, ...servers,
  ...["cpanel-hosting", "cpanel"].flatMap(category => cPanel.map(plan => ({ ...plan, category }))),
];
