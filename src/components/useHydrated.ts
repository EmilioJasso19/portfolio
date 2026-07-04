"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Returns false during SSR and the first client render, then true once
 * hydrated — the lint-clean way to guard client-only UI (e.g. theme state)
 * without a setState-in-effect mount flag.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
