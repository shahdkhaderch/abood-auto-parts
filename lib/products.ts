// The only place the app reads product data from. Use getProducts() / getProductBySlug().
// The site is fully static: the Google Sheet (PRODUCTS_CSV_URL) is read once per build by
// scripts/build-data.mjs (prebuild/predev), which also checks the photos on Cloudinary. Nothing
// here runs on a visit; sheet edits appear after the next build.

import { cache } from "react";
import { csvToProducts, type Product } from "./catalog";
import { withExistingImages } from "./image-check";
import { photosFirst } from "./product-images";
import { idFromUrlSlug } from "./product-url";
import { SHEET_DATA } from "./sheet-data.generated";

export type { Product, PartType } from "./catalog";
export { PART_TYPE_LABELS } from "./catalog";

let loaded: Product[] | null = null;

export const getProducts = cache(async (): Promise<Product[]> => {
  loaded ??= loadProducts();
  return loaded;
});

function loadProducts(): Product[] {
  if (!SHEET_DATA) {
    // A production build without the sheet is a configuration error: fail loudly instead of
    // deploying an empty catalogue.
    if (process.env.NODE_ENV === "production") {
      throw new Error("[products] No sheet data. Set PRODUCTS_CSV_URL (Cloudflare build variables / GitHub secret / .env.local) and build again.");
    }
    console.warn("[products] No sheet data (PRODUCTS_CSV_URL not set, or `npm run data` not run); showing an empty catalogue (development only).");
    return [];
  }
  const { products, warnings } = csvToProducts(SHEET_DATA.csv);
  for (const w of warnings) console.warn(`[products] ${w}`);
  if (products.length === 0) throw new Error("[products] CSV has no products.");
  // Photos the build did not find on Cloudinary are dropped → designed placeholder (lib/image-check.ts).
  // Then products with a photo first, photo-less last (sheet order inside each group).
  return photosFirst(withExistingImages(products, SHEET_DATA.presentPhotos));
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
