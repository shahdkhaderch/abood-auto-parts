import BottomBanner from "@/components/BottomBanner";
import CategorySection from "@/components/CategorySection";
import Hero from "@/components/Hero";
import ModelSection from "@/components/ModelSection";
import HomeProducts, { HomeProductsView } from "@/components/HomeProducts";
import SectionTitle from "@/components/SectionTitle";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import WhyChooseUs from "@/components/WhyChooseUs";
import { btnPrimary, tile } from "@/components/ui";
import { getNavData, SHOW_STEP } from "@/lib/filters";
import { getProducts } from "@/lib/products";
import { whatsappLink } from "@/lib/site";
import { Suspense } from "react";

// Static page (built once; see lib/products.ts).
// ?show= (load more) is read in the browser (components/HomeProducts.tsx), so a visit runs no page code.

export default async function Home() {
  const products = await getProducts();
  const { categories, models } = getNavData(products);

  return (
    <main className="min-h-screen bg-page">
      <Hero />

      <CategorySection categories={categories} />
      <ModelSection models={models} />

      <section id="products" aria-labelledby="products-title" className="scroll-mt-24 border-t border-tile-line bg-stage py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionTitle id="products-title" label="Our parts" title="قطع مرسيدس" />

          {products.length > 0 ? (
            // The prerendered HTML has the first batch; the browser then applies ?show=.
            <Suspense fallback={<HomeProductsView products={products} show={SHOW_STEP} />}>
              <HomeProducts products={products} />
            </Suspense>
          ) : (
            <div className={`${tile} p-8 text-center`}>
              <p className="font-bold text-fg">القطع غير متوفرة حالياً على الموقع.</p>
              <p className="mt-1 text-base text-mist-card">تواصل معنا على واتساب وبنساعدك تلاقي القطعة.</p>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-4`}>
                <WhatsAppIcon />
                تواصل واتساب
              </a>
            </div>
          )}
        </div>
      </section>

      <WhyChooseUs />
      <BottomBanner />
    </main>
  );
}
