"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import LoadMoreButton from "@/components/LoadMoreButton";
import ProductCard from "@/components/ProductCard";
import { btnSecondary } from "@/components/ui";
import type { Product } from "@/lib/catalog";
import { parseShow, SHOW_STEP } from "@/lib/filters";

/**
 * The homepage product grid: SHOW_STEP products, plus SHOW_STEP more per "عرض المزيد" (kept in
 * ?show=). The homepage itself is static; the amount is read in the browser.
 */
export function HomeProductsView({ products, show }: { products: Product[]; show: number }) {
  const moreHref = products.length > show ? `/?show=${show + SHOW_STEP}` : null;
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {products.slice(0, show).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {moreHref && <LoadMoreButton href={moreHref} />}
        <Link href="/products" className={btnSecondary}>عرض كل القطع</Link>
      </div>
    </>
  );
}

export default function HomeProducts({ products }: { products: Product[] }) {
  const show = parseShow(useSearchParams().get("show") ?? undefined);
  return <HomeProductsView products={products} show={show} />;
}
