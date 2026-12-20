"use client";

import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

/** "جاري البحث…" with a spinner, floating over the skeleton grid (absolute: adds no height). */
export function LoadingPill({ label = "جاري البحث…" }: { label?: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-6 z-10 flex justify-center" role="status" aria-live="polite" data-testid="search-loading">
      <span className="inline-flex items-center gap-2 rounded-full border border-field-line bg-header/95 px-4 py-2 text-sm font-bold text-fg shadow-card">
        <span className="spinner h-4 w-4 text-mist" aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}

/** Skeleton grid with the loading pill on top. */
export function LoadingGrid({ label }: { label?: string }) {
  return (
    <div className="relative" aria-busy="true">
      <ProductGridSkeleton />
      <LoadingPill label={label} />
    </div>
  );
}
