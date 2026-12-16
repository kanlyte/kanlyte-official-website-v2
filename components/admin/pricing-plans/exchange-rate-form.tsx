"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useExchangeRate, useSaveExchangeRate } from "@/content-manager/hooks/useExchangeRate";

export function ExchangeRateForm() {
  const { data, error } = useExchangeRate();
  const save = useSaveExchangeRate();
  const [draft, setDraft] = useState<string | null>(null);

  if (error) return <p role="alert" className="text-sm text-destructive">{error.message}</p>;
  if (!data) return <p className="text-sm">Loading exchange rate…</p>;

  return (
    <form className="rounded-lg border p-4 space-y-3" onSubmit={event => {
      event.preventDefault();
      if (draft !== null) save.mutate(Number(draft), { onSuccess: () => setDraft(null) });
    }}>
      <Label htmlFor="exchange-rate">Exchange rate (UGX per 1 USD)</Label>
      <div className="flex flex-wrap items-center gap-3">
        <Input id="exchange-rate" type="number" min="0.01" max="9999999999.99" step="0.01"
          required className="w-44" value={draft ?? data.ugxPerUsd} disabled={save.isPending}
          onChange={event => { setDraft(event.target.value); save.reset(); }} />
        <Button type="submit" disabled={save.isPending || !draft || Number(draft) === data.ugxPerUsd}>
          {save.isPending ? "Saving…" : "Save rate"}
        </Button>
        <span className="text-sm text-muted-foreground">Last updated {new Date(data.createdAt).toLocaleString()}</span>
      </div>
      <p className="text-sm text-muted-foreground" role="status">
        {save.isSuccess ? "Rate saved. " : ""}USD prices update automatically. UGX prices stay the same.
      </p>
      {save.error && <p className="text-sm text-destructive" role="alert">{save.error.message}</p>}
    </form>
  );
}
