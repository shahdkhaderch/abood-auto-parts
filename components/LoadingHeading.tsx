"use client";

import { useSearchParams } from "next/navigation";
import { LoadingGrid } from "@/components/SearchPending";
import { searchHeading } from "@/lib/filters";

/**
 * Heading of the /products loading state. For a search it is already the result's heading
 * ("نتائج البحث عن «…»", same text = same height); for filters a neutral one.
 */
export default function LoadingHeading() {
  const q = useSearchParams().get("q")?.trim();
  return <h1 className="mb-6 text-3xl font-extrabold text-fg sm:text-4xl">{q ? searchHeading(q) : "جاري التحميل…"}</h1>;
}

/** Skeleton grid + pill: "جاري البحث…" for a search, "جاري التحميل…" for filters. */
export function LoadingResults() {
  const q = useSearchParams().get("q")?.trim();
  return <LoadingGrid label={q ? "جاري البحث…" : "جاري التحميل…"} />;
}

/**
 * The "مسح البحث / مسح الفلاتر" row the real filter panel shows when a search or filter is active,
 * so the skeleton panel has the same height (no jump when the results arrive).
 */
export function ClearRowPlaceholder() {
  const sp = useSearchParams();
  const active = ["q", "model", "type", "category", "offer"].some((k) => sp.get(k)?.trim());
  if (!active) return null;
  return (
    <div className="flex gap-4 border-t border-tile-line pt-4 text-base" aria-hidden="true">
      <span className="skeleton block h-6 w-24 rounded-full" />
    </div>
  );
}
