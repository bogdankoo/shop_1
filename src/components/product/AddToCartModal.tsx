"use client";

import useCart from "@/hooks/useCart";
import { AddToCartModalProps } from "@/types/modalToCartTypes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AddToCartModal({
  open,
  onCloseAction,
  product,
}: AddToCartModalProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseAction();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCloseAction]);

  if (!open) return null;

  const hasSizes = product.sizes.length > 0;

  function handleAdd() {
    if (selectedSize == null) return;
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      size: selectedSize,
    });
    onCloseAction();
  }

  return (
    <div className="fixed inset-0 z-100 flex items-end sm:items-center justify-center sm:p-4">
      <button
        type="button"
        aria-label="Закрыть"
        className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={onCloseAction}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-to-cart-title"
        className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 flex items-start justify-between gap-3 px-6 pt-5 pb-3 border-b border-gray-100 bg-white rounded-t-3xl">
          <h2
            id="add-to-cart-title"
            className="text-lg font-bold text-gray-900"
          >
            Выберите размер
          </h2>
          <button
            type="button"
            onClick={onCloseAction}
            className="p-2 -mr-2 -mt-1 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 flex gap-4">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-100">
            <Image
              src={product.image}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-gray-900 text-sm leading-snug">
              {product.title}
            </p>
            <p className="text-base font-bold text-gray-900 mt-1">
              ${product.price}
            </p>
          </div>
        </div>

        <div className="px-6 pb-6">
          {!hasSizes ? (
            <div className="text-center py-4">
              <p className="text-sm text-gray-600 mb-4">
                Размеры не указаны — откройте карточку товара.
              </p>
              <Link
                href={`/products/${product.id}`}
                onClick={onCloseAction}
                className="inline-block text-sm font-medium text-black underline underline-offset-2"
              >
                Перейти к товару
              </Link>
            </div>
          ) : (
            <>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">
                EU
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {product.sizes.map(({ size, inStock: ok }) => (
                  <button
                    key={size}
                    type="button"
                    disabled={!ok}
                    onClick={() => ok && setSelectedSize(size)}
                    className={`relative min-w-12 h-11 px-3 rounded-lg border text-sm font-medium transition ${
                      !ok
                        ? "border-gray-100 text-gray-300 bg-gray-50 cursor-not-allowed"
                        : selectedSize === size
                          ? "bg-black text-white border-black"
                          : "border-gray-300 text-gray-800 hover:border-gray-900"
                    }`}
                  >
                    {size}
                    {!ok && (
                      <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-8 h-px bg-gray-300 rotate-45" />
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {!product.sizes.some((s) => s.inStock) && (
                <p className="text-sm text-red-600 mb-4">
                  Нет размеров в наличии.
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={
                    selectedSize == null ||
                    !product.sizes.some((s) => s.inStock)
                  }
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm transition ${
                    selectedSize != null && product.sizes.some((s) => s.inStock)
                      ? "bg-black text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Добавить в корзину
                </button>
                <Link
                  href={`/products/${product.id}`}
                  onClick={onCloseAction}
                  className="flex-1 py-3 rounded-xl font-medium text-sm border border-gray-300 text-gray-900 text-center hover:bg-gray-50 transition"
                >
                  На страницу товара
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
