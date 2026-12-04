import Link from "next/link";
import { Suspense } from "react";
import LoadingHeading, { ClearRowPlaceholder, LoadingResults } from "@/components/LoadingHeading";
import { FilterPanelSkeleton, ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import SearchForm from "@/components/SearchForm";

/**
 * Shown the moment a search or filter navigates to /products, while the server filters the list.
 * Same frame as page.tsx (breadcrumb, heading, search box with the query, filter panel, card grid),
 * so nothing jumps when the results replace it. Prefetched by SearchForm, so it needs no network.
 * Lives in the (list) route group so product pages (/products/[slug]) don't get this skeleton.
 */
export default function ProductsLoading() {
  return (
    <main className="min-h-screen bg-stage px-4 py-6 sm:py-10 lg:px-6" aria-busy="true">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="مسار التنقل" className="mb-4 flex items-center gap-2 text-sm text-mist">
          <Link href="/" className="transition hover:text-fg">الرئيسية</Link>
          <span aria-hidden="true">‹</span>
          <span className="font-medium text-fg">القطع</span>
        </nav>

        <Suspense fallback={<div className="mb-6 h-9 sm:h-10" aria-hidden="true" />}>
          <LoadingHeading />
        </Suspense>

        <Suspense fallback={<div className="mb-4 h-12 max-w-2xl" aria-hidden="true" />}>
          <SearchForm keepFilters className="mb-4 max-w-2xl" />
        </Suspense>

        <FilterPanelSkeleton>
          <Suspense>
            <ClearRowPlaceholder />
          </Suspense>
        </FilterPanelSkeleton>
        <Suspense fallback={<ProductGridSkeleton />}>
          <LoadingResults />
        </Suspense>
      </div>
    </main>
  );
}
