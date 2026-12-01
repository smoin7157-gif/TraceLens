"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import { getStoredTenantId } from "@/lib/settings";

const PAGE_SIZE = 25;

export default function TracesPage() {
  const [rows, setRows] = useState<Array<{ trace_id: string; created_at: string; environment?: string }>>(
    [],
  );
  const [offset, setOffset] = useState(0);
  const [environment, setEnvironment] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [traceTotal, setTraceTotal] = useState<number | null>(null);
  const tenantId = getStoredTenantId();

  useEffect(() => {
    if (!tenantId) return;
    fetchDashboard<{ trace_count: number }>("/dashboard/traces/stats", tenantId)
      .then((body) => setTraceTotal(body.trace_count))
      .catch(() => setTraceTotal(null));
  }, [tenantId]);

  const loadPage = useCallback(
    async (nextOffset: number, replace: boolean) => {
      if (!tenantId) return;
      setLoading(true);
      try {
        const body = await fetchDashboard<{
          data: Array<{ trace_id: string; created_at: string; environment?: string }>;
        }>("/dashboard/traces", tenantId, undefined, {
          limit: PAGE_SIZE,
          offset: nextOffset,
          environment: environment || undefined,
        });
        setHasMore(body.data.length === PAGE_SIZE);
        setRows((prev) => (replace ? body.data : [...prev, ...body.data]));
        setOffset(nextOffset + body.data.length);
        setError(null);
      } catch (err) {
        setError(err instanceof DashboardApiError ? err.message : "Failed to load traces");
      } finally {
        setLoading(false);
      }
    },
    [tenantId, environment],
  );

  useEffect(() => {
    setRows([]);
    setOffset(0);
    void loadPage(0, true);
  }, [loadPage]);

  return (
    <TenantGate>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Trace Explorer</h1>
        {traceTotal !== null ? (
          <p className="text-xs text-slate-500">{traceTotal.toLocaleString()} traces stored</p>
        ) : null}
        <label className="flex items-center gap-2 text-sm text-slate-300">
          Environment filter
          <input
            className="rounded border border-slate-700 bg-slate-900 px-2 py-1"
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            placeholder="production"
          />
        </label>
        {error ? <ErrorState message={error} /> : null}
        {loading && rows.length === 0 ? <LoadingState /> : null}
        <ul className="space-y-2 text-sm">
          {rows.map((row) => (
            <li key={row.trace_id}>
              <Link className="text-accent hover:underline" href={`/traces/${row.trace_id}`}>
                {row.trace_id}
              </Link>
              <span className="ml-2 text-slate-500">{formatDateTime(row.created_at)}</span>
              {row.environment ? (
                <span className="ml-2 text-xs text-slate-600">{row.environment}</span>
              ) : null}
            </li>
          ))}
        </ul>
        {hasMore ? (
          <button
            type="button"
            className="rounded border border-slate-600 px-3 py-1 text-sm disabled:opacity-50"
            disabled={loading}
            onClick={() => void loadPage(offset, false)}
          >
            {loading ? "Loading…" : "Load more"}
          </button>
        ) : (
          <p className="text-xs text-slate-500">End of list</p>
        )}
      </div>
    </TenantGate>
  );
}