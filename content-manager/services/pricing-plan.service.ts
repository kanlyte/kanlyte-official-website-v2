import type { PricingPlan } from "@prisma/client";
import { CreatePricingPlanSchema, UpdatePricingPlanSchema } from "../dtos";
import type { CreatePricingPlanInput, UpdatePricingPlanInput } from "../dtos";
import { pricingPlanRepository as _pricingPlanRepository } from "../repositories";
import { currentRate } from "../repositories/exchange-rate.repository";
import { withUSD } from "@/lib/pricing";
import { withCache } from "@/lib/cached";

const pricingPlanRepository = withCache("pricing-plans", _pricingPlanRepository);

export const pricingPlanService = {
  async getAll() {
    const { ugxPerUsd } = await currentRate();
    return (await pricingPlanRepository.findAll()).map(plan => withUSD(plan, ugxPerUsd));
  },

  async getByCategory(category: string) {
    const result = await pricingPlanRepository.findByCategory(category);
    const { ugxPerUsd } = await currentRate();
    return { ...result, plans: result.plans.map(plan => withUSD(plan, ugxPerUsd)) };
  },

  async updateCategory(slug: string, pricingEnabled: boolean) {
    return await pricingPlanRepository.updateCategory(slug, { pricingEnabled });
  },

  async getById(id: string) {
    const plan = await pricingPlanRepository.findById(id);
    if (!plan) throw new Error(`Pricing plan ${id} not found`);
    return withUSD(plan, (await currentRate()).ugxPerUsd);
  },

  async create(input: CreatePricingPlanInput) {
    const data = CreatePricingPlanSchema.parse(input);
    const existing = await pricingPlanRepository.findByCategory(data.category);
    const tierExists = existing.plans.some((p: PricingPlan) => p.tier === data.tier);
    if (tierExists) throw new Error(`Tier "${data.tier}" already exists in category "${data.category}"`);
    return await pricingPlanRepository.create(data);
  },

  async update(id: string, input: UpdatePricingPlanInput) {
    const current = await pricingPlanService.getById(id);
    const data = UpdatePricingPlanSchema.parse(input);
    if (data.tier && data.tier !== current.tier) {
      const existing = await pricingPlanRepository.findByCategory(data.category ?? current.category);
      const tierExists = existing.plans.some((p: PricingPlan) => p.tier === data.tier && p.id !== id);
      if (tierExists) throw new Error(`Tier "${data.tier}" already exists in this category`);
    }
    return await pricingPlanRepository.update(id, data);
  },

  async delete(id: string) {
    await pricingPlanService.getById(id);
    return await pricingPlanRepository.delete(id);
  },
};
