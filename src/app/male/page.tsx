"use client";

import ProductCard from "@/components/product/ProductCard";
import { GET_PRODUCTS } from "@/graphql/queries/getProducts";
import useDebounce from "@/hooks/useDebounce";
import { useFilters } from "@/hooks/useFilters";
import type { Product, ProductsData } from "@/types/productsTypes";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";

export default function MenPage() {
  const { filterBySearch, filterByPrice, sortByPrice } = useFilters();
  const { data, loading, error } = useQuery<ProductsData>(GET_PRODUCTS, {
    fetchPolicy: "network-only",
  });

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "default">(
    "default",
  );

  const debouncedMinPrice = useDebounce(Number(minPrice), 500);
  const debouncedMaxPrice = useDebounce(Number(maxPrice), 500);
  const debouncedSearch = useDebounce(search, 500);

  const afterSearch = filterBySearch(data?.products ?? [], debouncedSearch);
  const filtered = filterByPrice(
    afterSearch,
    debouncedMinPrice,
    debouncedMaxPrice,
  );
  const sortedProducts =
    sortOrder !== "default" ? sortByPrice(filtered, sortOrder) : filtered;

  return (
    <main className="w-full bg-white text-black">
      {/* HERO */}
      <section className="py-16 border-b border-gray-300">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Мужская коллекция
          </h1>
          <p className="mt-4 text-gray-700">
            Минимализм, стиль и функциональность в каждой детали
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* FILTERS */}
        <aside className="space-y-6 text-black">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Категории</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Футболки
              </p>
              <p className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Джинсы
              </p>
              <p className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Куртки
              </p>
              <p className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Обувь
              </p>
              <p className="text-gray-600 hover:text-gray-900 cursor-pointer">
                Аксессуары
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Размер</h3>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="px-2 py-1 border border-gray-300 text-gray-900 rounded hover:bg-gray-100">
                S
              </span>
              <span className="px-2 py-1 border border-gray-300 text-gray-900 rounded hover:bg-gray-100">
                M
              </span>
              <span className="px-2 py-1 border border-gray-300 text-gray-900 rounded hover:bg-gray-100">
                L
              </span>
              <span className="px-2 py-1 border border-gray-300 text-gray-900 rounded hover:bg-gray-100">
                XL
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Цена</h3>
            <div className="flex gap-2">
              <div className="relative w-full">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  $
                </span>
                <input
                  className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500"
                  placeholder="От"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
              </div>
              <div className="relative w-full">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  $
                </span>
                <input
                  className="w-full bg-white border border-gray-300 text-gray-900 rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500"
                  placeholder="До"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN GRID */}
        <section className="md:col-span-3">
          {/* TOP BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
            <p className="text-sm text-gray-600 shrink-0">
              Показано {filtered.length ?? 0} товаров
            </p>
            <div className="flex items-center gap-3 sm:ml-auto">
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  onChange={(e) => setSearch(e.target.value)}
                  value={search}
                  type="text"
                  placeholder="Поиск по товарам..."
                  className="pl-9 pr-8 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-500 w-52"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                  >
                    ×
                  </button>
                )}
              </div>
              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "asc" | "desc" | "default")
                }
                className="bg-white border border-gray-300 text-gray-900 rounded-lg px-3 py-2 text-sm"
              >
                <option value="default">Сортировка</option>
                <option value="asc">Сначала дешёвые</option>
                <option value="desc">Сначала дорогие</option>
              </select>
            </div>
          </div>

          {/* GRID */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="bg-gray-50 border border-gray-300 rounded-xl p-4 shadow-sm animate-pulse"
                >
                  <div className="h-40 bg-gray-200 rounded-lg mb-3" />
                  <div className="h-3 w-3/4 bg-gray-200 rounded mb-2" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm">Ошибка загрузки товаров</p>
          )}

          {!loading && filtered.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
              {sortedProducts.map((p: Product) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          )}

          {!loading &&
            sortedProducts.length === 0 &&
            debouncedSearch &&
            afterSearch.length === 0 && (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🔍</p>
                <p className="text-lg font-semibold text-gray-800">
                  Ничего не найдено
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  По запросу{" "}
                  <span className="font-medium">«{debouncedSearch}»</span>{" "}
                  товаров нет
                </p>
              </div>
            )}

          {!loading &&
            filtered.length === 0 &&
            afterSearch.length > 0 &&
            (minPrice || maxPrice) && (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">💸</p>
                <p className="text-lg font-semibold text-gray-800">
                  Нет товаров в этом диапазоне
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Попробуй изменить цену{minPrice && ` от ${minPrice}`}
                  {maxPrice && ` до ${maxPrice}`} ₴
                </p>
              </div>
            )}
        </section>
      </div>

      {/* BANNER */}
      <section className="mt-10 py-14 border-t border-gray-300">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Брутальный стиль без лишнего шума
          </h2>
          <p className="text-gray-600 mt-2">
            Только то, что действительно работает
          </p>
        </div>
      </section>
    </main>
  );
}
