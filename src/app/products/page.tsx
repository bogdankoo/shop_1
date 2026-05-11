import { Suspense } from "react";
import ProductsPageClient from "./ProductsPageClient";

function ProductsPageFallback() {
  return (
    <main className="w-full bg-white text-black">
      <section className="py-16 border-b border-gray-300">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="h-10 w-48 mx-auto rounded bg-gray-200 animate-pulse" />
          <div className="h-5 w-64 mx-auto mt-4 rounded bg-gray-100 animate-pulse" />
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded bg-gray-100 animate-pulse" />
          ))}
        </aside>
        <section className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-gray-50 border border-gray-300 rounded-xl p-4 h-64 animate-pulse"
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
      <ProductsPageClient />
    </Suspense>
  );
}
