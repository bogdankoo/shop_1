"use client";

import ProductCard from "@/components/product/ProductCard";
import PaginationBar from "@/components/ui/PaginationBar";
import { CATALOG_THEME, type CatalogGender } from "@/config/catalog";
import { useCatalogProducts } from "@/hooks/useCatalogProducts";
import type { Product } from "@/types/productsTypes";
import { useEffect, useRef } from "react";

function CatalogListingInner({ gender }: { gender: CatalogGender }) {
  const {
    products,
    totalCount,
    totalPages,
    page,
    limit,
    setCatalogPage,
    loading,
    error,
    categories,
    euSizes,
    categorySelectValue,
    sizeSelectValue,
    setFacetCategory,
    setFacetSizeEuStr,
    minPrice,
    maxPrice,
    search,
    sortOrder,
    setMinPrice,
    setMaxPrice,
    setSearch,
    setSortOrder,
    debouncedSearch,
    activePriceFilter,
  } = useCatalogProducts({ gender });

  const skipScrollOnMount = useRef(true);
  useEffect(() => {
    if (skipScrollOnMount.current) {
      skipScrollOnMount.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [page, limit]);

  const t = CATALOG_THEME[gender];

  return (
    <main className={t.main}>
      <section className={t.heroSection}>
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className={t.heroTitle}>{t.title}</h1>
          <p className={t.heroSubtitle}>{t.subtitle}</p>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
        <aside className={t.asideSection}>
          <div>
            <label htmlFor={`catalog-category-${gender}`} className={t.asideHeading}>
              Категории
            </label>
            <select
              id={`catalog-category-${gender}`}
              className={`${t.sortSelect} mt-1 w-full min-h-10`}
              value={categorySelectValue}
              onChange={(e) => setFacetCategory(e.target.value)}
            >
              <option value="">Все категории</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`catalog-size-${gender}`} className={t.asideHeading}>
              {t.sizeSectionHeading}
            </label>
            <select
              id={`catalog-size-${gender}`}
              className={`${t.sortSelect} mt-1 w-full min-h-10`}
              value={sizeSelectValue}
              onChange={(e) => setFacetSizeEuStr(e.target.value)}
            >
              <option value="">Любой размер</option>
              {euSizes.map((s) => (
                <option key={s} value={s}>
                  EU {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h3 className={t.asideHeading}>Цена</h3>
            <div className="flex gap-2">
              <div className="relative w-full">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  $
                </span>
                <input
                  className={t.priceInput}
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
                  className={t.priceInput}
                  placeholder="До"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>
          </div>
        </aside>

        <section className="md:col-span-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 mb-4 md:mb-6">
            <p className={t.toolbarCount}>
              Найдено товаров: {loading ? "…" : totalCount}
            </p>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 sm:ml-auto min-w-0">
              <div className="relative flex-1 min-w-0 sm:flex-initial">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <circle cx={11} cy={11} r={8} />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Поиск по товарам..."
                  className="w-full min-w-0 pl-9 pr-8 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-500 sm:w-52 sm:max-w-none"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                  >
                    ×
                  </button>
                ) : null}
              </div>
              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "asc" | "desc" | "default")
                }
                className={t.sortSelect}
              >
                <option value="default">Сортировка</option>
                <option value="asc">Сначала дешёвые</option>
                <option value="desc">Сначала дорогие</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className={t.skeletonGrid}>
              {Array.from({ length: limit }, (_, i) => i + 1).map((item) => (
                <div key={item} className={t.skeletonCard}>
                  <div className={t.skeletonImage} />
                  <div
                    className={`${t.skeletonBar} w-3/4 mb-2 max-w-[75%]`}
                  />
                  <div
                    className={`${t.skeletonBar} w-1/2 max-w-[50%]`}
                  />
                </div>
              ))}
            </div>
          ) : null}

          {error ? (
            <p className="text-red-500 text-sm">Ошибка загрузки товаров</p>
          ) : null}

          {!loading && products.length > 0 ? (
            <div className={t.productGrid}>
              {products.map((p: Product) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : null}

          {!loading && totalCount > 0 ? (
            <PaginationBar
              page={page}
              totalPages={totalPages}
              totalCount={totalCount}
              pageSize={limit}
              onPageChange={setCatalogPage}
              className="mt-8 pt-6 border-t border-gray-200"
            />
          ) : null}

          {!loading &&
          totalCount === 0 &&
          debouncedSearch.trim().length > 0 ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-lg font-semibold text-gray-800">
                Ничего не найдено
              </p>
              <p className="text-sm text-gray-500 mt-1">
                По запросу{" "}
                <span className="font-medium">«{debouncedSearch.trim()}»</span>{" "}
                товаров нет
              </p>
            </div>
          ) : null}

          {!loading &&
          totalCount === 0 &&
          debouncedSearch.trim().length === 0 &&
          activePriceFilter ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-3">💸</p>
              <p className="text-lg font-semibold text-gray-800">
                Нет товаров в этом диапазоне
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Попробуй изменить цену{minPrice ? ` от ${minPrice}` : ""}
                {maxPrice ? ` до ${maxPrice}` : ""} $
              </p>
            </div>
          ) : null}

          {!loading &&
          totalCount === 0 &&
          debouncedSearch.trim().length === 0 &&
          !activePriceFilter ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-3">📦</p>
              <p className="text-lg font-semibold text-gray-800">
                В каталоге пока нет товаров
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Загляни позже или выбери другой раздел
              </p>
            </div>
          ) : null}
        </section>
      </div>

      <section className="bg-black text-white py-8 mt-8 md:py-14 md:mt-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-2">Новая коллекция уже здесь</h2>
          <p className="text-gray-300">
            Стиль, который подчёркивает твою индивидуальность
          </p>
        </div>
      </section>
    </main>
  );
}

export default function CatalogListing({ gender }: { gender: CatalogGender }) {
  return <CatalogListingInner gender={gender} />;
}
