// Built once into out/redirects.txt, then renamed to out/_redirects by scripts/finish-export.mjs.
// Cloudflare static assets read _redirects (and never serve it): old product links
// /products/<code> (before 2026-11-21) → the product's current URL, permanently (308).
// Products renamed after a link was shared are not covered (the static site can't match the
// hash at the end of an old readable slug); those links show the 404 page.
import { getProducts } from "@/lib/products";
import { productPath } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const products = await getProducts();
  const lines = products.map((p) => `/products/${p.slug} ${productPath(p)} 308`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
