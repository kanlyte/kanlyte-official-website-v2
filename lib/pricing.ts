export function ugx(amount: number) {
  return `${amount.toLocaleString("en-US")} UGX`;
}

export function prices(base: number, monthly?: number) {
  return {
    priceUGX: ugx(base),
    priceUGXMonthly: monthly === undefined ? null : ugx(monthly),
  };
}

export function isCloudOffering(slug: string) {
  return slug === "domain-names" || slug === "cloud-vps";
}

// Preserve labels such as "From" and "Renewal", and leave negotiated prices alone.
export function convertUGX(text: string, rate: number) {
  if (!Number.isFinite(rate) || rate <= 0) throw new Error("Invalid exchange rate");
  return text.replace(/(?:UGX\s*([\d,]+)\b|\b([\d,]+)\s*UGX\b|^([\d,]+)$)/i,
    (match, prefix, suffix, bare) => {
      const amount = Number((prefix ?? suffix ?? bare).replaceAll(",", ""));
      return Number.isFinite(amount) ? `$${(amount / rate).toFixed(2)}` : match;
    });
}

export function withUSD<T extends {
  priceUGX: string;
  priceUGXMonthly?: string | null;
  priceUSD?: string | null;
  priceUSDMonthly?: string | null;
  tagline?: string | null;
}>(plan: T, rate: number) {
  function price(text?: string | null, fallback?: string | null) {
    if (!text) return fallback ?? null;
    const converted = convertUGX(text, rate);
    return converted === text ? fallback ?? null : converted;
  }
  return {
    ...plan,
    priceUSD: price(plan.priceUGX, plan.priceUSD),
    priceUSDMonthly: price(plan.priceUGXMonthly, plan.priceUSDMonthly),
    taglineUSD: plan.tagline ? convertUGX(plan.tagline, rate) : null,
  };
}
