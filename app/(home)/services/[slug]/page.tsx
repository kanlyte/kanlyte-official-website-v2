import { ServiceDetail, serviceMetadata } from "@/components/services-pages/service-detail";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return serviceMetadata((await params).slug);
}

export default async function ServicePage({ params }: Props) {
  return <ServiceDetail slug={(await params).slug} />;
}
