import "dotenv/config";
import { fileURLToPath } from "node:url";
import { prisma } from "../../lib/prisma";

import { syncCatalog } from "./sync-catalog";

const PRODUCT = {
  title: "Go Digital Package",
  slug: "go-digital",
  description:
    "Everything your business needs to get online — domain name, professional email, website, and hosting in one affordable bundle built for Ugandan businesses.",
  image: "/website-development.png",
  icon: "Globe",
  order: 5,
  isActive: true,
};

const PAGE_CONTENT = {
  slug: "go-digital",
  pageType: "product",
  badge: "Go Digital — by Kanlyte Uganda",
  title: "Get your business",
  highlight: "online today.",
  subtitle: "Domain, email, website, *all-in-one!",
  description:
    "The Go Digital Package bundles everything a Ugandan business needs to establish a professional online presence — domain, email, website, and hosting at one affordable price.",
  primaryBtnLabel: "Get Started",
  primaryBtnHref: "/contact-us",
  secondaryBtnLabel: "Talk to Us",
  secondaryBtnHref: "/contact-us",
  annotationLine1: "All-in-one",
  annotationLine2: "digital bundle",
  isActive: true,
};

export async function seedGoDigital() {
  console.log("Seeding Go Digital Package product...");

  // 1. Product
  let product = await prisma.product.findFirst({ where: { slug: PRODUCT.slug } });
  if (!product) {
    product = await prisma.product.create({ data: PRODUCT });
    console.log(`  ✓  Product created: ${PRODUCT.title}`);
  } else {
    console.log(`  ⏭  Product exists: ${PRODUCT.title}`);
  }

  // 2. Page content
  const hasContent = await prisma.pageContent.findFirst({ where: { slug: PRODUCT.slug } });
  if (!hasContent) {
    await prisma.pageContent.create({ data: PAGE_CONTENT });
    console.log(`  ✓  PageContent created: ${PRODUCT.slug}`);
  } else {
    console.log(`  ⏭  PageContent exists: ${PRODUCT.slug}`);
  }

  // 3. Pricing category linked to product
  await prisma.pricingPlanCategory.upsert({
    where: { slug: PRODUCT.slug },
    create: {
      name: PRODUCT.title,
      slug: PRODUCT.slug,
      ownerType: "product",
      ownerSlug: PRODUCT.slug,
      pricingEnabled: true,
      productId: product.id,
    },
    update: {
      name: PRODUCT.title,
      ownerType: "product",
      ownerSlug: PRODUCT.slug,
      pricingEnabled: true,
      productId: product.id,
    },
  });
  console.log(`  ✓  Pricing category upserted: ${PRODUCT.slug}`);

  await syncCatalog([PRODUCT.slug]);
}

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isDirectRun) {
  seedGoDigital()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
}
