import { prisma } from "@/lib/prisma";

export async function currentRate() {
  const row = await prisma.exchangeRate.findFirstOrThrow({ orderBy: { id: "desc" } });
  return { ugxPerUsd: Number(row.ugxPerUsd), createdAt: row.createdAt };
}

export async function recordRate(ugxPerUsd: number, changedBy: string) {
  const row = await prisma.exchangeRate.create({ data: { ugxPerUsd, changedBy } });
  return { ugxPerUsd: Number(row.ugxPerUsd), createdAt: row.createdAt };
}
