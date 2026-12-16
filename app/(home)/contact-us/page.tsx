import { ContactUsPage } from "@/components/home/ContactUsForm";
import { getServiceMenu } from "@/lib/service-menu";

type Props = { searchParams: Promise<{ service?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const groups = await getServiceMenu();
  const options = groups.flatMap(group => [group, ...group.children]);
  const selected = options.find(item => item.slug === service)?.title ?? "";
  return <ContactUsPage key={selected} initialService={selected} serviceOptions={[...options.map(item => item.title), "Other Services"]} />;
}
