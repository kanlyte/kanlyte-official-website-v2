import { redirect } from "next/navigation";

export default function LegacyServicePage() {
  redirect("/services/email-hosting");
}
