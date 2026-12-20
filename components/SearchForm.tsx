"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useTransition } from "react";
import { input } from "@/components/ui";

type Props = {
  /** Keep the current model/type/category/offer filters (used on /products). */
  keepFilters?: boolean;
  autoFocus?: boolean;
  onSubmitted?: () => void;
  className?: string;
};

const FILTER_KEYS = ["model", "type", "category", "offer"] as const;

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Dark pill search box: GET form to /products?q=…  The magnifier is the submit button
 * (Enter / the keyboard's search key also submit). Works without JavaScript (plain GET).
 *
 * With JavaScript, on /products the submit only changes the URL (the list is filtered in the
 * browser). From other pages it is a client navigation inside startTransition: /products (a static
 * page) is prefetched on mount, so it usually opens at once,
 * and the magnifier turns into a spinner while the transition is pending. Search runs on submit
 * only (no live search while typing).
 */
export default function SearchForm({ keepFilters = false, autoFocus = false, onSubmitted, className = "" }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const onProducts = pathname === "/products";
  const q = onProducts ? params.get("q") ?? "" : "";

  // Prefetch /products (a static page), so a search from another page opens it without waiting.
  useEffect(() => {
    router.prefetch("/products");
  }, [router]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const sp = new URLSearchParams();
    for (const [k, v] of data) {
      const value = String(v).trim();
      if (value) sp.set(k, value);
    }
    const s = sp.toString();
    onSubmitted?.();
    // Blur so the phone keyboard closes and the loading state is visible.
    (document.activeElement as HTMLElement | null)?.blur?.();
    const href = s ? `/products?${s}` : "/products";
    // On /products the list is filtered in the browser: only the URL changes (no request).
    if (onProducts) window.history.pushState(null, "", href);
    else startTransition(() => router.push(href));
  }

  return (
    <form action="/products" role="search" onSubmit={onSubmit} aria-busy={isPending} className={`relative ${className}`}>
      {keepFilters &&
        FILTER_KEYS.map((k) => {
          const v = params.get(k);
          return v ? <input key={k} type="hidden" name={k} value={v} /> : null;
        })}
      <label htmlFor={keepFilters ? "search-page" : undefined} className="sr-only">
        بحث عن قطعة
      </label>
      <input
        // Re-mount when the URL's q changes so the box shows the current search.
        key={q}
        id={keepFilters ? "search-page" : undefined}
        type="search"
        name="q"
        defaultValue={q}
        autoFocus={autoFocus}
        enterKeyHint="search"
        autoComplete="off"
        placeholder="ابحث عن قطعة..."
        className={`${input} pr-12 pl-4`}
      />
      <button
        type="submit"
        aria-label={isPending ? "جاري البحث" : "بحث"}
        disabled={isPending}
        className="absolute inset-y-1 right-1 flex w-10 items-center justify-center rounded-full text-mist transition hover:text-fg disabled:text-fg"
      >
        {isPending ? <span className="spinner h-4 w-4" data-testid="search-spinner" aria-hidden="true" /> : <IconSearch />}
      </button>
    </form>
  );
}
