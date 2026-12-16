"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type Rate = { ugxPerUsd: number; createdAt: string };
const key = ["admin", "exchange-rate"];

async function requestRate(ugxPerUsd?: number): Promise<Rate> {
  const response = await fetch("/api/admin/exchange-rate", ugxPerUsd === undefined ? {} : {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ugxPerUsd }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Exchange rate unavailable");
  return data;
}

export function useExchangeRate() {
  return useQuery({
    queryKey: key, queryFn: () => requestRate(), retry: false,
    staleTime: 0, refetchOnWindowFocus: true,
  });
}

export function useSaveExchangeRate() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (value: number) => requestRate(value),
    onSuccess: (rate) => {
      client.setQueryData(key, rate);
      return client.invalidateQueries({ queryKey: ["pricing-plans"] });
    },
  });
}
