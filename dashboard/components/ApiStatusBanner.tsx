"use client";

import { useEffect, useState } from "react";

import { getApiBaseUrl } from "@/lib/api";

type ApiState = "checking" | "ok" | "down";

export function ApiStatusBanner() {
  const [state, setState] = useState<ApiState>("checking");
  const [version, setVersion] = useState<string | null>(null);
  const [uptime, setUptime] = useState<number | null>(null);

  useEffect(() => {
    const base = getApiBaseUrl();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    fetch(`${base}/health`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("health failed");
        return res.json() as Promise<{ version?: string; uptime_seconds?: number }>;
      })
      .then((body) => {
        setVersion(body.version ?? null);
        setUptime(body.uptime_seconds ?? null);
        setState("ok");
      })
      .catch(() => setState("down"))
      .finally(() => clearTimeout(timer));

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  if (state === "checking") return null;
  if (state === "ok") {
    return (
      <p className="mb-4 text-xs text-slate-500">
        API reachable{version ? ` (v${version})` : ""}
        {uptime !== null ? ` · uptime ${Math.round(uptime)}s` : ""} · {getApiBaseUrl()}
      </p>
    );
  }

  return (
    <p className="mb-4 rounded border border-red-900/60 bg-red-950/40 px-3 py-2 text-sm text-red-200">
      Cannot reach TraceLens API at {getApiBaseUrl()}. Check{" "}
      <code className="text-red-100">NEXT_PUBLIC_TRACELENS_API_URL</code> and CORS.
    </p>
  );
}