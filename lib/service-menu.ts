import { serviceService } from "@/content-manager/services/service.service";

type ServiceLink = { title: string; slug: string; href: string };
export type ServiceGroup = ServiceLink & { children: ServiceLink[] };

function link({ title, slug }: { title: string; slug: string | null }): ServiceLink[] {
  return slug ? [{ title, slug, href: `/services/${slug}` }] : [];
}

export async function getServiceMenu(): Promise<ServiceGroup[]> {
  const active = await serviceService.getActive();
  return active.filter(service => service.kind === "main").flatMap(service =>
    link(service).map(parent => ({ ...parent, children: service.children.flatMap(link) }))
  );
}
