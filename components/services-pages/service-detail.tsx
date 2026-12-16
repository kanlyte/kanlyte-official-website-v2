import { notFound } from "next/navigation";
import { Hero } from "@/components/about-us/hero";
import { ServiceHero } from "./service-hero";
import { ServiceCapabilities } from "./service-capabilities";
import { ServiceOfferings } from "./service-offerings";
import { EntityPricingSection } from "@/components/pricing/entity-pricing-section";
import { serviceService } from "@/content-manager/services/service.service";
import { ServiceContent } from "@/components/home/service-content";
import { AppDevelopmentContent } from "@/components/services/AppDevelopment";
import { EmailHostingContent } from "@/components/services/EmailHosting";
import { ServiceSidebar } from "@/components/home/service-sidebar";

const images: Record<string, string> = {
  "web-cloud": "website-image.webp",
  "email-hosting": "email-bg.jpg",
  "software-development": "image1.jpg",
  "website-development": "image3.jpg",
  "app-development": "appdev-bg.avif",
  "odoo-erp-customizations": "odoo-team.jpg",
  "research-innovation": "coding-instructor.jpg",
  "ict-training": "coding-instructor.jpg",
  "corporate-enterprise": "office.jpeg",
  uncategorized: "beacon.jpg",
};

const articles: Record<string, React.ComponentType> = {
  "website-development": ServiceContent,
  "email-hosting": EmailHostingContent,
  "app-development": AppDevelopmentContent,
};

export async function serviceMetadata(slug: string) {
  const service = await serviceService.getBySlug(slug);
  if (!service?.isActive) notFound();
  return { title: service.title, description: service.description, alternates: { canonical: `/services/${slug}` } };
}

export async function ServiceDetail({ slug }: { slug: string }) {
  const service = await serviceService.getBySlug(slug);
  if (!service?.isActive) notFound();

  const { title, parent, children } = service;
  const main = service.kind === "main";
  const enquiry = `/contact-us?service=${encodeURIComponent(slug)}`;
  const image = images[slug] ?? images[parent?.slug ?? ""] ?? "office.jpeg";
  const Article = articles[slug];

  return (
    <main>
      <Hero
        backgroundImage={`/images/${image}`}
        backgroundAlt=""
        title={title}
        highlightedTitle={title.split(" ").at(-1)}
        tagline={parent?.title ?? "Kanlyte Uganda Limited"}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/#services" },
          ...(parent?.slug ? [{ label: parent.title, href: `/services/${parent.slug}` }] : []),
          { label: title, isActive: true },
        ]}
      />
      <ServiceHero
        slug={slug}
        badge={title}
        title={title}
        highlight="by Kanlyte Uganda"
        subtitle={parent?.title ?? "Our services"}
        description={service.description}
        primaryBtn={{ label: "Enquire Now", href: enquiry }}
        secondaryBtn={children.length
          ? { label: "Explore Services", href: "#offerings" }
          : { label: "What's Included", href: "#capabilities" }}
        annotation={{ line1: "Kanlyte", line2: "Uganda Limited" }}
      />
      {main && <ServiceOfferings title={title} offerings={children} />}
      <ServiceCapabilities
        slug={slug}
        title={main ? "Our capabilities" : "What’s included"}
        subtitle={title}
        capabilities={[]}
        tagline={`Interested in ${title}?`}
        ctaLabel="Talk to Us"
        ctaHref={enquiry}
      />
      {Article && (
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[300px_1fr]">
          <ServiceSidebar slug={slug} parentSlug={parent?.slug} />
          <Article />
        </div>
      )}
      <EntityPricingSection
        ownerType="service"
        ownerId={service.id}
        ownerSlug={slug}
        ownerTitle={title}
        includeChildServices={main}
      />
    </main>
  );
}
