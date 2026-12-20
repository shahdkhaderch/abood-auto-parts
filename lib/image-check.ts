// Drops Cloudinary photos that don't exist, so no broken image is ever shown.
// The sheet lists a file name for (almost) every product, including photos not uploaded yet.
//
// The check runs at build time only (scripts/build-data.mjs → lib/sheet-data.generated.ts):
// a file that the build did not find on Cloudinary shows the placeholder until the next build.

import type { Product } from "./catalog";

/** Products with every photo not in `presentPhotos` (found on Cloudinary at build time) removed from imageFiles. */
export function withExistingImages(products: Product[], presentPhotos: string[]): Product[] {
  const present = new Set(presentPhotos);
  return products.map((p) => (p.imageFiles.every((f) => present.has(f)) ? p : { ...p, imageFiles: p.imageFiles.filter((f) => present.has(f)) }));
}
