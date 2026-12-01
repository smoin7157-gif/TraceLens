"use client";

import { useCallback, useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { getApiBaseUrl } from "@/lib/api";

type ProviderRow = {
  provider: string;
  model: string;
  circuit_state: string;
  p95_latency_ms: number;
  error_rate: number;
};

export default function ProvidersPage() {
  const [rows, setRows] = useState<ProviderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    fetch(`${getApiBaseUrl()}/health/providers`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((body) => {
        setRows(body.data ?? []);
        setError(null);
      })
      .catch(() => {
        setRows([]);
        setError("Could not load provider health. Check API URL and CORS.");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, [load]);

  return (
    <TenantGate>
      <div className="space-y-4">
        <CardHeader title="Providers" onRefresh={load} loading={loading} />
        {error ? <ErrorState message={error} /> : null}
        {loading && rows.length === 0 ? <LoadingState label="Loading provider stats…" /> : null}
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-900 text-left text-slate-400">
              <tr>
                <th className="px-3 py-2">Provider</th>
                <th className="px-3 py-2">Model</th>
                <th className="px-3 py-2">Circuit</th>
                <th className="px-3 py-2">P95 ms</th>
                <th className="px-3 py-2">Error rate</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${row.provider}-${row.model}`} className="border-t border-slate-800">
                  <td className="px-3 py-2">{row.provider}</td>
                  <td className="px-3 py-2">{row.model}</td>
                  <td className="px-3 py-2">{row.circuit_state}</td>
                  <td className="px-3 py-2">{row.p95_latency_ms.toFixed(1)}</td>
                  <td className="px-3 py-2">{row.error_rate.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </TenantGate>
  );
}

function CardHeader({
  title,
  onRefresh,
  loading,
}: {
  title: string;
  onRefresh: () => void;
  loading: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <button
        type="button"
        className="rounded border border-slate-600 px-3 py-1 text-sm disabled:opacity-50"
        disabled={loading}
        onClick={onRefresh}
      >
        Refresh
      </button>
    </div>
  );
}