"use client";

import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LiveChart } from "@/components/LiveChart";
import { LoadingState } from "@/components/LoadingState";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { getStoredTenantId } from "@/lib/settings";

type Overview = {
  live: { requests_per_second: number; success_rate: number };
  economics: {
    request_count: number;
    total_savings_usd: string;
    total_spend_usd?: string;
    avg_savings_per_request_usd?: string;
    cache_hit_rate: number;
  };
  daily_savings?: Array<{ day: string; request_count: number; savings_usd: string }>;
  cache_breakdown?: Array<{ cache_status: string; request_count: number }>;
};

export default function OverviewPage() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const tenantId = getStoredTenantId();

  useEffect(() => {
    if (!tenantId) return;
    const load = () => {
      setLoading(true);
      fetchDashboard<Overview>("/dashboard/overview", tenantId)
        .then((data) => {
          setOverview(data);
          setError(null);
        })
        .catch((err) => {
          setOverview(null);
          setError(err instanceof DashboardApiError ? err.message : "Failed to load overview");
        })
        .finally(() => setLoading(false));
    };
    load();
    const id = setInterval(load, 30_000);
    return () => clearInterval(id);
  }, [tenantId]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Overview</h1>
      {!tenantId ? (
        <p className="text-slate-400">Set a tenant ID in Settings to load tenant metrics.</p>
      ) : (
        <>
          {loading && !overview ? <LoadingState /> : null}
          {error ? <ErrorState message={error} /> : null}
          <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Stat label="Requests (sample)" value={String(overview?.economics.request_count ?? "—")} />
            <Stat
              label="Cache hit rate"
              value={overview ? `${(overview.economics.cache_hit_rate * 100).toFixed(1)}%` : "—"}
            />
            <Stat label="Savings (USD)" value={overview?.economics.total_savings_usd ?? "—"} />
            <Stat label="Spend (USD)" value={overview?.economics.total_spend_usd ?? "—"} />
          </section>
          {overview?.cache_breakdown?.length ? (
            <section className="rounded-lg border border-slate-800 bg-panel p-4">
              <h2 className="mb-3 text-sm font-medium text-slate-300">Cache outcomes</h2>
              <ul className="flex flex-wrap gap-3 text-xs text-slate-400">
                {overview.cache_breakdown.map((row) => (
                  <li key={row.cache_status}>
                    {row.cache_status}: {row.request_count}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {overview?.daily_savings?.length ? (
            <section className="rounded-lg border border-slate-800 bg-panel p-4">
              <h2 className="mb-3 text-sm font-medium text-slate-300">Daily savings (USD)</h2>
              <ul className="grid gap-2 text-xs text-slate-400 sm:grid-cols-2 md:grid-cols-3">
                {overview.daily_savings.map((row) => (
                  <li key={row.day}>
                    {row.day}: ${row.savings_usd} ({row.request_count} req)
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="rounded-lg border border-slate-800 bg-panel p-4">
            <h2 className="mb-3 text-sm font-medium text-slate-300">Live gateway throughput</h2>
            <LiveChart />
          </section>
        </>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-panel p-4">
      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}
