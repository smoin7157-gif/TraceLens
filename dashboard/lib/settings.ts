const TENANT_KEY = "tracelens.tenant_id";

export function getStoredTenantId(): string {
  if (typeof window === "undefined") {
    return "";
  }
  return window.localStorage.getItem(TENANT_KEY) ?? "";
}

export function setStoredTenantId(tenantId: string): void {
  window.localStorage.setItem(TENANT_KEY, tenantId.trim());
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidTenantId(value: string): boolean {
  return UUID_RE.test(value.trim());
}