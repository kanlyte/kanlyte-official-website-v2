import { ServiceDetail, serviceMetadata } from "@/components/services-pages/service-detail";

const slug = "web-cloud";

export function generateMetadata() {
  return serviceMetadata(slug);
}

export default function ServicePage() {
  return <ServiceDetail slug={slug} />;
}
