import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getServiceMenu } from "@/lib/service-menu";
import { companyContact, internationalPhone } from "@/lib/company";
import { contactInfoService } from "@/content-manager/services/contact-info.service";

export async function ServiceSidebar({ slug, parentSlug }: { slug: string; parentSlug?: string | null }) {
  const groups = await getServiceMenu();
  const parent = groups.find(group => group.slug === parentSlug);
  const info = await contactInfoService.get() ?? companyContact;

  return (
    <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
      <nav aria-label="Related services" className="rounded-xl border border-slate-200 p-5">
        <Link href={parent?.href ?? "/#services"} className="text-lg font-bold text-slate-900">
          {parent?.title ?? "Our Services"}
        </Link>
        <ul className="mt-4 space-y-2">
          {(parent?.children ?? groups).map(item => (
            <li key={item.slug}>
              <Link href={item.href} aria-current={slug === item.slug ? "page" : undefined}
                className="flex items-center justify-between gap-2 rounded-lg p-3 text-sm text-slate-700 hover:bg-slate-50 aria-[current=page]:bg-green-50 aria-[current=page]:font-semibold aria-[current=page]:text-green-900">
                {item.title}<ChevronRight className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <address className="flex flex-col gap-3 rounded-xl bg-slate-50 p-5 text-sm not-italic text-slate-700">
        <a href={`tel:${internationalPhone(info.phone)}`}>{info.phone}</a>
        <a href={`mailto:${info.email}`}>{info.email}</a>
        {info.address}
      </address>
    </aside>
  );
}
