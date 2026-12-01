"use client";

import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { getStoredTenantId } from "@/lib/settings";

export default function PromptsPage() {
  const [rows, setRows] = useState<Array<{ name: string; slug: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const tenantId = getStoredTenantId();

  useEffect(() => {
    if (!tenantId) return;
    setLoading(true);
    fetchDashboard<{ data: Array<{ name: string; slug: string }> }>("/dashboard/prompts", tenantId)
      .then((body) => {
        setRows(body.data);
        setError(null);
      })
      .catch((err) => {
        setRows([]);
        setError(err instanceof DashboardApiError ? err.message : "Failed to load prompts");
      })
      .finally(() => setLoading(false));
  }, [tenantId]);

  return (
    <TenantGate>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Prompts</h1>
        {error ? <ErrorState message={error} /> : null}
        {loading ? <LoadingState /> : null}
        <ul className="space-y-2 text-sm">
          {rows.map((row) => (
            <li key={row.slug} className="rounded border border-slate-800 p-3">
              {row.name} <span className="text-slate-500">({row.slug})</span>
            </li>
          ))}
        </ul>
      </div>
    </TenantGate>
  );
}