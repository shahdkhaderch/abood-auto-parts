// Drops Cloudinary photos that don't exist, so no broken image is ever shown.
// The sheet lists a file name for (almost) every product, including photos not uploaded yet.
//
// The check runs at build time only (scripts/check-cloudinary-photos.mjs → the generated file):
// the live site never sends requests to Cloudinary to check photos. A file that the sheet lists
// but the build did not find (or a name added to the sheet after the build) shows the placeholder
// until the next build — the weekly GitHub Action or its manual "Run workflow" button.

import type { Product } from "./catalog";
import { CLOUDINARY_CHECK } from "./cloudinary-photos.generated";

const present = CLOUDINARY_CHECK ? new Set(CLOUDINARY_CHECK.present) : null;
let warnedUnchecked = false;

/** Products with every photo that the last build did not find on Cloudinary removed from imageFiles. */
export function withExistingImages(products: Product[]): Product[] {
  if (!present) {
    // Dev/lint without `npm run photos`: keep every listed photo (the client fallback still swaps
    // in the placeholder when one fails to load).
    if (!warnedUnchecked) console.warn("[photos] Cloudinary photos not checked (run `npm run photos`); showing every listed photo.");
    warnedUnchecked = true;
    return products;
  }
  return products.map((p) => (p.imageFiles.every((f) => present.has(f)) ? p : { ...p, imageFiles: p.imageFiles.filter((f) => present.has(f)) }));
}
