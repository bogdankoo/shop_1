"use client";

import useCart from "@/hooks/useCart";
import Image from "next/image";
import Link from "next/link";

const delivery = 9.99;

export default function CartPage() {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart();
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Корзина</h1>
            <p className="text-sm text-gray-400 mt-1">
              Позиций в корзине: {cart.length}
            </p>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-gray-400 hover:text-red-500 transition"
            >
              Очистить корзину
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 p-4 flex gap-4"
              >
                {/* Image */}
                <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-semibold text-gray-900 truncate">
                        {item.title}
                      </h2>
                      <p className="text-sm text-gray-400 mt-0.5">
                        Размер: EU {item.size}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-gray-300 hover:text-red-400 transition shrink-0"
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

                  <div className="flex items-center justify-between mt-auto pt-3">
                    {/* Quantity */}
                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-1">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.quantity - 1)
                        }
                        className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-black transition text-lg"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.size, item.quantity + 1)
                        }
                        className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-black transition text-lg"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <p className="font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Empty state (скрыт пока есть товары) */}
            {cart.length === 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center">
                <p className="text-5xl mb-4">🛒</p>
                <p className="text-lg font-semibold text-gray-800">
                  Корзина пуста
                </p>
                <p className="text-sm text-gray-400 mt-1 mb-6">
                  Добавьте товары из каталога
                </p>
                <Link
                  href="/products"
                  className="inline-block bg-black text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition"
                >
                  Перейти в каталог
                </Link>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Итого</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>
                    Товары ({cart.reduce((s, i) => s + i.quantity, 0)} шт.)
                  </span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Доставка</span>
                  <span>${delivery.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900 text-base">
                  <span>К оплате</span>
                  <span>${(total + delivery).toFixed(2)}</span>
                </div>
              </div>

              {/* Promo */}
              <div className="mt-5 flex gap-2">
                <input
                  type="text"
                  placeholder="Промокод"
                  className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
                />
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition">
                  Применить
                </button>
              </div>

              <Link
                href={cart.length > 0 ? "/checkout" : "#"}
                aria-disabled={cart.length === 0}
                className={`mt-5 block w-full text-center bg-black text-white py-3.5 rounded-xl font-semibold text-sm transition ${
                  cart.length === 0
                    ? "pointer-events-none opacity-40"
                    : "hover:bg-gray-800"
                }`}
              >
                Оформить заказ
              </Link>

              <Link
                href="/products"
                className="mt-3 block text-center text-sm text-gray-400 hover:text-black transition"
              >
                Продолжить покупки
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
