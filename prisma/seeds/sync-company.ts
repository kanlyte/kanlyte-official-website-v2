import { fileURLToPath } from "node:url";
import type { Prisma } from "@prisma/client";
import { companyContact, companyProfile, featuredProducts } from "../../lib/company";
import { prisma } from "../../lib/prisma";
import { serviceGroups } from "./company-services";
import { syncServiceDetails } from "./service-details";
import { contactInfo } from "./seed-contact-info";
import { PAGE_CONTENTS, PRODUCTS } from "./seed-data";

export async function syncServices(tx: Prisma.TransactionClient) {
  // Keep these existing pages and pricing links accessible at their original URLs.
  await tx.service.updateMany({
    where: { slug: { in: ["school-management-systems", "corporate-training", "digital-transformation"] } },
    data: { parentId: null, category: null, featured: false },
  });
  await tx.service.updateMany({
    where: { slug: "uncategorized" },
    data: { isActive: false, parentId: null, category: null, featured: false },
  });
  await tx.pricingPlanCategory.updateMany({
    where: { slug: "uncategorized" }, data: { pricingEnabled: false },
  });

  for (const [index, group] of serviceGroups.entries()) {
    const category = group.slug;
    await tx.serviceCategory.upsert({
      where: { slug: category }, create: { slug: category, name: group.title }, update: { name: group.title },
    });

    let parentId: string | null = null;
    const entries: typeof group.offerings = [
      [group.slug, group.title, group.icon, group.description], ...group.offerings,
    ];
    for (const [position, [slug, title, icon, description]] of entries.entries()) {
      const main = position === 0;
      const data: Prisma.ServiceUncheckedCreateInput = {
        slug, title, description, icon, category, parentId, kind: main ? "main" : "offering",
        order: main ? index : (index + 1) * 10 + position, featured: main && index < 4, isActive: true,
      };
      const service = await tx.service.upsert({ where: { slug }, create: data, update: data });
      if (main) parentId = service.id;

      const ownership = { name: title, ownerType: "service", ownerSlug: slug, serviceId: service.id };
      await tx.pricingPlanCategory.upsert({ where: { slug }, create: { slug, ...ownership }, update: ownership });

      const badge = `${title} — Kanlyte Uganda`;
      const customHero = ["web-cloud", "software-development", "research-innovation", "ict-training",
        "app-development", "email-hosting"].includes(slug);
      await tx.pageContent.upsert({
        where: { slug },
        create: {
          slug, pageType: "service", badge, title, description, highlight: "by Kanlyte Uganda",
          subtitle: group.title, primaryBtnLabel: "Enquire Now", primaryBtnHref: "/contact-us",
          secondaryBtnLabel: "View Pricing", secondaryBtnHref: "/pricing",
          annotationLine1: "Kanlyte Uganda Limited", annotationLine2: group.title,
        },
        update: { badge, description, ...(!customHero && { title }) },
      });
    }
  }
  await syncServiceDetails(tx);
}

export async function syncCompany() {
  await prisma.$transaction(async tx => {
    await syncServices(tx);
    const contact = await tx.contactInfo.findFirst();
    if (contact) await tx.contactInfo.update({ where: { id: contact.id }, data: companyContact });
    else await tx.contactInfo.create({ data: contactInfo });

    const about = PAGE_CONTENTS.find(page => page.slug === "about-home")!;
    await tx.pageContent.upsert({ where: { slug: about.slug }, create: about, update: companyProfile });
    for (const { slug, title } of featuredProducts) {
      const product = PRODUCTS.find(item => item.slug === slug)!;
      await tx.product.upsert({
        where: { slug },
        create: { ...product, featured: true },
        update: { title, isActive: true, featured: true },
      });
      await tx.pricingPlanCategory.updateMany({ where: { slug, ownerType: "product" }, data: { name: title } });
    }
  }, { timeout: 30000 });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  syncCompany()
    .then(() => console.log("Updated company profile, services, featured products and contacts."))
    .catch(error => { console.error(error); process.exitCode = 1; })
    .finally(() => prisma.$disconnect());
}
