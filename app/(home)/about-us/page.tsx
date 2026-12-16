import { companyContact, companyProfile, coreValues } from "@/lib/company";
import { pageContentService } from "@/content-manager/services/page-content.service";
import { contactInfoService } from "@/content-manager/services/contact-info.service";
import { Hero } from "@/components/about-us/hero";
import { Journey } from "@/components/about-us/journey";
import { Team } from "@/components/about-us/team";
import { Testimonials } from "@/components/about-us/testimonials";

export default async function AboutPage() {
  const [profile, contact] = await Promise.all([
    pageContentService.getBySlug("about-home"),
    contactInfoService.get(),
  ]);
  const about = profile ?? companyProfile;
  return (
    <main className="min-h-screen bg-white">
      <Hero
        backgroundImage="/images/office.jpeg"
        backgroundAlt="About Us Background"
        title="About Us"
        highlightedTitle="Us"
        tagline="Welcome to Our Story"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", isActive: true },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 py-20 space-y-32">
        <section aria-labelledby="company-name">
          <h2 id="company-name" className="mb-10 text-3xl font-bold text-slate-900 md:text-4xl">{contact?.companyName || companyContact.companyName}</h2>
          <div className="grid gap-10 md:grid-cols-2">
            {[["Vision", about.subtitle], ["Mission", about.description]].map(([label, text]) => (
              <div key={label} className="border-l-4 border-[#6EBE45] pl-5">
                <h3 className="mb-2 text-xl font-semibold text-slate-900">{label}</h3>
                <p className="text-lg leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-10 mb-4 text-xl font-semibold text-slate-900">Core Values</h3>
          <ul className="flex flex-wrap gap-3">
            {coreValues(about.annotationLines).map(value => (
              <li key={value} className="rounded-full bg-green-50 px-4 py-2 font-medium text-green-900">{value}</li>
            ))}
          </ul>
        </section>
        <Journey />
        <Team />
        <Testimonials />
      </div>
    </main>
  );
}
