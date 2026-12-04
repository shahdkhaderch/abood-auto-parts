"use client";

import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import { searchHeading } from "@/lib/filters";
import { useSearchPending } from "@/lib/search-pending";

const h1 = "mb-6 text-3xl font-extrabold text-fg sm:text-4xl";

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

/** The /products heading; while a new search loads it already shows that search's heading (same height as the result). */
export function PendingHeading({ children }: { children: React.ReactNode }) {
  const q = useSearchPending();
  if (q === null) return <>{children}</>;
  return <h1 className={h1}>{q ? searchHeading(q) : "كل القطع"}</h1>;
}

/** Inside the filter panel: while a search loads, keep room for the "مسح البحث" row the result will have. */
export function PendingClearRow({ children }: { children?: React.ReactNode }) {
  const q = useSearchPending();
  if (children || !q) return <>{children}</>;
  return (
    <div className="flex gap-4 border-t border-tile-line pt-4 text-base" aria-hidden="true">
      <span className="skeleton block h-6 w-24 rounded-full" />
    </div>
  );
}

/** The results; while a new search loads: the skeleton grid. The new results then fade in (.fade-in). */
export function PendingResults({ children }: { children: React.ReactNode }) {
  if (useSearchPending() === null) return <>{children}</>;
  return <LoadingGrid />;
}
