"use client";

import { useEffect, useState } from "react";

import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import { getStoredTenantId } from "@/lib/settings";

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState<Array<{ id: string; name: string; created_at?: string }>>(
    [],
  );
  const [experiments, setExperiments] = useState<Array<{ id: string; name: string; status: string }>>(
    [],
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const tenantId = getStoredTenantId();

  useEffect(() => {
    if (!tenantId) return;
    setLoading(true);
    Promise.all([
      fetchDashboard<{ data: Array<{ id: string; name: string; created_at?: string }> }>(
        "/dashboard/datasets",
        tenantId,
      ),
      fetchDashboard<{ experiments: Array<{ id: string; name: string; status: string }> }>(
        "/dashboard/datasets/experiments",
        tenantId,
      ),
    ])
      .then(([ds, ex]) => {
        setDatasets(ds.data);
        setExperiments(ex.experiments);
        setError(null);
      })
      .catch((err) => {
        setDatasets([]);
        setExperiments([]);
        setError(err instanceof DashboardApiError ? err.message : "Failed to load datasets");
      })
      .finally(() => setLoading(false));
  }, [tenantId]);

  return (
    <TenantGate>
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold">Datasets & Experiments</h1>
        {error ? <ErrorState message={error} /> : null}
        {loading ? <LoadingState /> : null}
        <section className="space-y-2">
          <h2 className="text-sm font-medium text-slate-400">Datasets</h2>
          {datasets.length === 0 && !loading ? <EmptyState message="No datasets yet." /> : null}
          <ul className="space-y-2 text-sm">
            {datasets.map((row) => (
              <li key={row.id} className="rounded border border-slate-800 p-3">
                {row.name}
                {row.created_at ? (
                  <span className="ml-2 text-xs text-slate-500">{formatDateTime(row.created_at)}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
        <section className="space-y-2">
          <h2 className="text-sm font-medium text-slate-400">Experiments</h2>
          {experiments.length === 0 && !loading ? <EmptyState message="No experiments yet." /> : null}
          <ul className="space-y-2 text-sm">
            {experiments.map((row) => (
              <li key={row.id} className="rounded border border-slate-800 p-3">
                {row.name} · {row.status}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </TenantGate>
  );
}