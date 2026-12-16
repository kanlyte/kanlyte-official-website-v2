import { fileURLToPath } from "node:url";
import { prisma } from "../../lib/prisma";
import { withUSD } from "../../lib/pricing";
import { catalog } from "./catalog";

export async function syncCatalog(categories = [...new Set(catalog.map(plan => plan.category))]) {
  await prisma.$transaction(async tx => {
    for (const [slug, name] of [["domain-names", "Domain Names"], ["cloud-vps", "Cloud VPS Servers"]]) {
      if (!categories.includes(slug)) continue;
      await tx.pricingPlanCategory.upsert({ where: { slug }, create: { slug, name }, update: {} });
    }

    const rate = await tx.exchangeRate.findFirstOrThrow({ orderBy: { id: "desc" } });
    const existing = await tx.pricingPlan.findMany({
      where: { category: { in: categories } },
      include: { features: { orderBy: { order: "asc" } } },
    });
    for (const { features, ...source } of catalog) {
      const { priceUSD, priceUSDMonthly } = withUSD(source, Number(rate.ugxPerUsd));
      const plan = { ...source, priceUSD, priceUSDMonthly };
      const { category, tier } = plan;
      if (!categories.includes(category)) continue;
      const renameBusiness = ["cpanel", "cpanel-hosting"].includes(category) && tier === "premium";
      const matches = existing.filter(p => p.category === category &&
        (p.tier === tier || (renameBusiness && p.tier === "business")));
      if (matches.length > 1) throw new Error(`Ambiguous pricing tier: ${category}/${tier}`);
      const current = matches[0];
      const create = features.map((text, order) => ({ text, order }));
      if (!current) {
        await tx.pricingPlan.create({ data: { ...plan, features: { create } } });
        continue;
      }

      const { priceUGX, priceUGXMonthly, period } = plan;
      const changed = current.features.length !== features.length ||
        current.features.some((f, i) => f.text !== features[i]);
      await tx.pricingPlan.update({
        where: { id: current.id },
        data: category === "odoo"
          ? { priceUGX, priceUSD, priceUGXMonthly, priceUSDMonthly, period }
          : { ...plan, isActive: true,
              features: changed ? { deleteMany: {}, create } : undefined },
      });
    }
  }, { timeout: 30_000 });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  syncCatalog()
    .then(() => console.log("Pricing catalog updated."))
    .catch(error => { console.error(error); process.exitCode = 1; })
    .finally(() => prisma.$disconnect());
}
