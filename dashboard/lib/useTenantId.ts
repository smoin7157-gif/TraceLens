"use client";

import { useSyncExternalStore } from "react";

import { getStoredTenantId } from "@/lib/settings";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

export function useTenantId(): string {
  return useSyncExternalStore(
    subscribe,
    () => getStoredTenantId(),
    () => "",
  );
}