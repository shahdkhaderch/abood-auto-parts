import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ProductsBrowser, { ProductsView } from "@/components/ProductsBrowser";
import ProductsLoadingBody from "@/components/ProductsLoadingBody";
import { EMPTY_FILTERS } from "@/lib/filters";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";

// Static page (built once). Filters, search and load more run in the browser
// (components/ProductsBrowser.tsx); the URLs stay the same (?q= ?model= ?category= ?show= …).
export const metadata: Metadata = {
  title: `كل القطع | ${site.name}`,
  description: "تصفح قطع مرسيدس حسب الموديل والقسم واستفسر عبر واتساب",
  alternates: { canonical: "/products" },
};

// Runs before the first paint: when the URL has a filter/search/load-more query, the prebuilt
// "all parts" list is hidden and the loading skeleton shows until the browser applies the query
// (CSS .list-default / .list-query in globals.css). Without JavaScript the full list stays visible.
const QUERY_SCRIPT = `/[?&](q|model|category|type|offer|show)=/.test(location.search)&&document.documentElement.classList.add("has-query")`;

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-stage px-4 py-6 sm:py-10 lg:px-6">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="مسار التنقل" className="mb-4 flex items-center gap-2 text-sm text-mist">
          <Link href="/" className="transition hover:text-fg">الرئيسية</Link>
          <span aria-hidden="true">‹</span>
          <span className="font-medium text-fg">القطع</span>
        </nav>

        <script dangerouslySetInnerHTML={{ __html: QUERY_SCRIPT }} />
        {/* The prebuilt HTML holds the unfiltered list (fallback); the browser renders the URL's filters. */}
        <Suspense
          fallback={
            <>
              <div className="list-default">
                <ProductsView products={products} f={EMPTY_FILTERS} />
              </div>
              <div className="list-query" aria-busy="true">
                <ProductsLoadingBody />
              </div>
            </>
          }
        >
          <ProductsBrowser products={products} />
        </Suspense>
      </div>
    </main>
  );
}
