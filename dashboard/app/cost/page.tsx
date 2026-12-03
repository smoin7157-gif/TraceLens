"use client";

import { useCallback, useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { PageHeader } from "@/components/PageHeader";
import { TenantGate } from "@/components/TenantGate";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { getStoredTenantId } from "@/lib/settings";

const PAGE_SIZE = 30;

export default function CostPage() {
  const [rows, setRows] = useState<Array<Record<string, string>>>([]);
  const [offset, setOffset] = useState(0);
  const [modelFilter, setModelFilter] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [topModels, setTopModels] = useState<
    Array<{ model: string; request_count: number; spend_usd: string }>
  >([]);
  const tenantId = getStoredTenantId();

  useEffect(() => {
    if (!tenantId) return;
    fetchDashboard<{ data: typeof topModels }>("/dashboard/cost/by-model", tenantId)
      .then((body) => setTopModels(body.data))
      .catch(() => setTopModels([]));
  }, [tenantId]);

  const loadPage = useCallback(
    async (nextOffset: number, replace: boolean) => {
      if (!tenantId) return;
      setLoading(true);
      try {
        const body = await fetchDashboard<{ data: Array<Record<string, string>> }>(
          "/dashboard/cost/recent",
          tenantId,
          undefined,
          { limit: PAGE_SIZE, offset: nextOffset, model: modelFilter || undefined },
        );
        setHasMore(body.data.length === PAGE_SIZE);
        setRows((prev) => (replace ? body.data : [...prev, ...body.data]));
        setOffset(nextOffset + body.data.length);
        setError(null);
      } catch (err) {
        setError(err instanceof DashboardApiError ? err.message : "Failed to load cost rows");
      } finally {
        setLoading(false);
      }
    },
    [tenantId, modelFilter],
  );

  useEffect(() => {
    setRows([]);
    setOffset(0);
    void loadPage(0, true);
  }, [loadPage]);

  const exportCsv = () => {
    if (rows.length === 0) return;
    const header = "request_id,model,cache_status,savings_usd\n";
    const body = rows
      .map((row) =>
        [row.request_id, row.model, row.cache_status, row.savings_usd]
          .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "tracelens-cost-recent.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <TenantGate>
      <div className="space-y-4">
        <PageHeader
          title="Cost"
          actions={
            <button
              type="button"
              className="rounded border border-slate-600 px-3 py-1 text-sm disabled:opacity-50"
              disabled={rows.length === 0}
              onClick={exportCsv}
            >
              Export CSV
            </button>
          }
        />
        <label className="flex items-center gap-2 text-sm text-slate-300">
          Model filter
          <input
            className="rounded border border-slate-700 bg-slate-900 px-2 py-1"
            value={modelFilter}
            onChange={(e) => setModelFilter(e.target.value)}
            placeholder="mock-gpt"
          />
        </label>
        {topModels.length > 0 ? (
          <section className="rounded border border-slate-800 p-3 text-sm">
            <h2 className="mb-2 text-xs font-medium uppercase text-slate-400">Top models by spend</h2>
            <ul className="space-y-1">
              {topModels.map((row) => (
                <li key={row.model}>
                  {row.model}: ${row.spend_usd} ({row.request_count} req)
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {error ? <ErrorState message={error} /> : null}
        {loading && rows.length === 0 ? <LoadingState /> : null}
        <ul className="space-y-2 text-sm">
          {rows.map((row) => (
            <li key={row.request_id} className="rounded border border-slate-800 p-3">
              <span className="font-medium text-slate-100">{row.model}</span> · cache {row.cache_status} ·
              savings ${row.savings_usd}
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
        ) : null}
      </div>
    </TenantGate>
  );
}