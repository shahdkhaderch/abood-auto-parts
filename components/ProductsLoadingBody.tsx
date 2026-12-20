import { Suspense } from "react";
import LoadingHeading, { ClearRowPlaceholder, LoadingResults } from "@/components/LoadingHeading";
import { FilterPanelSkeleton, ProductGridSkeleton } from "@/components/ProductGridSkeleton";
import SearchForm from "@/components/SearchForm";

/**
 * The /products loading state under the breadcrumb: heading (the search's own heading when there
 * is one), the search box with the query, the filter panel and the card grid as skeletons — the
 * same frame as the real page, so nothing jumps. Shown by the static page while the browser
 * applies a query from the URL (see app/products/(list)/page.tsx).
 */
export default function ProductsLoadingBody() {
  return (
    <>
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
    </>
  );
}
