// The only place the app reads product data from. Use getProducts() / getProductBySlug().
// Source: a published Google Sheet CSV (PRODUCTS_CSV_URL), cached and refreshed every 5 minutes.

import { after } from "next/server";
import { cache } from "react";
import { csvToProducts, type Product } from "./catalog";
import { withExistingImages } from "./image-check";
import { photosFirst } from "./product-images";
import { idFromUrlSlug } from "./product-url";

export type { Product, PartType } from "./catalog";
export { PART_TYPE_LABELS } from "./catalog";

/** Seconds between sheet refreshes. Keep in sync with `revalidate` in the route files. */
export const PRODUCTS_REVALIDATE_SECONDS = 300;

/**
 * Products kept in this server process's memory. After MEMORY_FRESH_MS the stale list is still
 * returned at once and a refresh runs in the background (stale-while-revalidate); a failed refresh
 * keeps the last good list.
 *
 * Why: on Vercel, a dynamic render whose URL contains non-Latin-1 characters (every Arabic search,
 * e.g. /products?q=طبون) took ~4 s longer than the same page with a Latin query (measured
 * 2026-12-04: 4.7 s vs 0.65 s, identical response). The likely cause is the data-cache lookup
 * failing for such URLs, so the sheet fetch and the ~700 Cloudinary HEAD checks ran again on every
 * search (the HEAD checks now run at build time only). Serving from memory makes searches independent of that lookup. On Cloudflare Workers
 * it also keeps CPU time low (the CSV is not parsed again on every render).
 */
const MEMORY_FRESH_MS = 60_000;
/** A refresh still pending after this long is treated as lost (e.g. cut off by the platform). */
const REFRESH_STUCK_MS = 30_000;
let memory: { at: number; products: Product[] } | null = null;
let refreshing: { at: number; promise: Promise<Product[]> } | null = null;

function refresh(): Promise<Product[]> {
  if (refreshing && Date.now() - refreshing.at < REFRESH_STUCK_MS) return refreshing.promise;
  const entry = {
    at: Date.now(),
    promise: loadProducts()
      .then((products) => {
        memory = { at: Date.now(), products };
        return products;
      })
      .finally(() => {
        if (refreshing === entry) refreshing = null;
      }),
  };
  refreshing = entry;
  return entry.promise;
}

export const getProducts = cache(async (): Promise<Product[]> => {
  if (!memory) return refresh(); // first request in this process: wait (errors propagate)
  if (Date.now() - memory.at > MEMORY_FRESH_MS) {
    const background = refresh().catch((err) => console.error("[products] background refresh failed; keeping the last good data.", err));
    // Keep the refresh alive after the response is sent (Cloudflare Workers otherwise cancel
    // unfinished work). after() needs a request; outside one (generateStaticParams) it throws.
    try {
      after(background);
    } catch {
      // no request scope: the promise still runs in this process
    }
  }
  return memory.products;
});

async function loadProducts(): Promise<Product[]> {
  const url = process.env.PRODUCTS_CSV_URL?.trim();
  if (!url) {
    // In production a missing variable is a configuration error: fail the build (or the
    // background refresh) loudly instead of deploying/caching an empty catalogue.
    if (process.env.NODE_ENV === "production") {
      throw new Error("[products] PRODUCTS_CSV_URL is not set. Add it in the hosting settings (Vercel → Environment Variables / Cloudflare → Variables and Secrets + Build variables) and redeploy.");
    }
    console.warn("[products] PRODUCTS_CSV_URL is not set; showing an empty catalogue (development only).");
    return [];
  }

  // Errors are thrown on purpose: during a background refresh Next.js then keeps
  // serving the last good page instead of caching an empty catalogue.
  let res: Response;
  try {
    res = await fetch(url, { next: { revalidate: PRODUCTS_REVALIDATE_SECONDS, tags: ["products"] } });
  } catch (err) {
    throw new Error(`[products] CSV fetch failed: ${err instanceof Error ? err.message : String(err)}`);
  }
  if (!res.ok) throw new Error(`[products] CSV fetch failed: ${res.status} ${res.statusText}`);

  const text = await res.text();
  // A sign-in page or error page instead of the published CSV (sheet unpublished / wrong link).
  if (/^\s*</.test(text)) throw new Error("[products] CSV URL returned HTML, not CSV. Is the sheet still published as CSV?");

  const { products, warnings } = csvToProducts(text);
  for (const w of warnings) console.warn(`[products] ${w}`);
  if (products.length === 0) throw new Error("[products] CSV has no products; keeping the last good data.");
  // Photos the last build did not find on Cloudinary are dropped → designed placeholder
  // (checked at build time only, see lib/image-check.ts). Then products with a photo first,
  // photo-less last (sheet order inside each group).
  return photosFirst(withExistingImages(products));
}

/**
 * Product for a /products/<slug> URL: by the id at the end of the readable slug (renames keep working),
 * or by an old /products/<code> URL. The page redirects permanently when the slug is not the current one.
 */
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  let key = slug.toLowerCase();
  try {
    key = decodeURIComponent(slug).toLowerCase();
  } catch {
    // malformed %-encoding: use as is
  }
  const exact = products.find((p) => p.urlSlug === key);
  if (exact) return exact;
  const id = idFromUrlSlug(key);
  return (id ? products.find((p) => idFromUrlSlug(p.urlSlug) === id) : undefined) ?? products.find((p) => p.slug === key);
}
