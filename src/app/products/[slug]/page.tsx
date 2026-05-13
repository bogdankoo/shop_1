"use client";

import { GET_PRODUCT_BY_ID } from "@/graphql/queries/getProductById";
import useCart from "@/hooks/useCart";
import useFavorites from "@/hooks/useFavorites";
import type { ProductData } from "@/types/productsTypes";
import { useQuery } from "@apollo/client/react";
import Image from "next/image";
import Link from "next/link";
import { use, useState } from "react";
import toast from "react-hot-toast";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const { addToCart } = useCart();
  const { addToFavorites } = useFavorites();

  const { data, loading, error } = useQuery<ProductData>(GET_PRODUCT_BY_ID, {
    variables: { id: slug },
    fetchPolicy: "no-cache",
  });

  if (loading) {
    return (
      <div className="min-h-screen w-full max-w-6xl mx-auto bg-white px-4 py-16 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-gray-200 rounded-2xl h-[500px]" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-6 bg-gray-200 rounded w-1/4" />
            <div className="h-4 bg-gray-200 rounded w-full mt-6" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data?.product) {
    return (
      <div className="min-h-screen w-full max-w-6xl mx-auto bg-white px-4 py-16 text-center">
        <p className="text-2xl font-semibold text-gray-700 mb-4">
          Товар не найден
        </p>
        {error && <p className="text-sm text-red-500 mb-4">{error.message}</p>}
        <p className="text-xs text-gray-400 mb-4">ID: {slug}</p>
        <Link
          href="/products"
          className="text-sm text-gray-500 hover:text-black transition"
        >
          ← Вернуться в каталог
        </Link>
      </div>
    );
  }

  const p = data.product;
  const isAvailable = p.inStock ?? p.sizes.some((s) => s.inStock);

  return (
    <div className="min-h-screen w-full max-w-6xl mx-auto bg-white px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-8 flex gap-2 items-center">
        <Link href="/" className="hover:text-black transition">
          Главная
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-black transition">
          Каталог
        </Link>
        <span>/</span>
        <span className="text-gray-700">{p.title}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Фото */}
        <div className="relative w-full h-[480px] bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
          <Image
            src={p.image}
            alt={p.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Инфо */}
        <div className="flex flex-col">
          {/* Наличие */}
          <span
            className={`self-start text-xs font-semibold px-3 py-1 rounded-full mb-4 ${
              isAvailable
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            }`}
          >
            {isAvailable ? "В наличии" : "Нет в наличии"}
          </span>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{p.title}</h1>

          <p className="text-3xl font-bold text-black mb-6">${p.price}</p>

          {/* Описание */}
          {p.description && (
            <p className="text-gray-600 leading-relaxed text-sm mb-6">
              {p.description}
            </p>
          )}

          {/* Материал */}
          {p.material && (
            <div className="mb-6">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                Материал
              </p>
              <p className="text-gray-800 text-sm">{p.material}</p>
            </div>
          )}

          {/* Размеры */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-gray-400 uppercase tracking-widest">
                Размер (EU)
              </p>
              <button className="text-xs text-gray-400 underline hover:text-black transition">
                Размерная таблица
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {p.sizes.map(({ size, inStock: sizeInStock }) => (
                <button
                  key={size}
                  disabled={!sizeInStock}
                  onClick={() => sizeInStock && setSelectedSize(size)}
                  className={`relative w-14 h-12 rounded-lg border text-sm font-medium transition ${
                    !sizeInStock
                      ? "border-gray-200 text-gray-300 cursor-not-allowed bg-gray-50"
                      : selectedSize === size
                        ? "bg-black text-white border-black"
                        : "bg-white text-gray-700 border-gray-300 hover:border-black"
                  }`}
                >
                  {size}
                  {!sizeInStock && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-8 h-px bg-gray-300 rotate-45 absolute" />
                    </span>
                  )}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="text-xs text-gray-400 mt-2">Выберите размер</p>
            )}
          </div>

          {/* Кнопки */}
          <div className="flex flex-col gap-3">
            <button
              disabled={!isAvailable}
              className={`w-full py-4 rounded-xl font-semibold text-lg transition ${
                isAvailable
                  ? "bg-black text-white hover:bg-gray-800 cursor-pointer"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              onClick={() => {
                if (!selectedSize) {
                  toast.error("Пожалуйста, выберите размер");
                  return;
                }
                addToCart({
                  id: p.id,
                  title: p.title,
                  price: p.price,
                  image: p.image,
                  size: selectedSize,
                });
              }}
            >
              {isAvailable ? "Добавить в корзину" : "Нет в наличии"}
            </button>

            <button
              disabled={!isAvailable}
              onClick={() =>
                addToFavorites({
                  id: p.id,
                  title: p.title,
                  price: p.price,
                  image: p.image,
                  inStock: isAvailable,
                })
              }
              className={`w-full py-4 rounded-xl font-semibold text-lg border transition ${
                isAvailable
                  ? "border-black text-black hover:bg-gray-50 cursor-pointer"
                  : "border-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              В избранное ♡
            </button>
          </div>

          {/* Доп. инфо */}
          <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center text-xs text-gray-500">
            <div>
              <p className="text-lg mb-1">🚚</p>
              <p>Доставка 1–2 дня</p>
            </div>
            <div>
              <p className="text-lg mb-1">🔄</p>
              <p>Возврат 14 дней</p>
            </div>
            <div>
              <p className="text-lg mb-1">✅</p>
              <p>Оригинал</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
