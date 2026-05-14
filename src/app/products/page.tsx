import CatalogListing from "@/components/catalog/CatalogListing";
import { CATALOG_THEME } from "@/config/catalog";
import { Suspense } from "react";

function ProductsPageFallback() {
  return (
    <main className={CATALOG_THEME["all"].main}>
      <section className={CATALOG_THEME["all"].heroSection}>
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="h-8 w-40 mx-auto rounded bg-gray-200 animate-pulse md:h-10 md:w-48" />
          <div className="h-4 w-52 mx-auto mt-2 rounded bg-gray-100 animate-pulse md:h-5 md:w-64 md:mt-4" />
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
        <aside className={CATALOG_THEME["all"].asideSection}>
          <div className="flex flex-row gap-2 md:flex-col md:gap-6">
            <div className="h-12 flex-1 rounded bg-gray-100 animate-pulse md:h-24" />
            <div className="h-12 flex-1 rounded bg-gray-100 animate-pulse md:h-24" />
          </div>
          <div className="h-16 rounded bg-gray-100 animate-pulse mt-3 md:mt-0" />
        </aside>
        <section className={CATALOG_THEME["all"].productGrid}>
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="bg-gray-50 border border-gray-300 rounded-lg md:rounded-xl p-2 md:p-4 h-48 sm:h-56 md:h-64 animate-pulse"
            />
          ))}
        </section>
      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageFallback />}>
      <CatalogListing gender="all" />
    </Suspense>
  );
}
