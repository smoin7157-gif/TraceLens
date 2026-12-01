"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { TraceTree } from "@/components/TraceTree";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { getStoredTenantId } from "@/lib/settings";

type TraceTreeResponse = {
  tree: Array<{ id: string; name: string; kind: string; children?: [] }>;
  span_count: number;
};

export default function TraceDetailPage() {
  const params = useParams<{ traceId: string }>();
  const tenantId = getStoredTenantId();
  const [tree, setTree] = useState<TraceTreeResponse["tree"]>([]);
  const [spanCount, setSpanCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!tenantId || !params.traceId) return;
    setLoading(true);
    fetchDashboard<TraceTreeResponse>(`/dashboard/traces/${params.traceId}/tree`, tenantId)
      .then((body) => {
        setTree(body.tree ?? []);
        setSpanCount(body.span_count);
        setError(null);
      })
      .catch((err) => {
        setTree([]);
        setSpanCount(null);
        setError(err instanceof DashboardApiError ? err.message : "Failed to load trace");
      })
      .finally(() => setLoading(false));
  }, [tenantId, params.traceId]);

  return (
    <TenantGate>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Trace {params.traceId}</h1>
        {spanCount !== null ? (
          <p className="text-xs text-slate-500">{spanCount} spans</p>
        ) : null}
        {error ? <ErrorState message={error} /> : null}
        {loading ? <LoadingState /> : null}
        <TraceTree nodes={tree} />
      </div>
    </TenantGate>
  );
}