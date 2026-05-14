"use client";

import AddToCartModal from "@/components/product/AddToCartModal";
import { useShopStore } from "@/store/useShopStore";
import type { CardProduct } from "@/types/productsTypes";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ProductCard({ p }: { p: CardProduct }) {
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const isFavorite = useShopStore(
    (s) =>
      s.sessions[s.activeKey]?.favorites?.some((f) => f.id === p.id) ?? false,
  );

  function handleToggleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    useShopStore.getState().toggleFavorite({
      id: p.id,
      title: p.title,
      price: p.price,
      image: p.image,
      inStock: p.inStock ?? true,
    });
  }

  const sizes = p.sizes ?? [];

  return (
    <>
      <div className="h-full flex flex-col bg-gray-50 border border-gray-300 rounded-lg p-2 shadow-sm hover:border-blue-400 sm:rounded-xl sm:p-4 transition">
        <div className="relative w-full h-32 mb-2 shrink-0 sm:h-48 sm:mb-3">
          <Link
            href={`/products/${p.id}`}
            className="block relative w-full h-full overflow-hidden rounded-md sm:rounded-lg"
          >
            <Image
              key={p.id}
              src={p.image}
              alt={p.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover"
            />
          </Link>
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={
              isFavorite ? "Убрать из избранного" : "Добавить в избранное"
            }
            aria-pressed={isFavorite}
            className={`absolute top-1.5 right-1.5 z-10 sm:top-2 sm:right-2 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-md transition backdrop-blur-sm cursor-pointer hover:scale-105 ${
              isFavorite
                ? "bg-white text-red-500"
                : "bg-white/90 text-gray-500 hover:text-red-400"
            }`}
          >
            {isFavorite ? (
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M20.8 4.6c-1.8-1.7-4.6-1.7-6.4 0L12 7l-2.4-2.4c-1.8-1.7-4.6-1.7-6.4 0-1.8 1.8-1.8 4.6 0 6.4L12 21l8.8-9.4c1.8-1.8 1.8-4.6 0-6.4z" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path d="M20.8 4.6c-1.8-1.7-4.6-1.7-6.4 0L12 7l-2.4-2.4c-1.8-1.7-4.6-1.7-6.4 0-1.8 1.8-1.8 4.6 0 6.4L12 21l8.8-9.4c1.8-1.8 1.8-4.6 0-6.4z" />
              </svg>
            )}
          </button>
        </div>

        <div className="flex flex-col flex-1 min-h-0">
          <Link href={`/products/${p.id}`} className="block">
            <h2 className="font-semibold text-sm leading-snug hover:underline sm:text-lg line-clamp-2">
              {p.title}
            </h2>
            <p className="text-gray-600 mt-0.5 text-xs sm:mt-1 sm:text-base">
              ${p.price}
            </p>
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCartModalOpen(true);
            }}
            className="mt-auto w-full bg-black text-white py-1.5 text-xs rounded-md hover:bg-gray-800 transition cursor-pointer sm:py-2 sm:rounded-lg sm:text-sm"
          >
            В корзину
          </button>
        </div>
      </div>

      <AddToCartModal
        key={cartModalOpen ? `${p.id}-open` : `${p.id}-closed`}
        open={cartModalOpen}
        onCloseAction={() => setCartModalOpen(false)}
        product={{
          id: p.id,
          title: p.title,
          price: p.price,
          image: p.image,
          sizes,
        }}
      />
    </>
  );
}
