import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { currentRate, recordRate } from "@/content-manager/repositories/exchange-rate.repository";

const input = z.object({
  ugxPerUsd: z.number().positive().max(9999999999.99).multipleOf(0.01),
}).strict();

async function pricingAdmin(request: Request) {
  const session = await auth.api.getSession({
    headers: request.headers, query: { disableCookieCache: true },
  });
  if (!session) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  if (session.user.id !== process.env.PRICING_ADMIN_ID) {
    return NextResponse.json({ error: "Only the configured pricing administrator can manage the rate." }, { status: 403 });
  }
  return session.user;
}

function response(rate: Awaited<ReturnType<typeof currentRate>>) {
  return NextResponse.json(rate, { headers: { "Cache-Control": "private, no-store" } });
}

export async function GET(request: Request) {
  const user = await pricingAdmin(request);
  if (user instanceof NextResponse) return user;
  return response(await currentRate());
}

export async function PATCH(request: Request) {
  const user = await pricingAdmin(request);
  if (user instanceof NextResponse) return user;
  const parsed = input.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a positive rate with up to two decimal places." }, { status: 422 });
  }
  return response(await recordRate(parsed.data.ugxPerUsd, user.id));
}
