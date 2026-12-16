import "dotenv/config";
import { fileURLToPath } from "node:url";
import { prisma } from "../../lib/prisma";

import { syncCatalog } from "./sync-catalog";

const PRODUCT = {
  title: "cPanel Hosting",
  slug: "cpanel-hosting",
  description:
    "Reliable, affordable cPanel web hosting with SSD storage, unlimited bandwidth, professional email accounts, and full database support — perfect for businesses of all sizes.",
  image: "/cloud-infrastructure.png",
  icon: "Server",
  order: 4,
  isActive: true,
};

const PAGE_CONTENT = {
  slug: "cpanel-hosting",
  pageType: "product",
  badge: "cPanel Hosting — by Kanlyte Uganda",
  title: "Reliable hosting,",
  highlight: "your way.",
  subtitle: "Fast, secure, *always online!",
  description:
    "Kanlyte's cPanel hosting gives you SSD-powered speed, professional email, and full database support — all managed through the world's most popular hosting control panel.",
  primaryBtnLabel: "Get Started",
  primaryBtnHref: "/contact-us",
  secondaryBtnLabel: "View Plans",
  secondaryBtnHref: "/contact-us",
  annotationLine1: "99.9%",
  annotationLine2: "uptime guaranteed",
  isActive: true,
};

export async function seedCpanelHosting() {
  console.log("Seeding cPanel Hosting product...");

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
  seedCpanelHosting()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
}
