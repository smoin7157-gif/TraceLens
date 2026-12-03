"use client";

import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { getStoredTenantId } from "@/lib/settings";

export default function AlertsPage() {
  const [rows, setRows] = useState<
    Array<{ id: string; name: string; metric: string; threshold: number; webhook_url: string }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tenantId = getStoredTenantId();

  const load = () => {
    if (!tenantId) return;
    setLoading(true);
    fetchDashboard<{
      data: Array<{ id: string; name: string; metric: string; threshold: number; webhook_url: string }>;
    }>("/dashboard/alerts", tenantId)
      .then((body) => {
        setRows(body.data);
        setError(null);
      })
      .catch((err) => {
        setRows([]);
        setError(err instanceof DashboardApiError ? err.message : "Failed to load alerts");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [tenantId]);

  return (
    <TenantGate>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Alerts</h1>
          <button
            type="button"
            className="rounded border border-slate-600 px-3 py-1 text-sm disabled:opacity-50"
            disabled={loading}
            onClick={load}
          >
            Refresh
          </button>
        </div>
        {error ? <ErrorState message={error} /> : null}
        {loading ? <LoadingState /> : null}
        <ul className="space-y-2 text-sm">
          {rows.map((row) => (
            <li key={row.id} className="rounded border border-slate-800 p-3">
              <div>
                {row.name} · {row.metric} ≥ {row.threshold}
              </div>
              <div className="text-xs text-slate-500">Webhook: {row.webhook_url}</div>
            </li>
          ))}
        </ul>
      </div>
    </TenantGate>
  );
}