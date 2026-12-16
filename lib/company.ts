export const companyContact = {
  companyName: "Kanlyte Uganda Limited",
  phone: "0200929550",
  email: "info@kanlyte.com",
  address: "P.O. Box 160188 Kampala, Robert Mugabe Road, Mbuya, Nakawa Division",
  locationSubtitle: "Robert Mugabe Road, Mbuya, Nakawa Division, Kampala",
};

export const hashtag = "#KanlyteUganda";

export function internationalPhone(phone: string) {
  return phone.replace(/[^+\d]/g, "").replace(/^0(\d{9})$/, "+256$1");
}

const values = ["Community Centered", "Research and Innovation", "Digital Transformation", "Culture", "Integrity"];

export const companyProfile = {
  subtitle: "To unleash the power of software through comprehensive digital transformation.",
  description: "Empowering communities by leveraging the transformative potential of software to deliver innovative, reliable and affordable solutions that catalyse digital transformation.",
  annotationLine1: values[0],
  annotationLine2: values[1],
  annotationLines: JSON.stringify(values),
};

export function coreValues(lines?: string | null): string[] {
  if (lines) {
    try {
      const parsed: unknown = JSON.parse(lines);
      if (Array.isArray(parsed) && parsed.length && parsed.every(value => typeof value === "string")) return parsed;
    } catch { /* Older content may have no structured list. */ }
  }
  return values;
}

export const featuredProducts = [
  { slug: "school-sync", title: "School Sync" },
  { slug: "lyte", title: "Lyte" },
  { slug: "odoo", title: "Odoo" },
];
