export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_TRACELENS_API_URL ?? "http://localhost:8000";
}

export function getDashboardHeaders(): HeadersInit {
  const token = process.env.NEXT_PUBLIC_DASHBOARD_TOKEN;
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

export class DashboardApiError extends Error {
  constructor(
    readonly status: number,
    readonly path: string,
    message?: string,
  ) {
    super(message ?? `Dashboard API ${status}: ${path}`);
    this.name = "DashboardApiError";
  }
}

const DEFAULT_TIMEOUT_MS = 15_000;

export async function fetchDashboard<T>(
  path: string,
  tenantId: string,
  init?: RequestInit,
  extraQuery?: Record<string, string | number | undefined>,
): Promise<T> {
  const url = new URL(path, getApiBaseUrl());
  url.searchParams.set("tenant_id", tenantId);
  if (extraQuery) {
    for (const [key, value] of Object.entries(extraQuery)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);
  try {
    const response = await fetch(url.toString(), {
      ...init,
      signal: init?.signal ?? controller.signal,
      headers: {
        ...getDashboardHeaders(),
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new DashboardApiError(
        response.status,
        path,
        detail ? detail.slice(0, 200) : undefined,
      );
    }
    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new DashboardApiError(408, path, "Request timed out");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}