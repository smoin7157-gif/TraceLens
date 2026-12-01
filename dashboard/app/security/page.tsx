"use client";

import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { TenantGate } from "@/components/TenantGate";
import { DashboardApiError, fetchDashboard } from "@/lib/api";
import { getStoredTenantId } from "@/lib/settings";

export default function SecurityPage() {
  const [summary, setSummary] = useState<{
    blocked_or_error_requests: number;
    total_reviewed: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const tenantId = getStoredTenantId();

  useEffect(() => {
    if (!tenantId) return;
    setLoading(true);
    fetchDashboard<{ blocked_or_error_requests: number; total_reviewed: number }>(
      "/dashboard/security/summary",
      tenantId,
    )
      .then((body) => {
        setSummary(body);
        setError(null);
      })
      .catch((err) => {
        setSummary(null);
        setError(err instanceof DashboardApiError ? err.message : "Failed to load security summary");
      })
      .finally(() => setLoading(false));
  }, [tenantId]);

  const blockRate =
    summary && summary.total_reviewed > 0
      ? ((summary.blocked_or_error_requests / summary.total_reviewed) * 100).toFixed(1)
      : null;

  return (
    <TenantGate>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Security</h1>
        {error ? <ErrorState message={error} /> : null}
        {loading && !summary ? <LoadingState /> : null}
        <p className="text-slate-300">
          Blocked / non-completed requests: {summary?.blocked_or_error_requests ?? "—"} /{" "}
          {summary?.total_reviewed ?? "—"}
        </p>
        {blockRate !== null ? (
          <p className="text-sm text-slate-400">Non-completion rate: {blockRate}%</p>
        ) : null}
      </div>
    </TenantGate>
  );
}