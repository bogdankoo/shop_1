"use client";

import useFavorites from "@/hooks/useFavorites";
import Image from "next/image";
import Link from "next/link";

export default function FavoritesPage() {
  const { favorites, removeFromFavorites, clearFavorites } = useFavorites();
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Избранное</h1>
            <p className="text-sm text-gray-400 mt-1">
              {favorites.length} товара
            </p>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={clearFavorites}
              className="text-sm text-gray-400 hover:text-red-500 transition"
            >
              Очистить всё
            </button>
          )}
        </div>
        {/* Empty state */}
        {favorites.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-20 text-center">
            <p className="text-5xl mb-4">♡</p>
            <p className="text-lg font-semibold text-gray-800">
              Нет избранных товаров
            </p>
            <p className="text-sm text-gray-400 mt-1 mb-6">
              Нажмите ♡ на карточке товара чтобы добавить
            </p>
            <Link
              href="/products"
              className="inline-block bg-black text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition"
            >
              Перейти в каталог
            </Link>
          </div>
        )}
        {/* Grid */}
        {favorites.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {favorites.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-gray-300 transition group"
              >
                {/* Image: кнопка удаления вне Link, чтобы не открывать товар */}
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                  <Link
                    href={`/products/${item.id}`}
                    className="block absolute inset-0"
                  >
                    <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-105">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeFromFavorites(item.id)}
                    aria-label={`Удалить «${item.title}» из избранного`}
                    className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-red-50 transition cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4 text-red-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.8 4.6c-1.8-1.7-4.6-1.7-6.4 0L12 7l-2.4-2.4c-1.8-1.7-4.6-1.7-6.4 0-1.8 1.8-1.8 4.6 0 6.4L12 21l8.8-9.4c1.8-1.8 1.8-4.6 0-6.4z" />
                    </svg>
                  </button>
                  {!item.inStock && (
                    <div className="pointer-events-none absolute bottom-0 inset-x-0 z-1 bg-black/50 text-white text-xs text-center py-1.5">
                      Нет в наличии
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4">
                  <Link href={`/products/${item.id}`}>
                    <h2 className="font-semibold text-gray-900 text-sm hover:underline truncate">
                      {item.title}
                    </h2>
                  </Link>
                  <p className="text-gray-900 font-bold mt-1">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
