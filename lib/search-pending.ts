"use client";

// The search submitted from SearchForm while it is still loading (null when idle). Lets the
// /products page show its skeleton at once for a new search on the same page: there, Next keeps
// the old results on screen during the navigation (loading.tsx only shows when coming from another page).
import { useSyncExternalStore } from "react";

let pending: string | null = null;
const listeners = new Set<() => void>();

export function setSearchPending(query: string | null) {
  if (pending === query) return;
  pending = query;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** The query being loaded ("" for an empty search), or null when no search is pending. */
export function useSearchPending(): string | null {
  return useSyncExternalStore(subscribe, () => pending, () => null);
}
