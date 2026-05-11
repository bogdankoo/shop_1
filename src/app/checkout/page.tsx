"use client";

import useCart from "@/hooks/useCart";
import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import toast from "react-hot-toast";

const deliveryFee = 9.99;

const deliveryOptions = [
  {
    id: "np-branch",
    label: 'Нова Пошта — відділення',
    hint: 'Вкажіть місто та номер відділення',
  },
  {
    id: "np-courier",
    label: "Нова Пошта — кур'єром",
    hint: 'Адреса доставки на мапі НП',
  },
  {
    id: "np-postomat",
    label: "Нова Пошта — поштомат",
    hint: 'Найближчий постомат або заповнюєте код',
  },
  {
    id: "ukrposhta",
    label: "Укрпошта",
    hint: 'Індекс відділення та повна адреса отримувача',
  },
  {
    id: "meest",
    label: "Meest Пошта",
    hint: 'Пункт видачі Meest або коментар менеджеру',
  },
  {
    id: "samovyviz",
    label: "Самовивіз (Київ)",
    hint: 'Попередньо узгоджуємо час — адреса в повідомленні замовлення',
  },
];

export default function CheckoutPage() {
  const { cart } = useCart();
  const [deliveryId, setDeliveryId] = useState(deliveryOptions[0]?.id ?? "np-branch");

  const itemsTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const grandTotal = itemsTotal + deliveryFee;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast.success(
      "Замовлення оформлено (демо — дані не відправлені на сервер)",
    );
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="bg-white rounded-2xl border border-gray-200 p-12">
            <p className="text-5xl mb-4">📦</p>
            <h1 className="text-xl font-bold text-gray-900 mb-2">
              Кошик порожній
            </h1>
            <p className="text-sm text-gray-500 mb-8">
              Додайте товари перед оформленням замовлення
            </p>
            <Link
              href="/cart"
              className="inline-block bg-black text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition"
            >
              До кошика
            </Link>
            <Link
              href="/products"
              className="mt-4 block text-sm text-gray-400 hover:text-gray-900"
            >
              Продовжити покупки
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      <div className="border-b bg-white border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400">
              Кроки
            </p>
            <p className="text-sm text-gray-600">
              <Link href="/cart" className="hover:text-gray-900 underline-offset-2">
                Кошик
              </Link>
              <span className="mx-2 text-gray-300">/</span>
              <span className="font-semibold text-gray-900">Оформлення</span>
            </p>
          </div>
          <Link
            href="/cart"
            className="text-sm text-gray-500 hover:text-gray-900 whitespace-nowrap"
          >
            ← Назад до кошика
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Оформлення замовлення
        </h1>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Контактні дані
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Як у більшості українських магазинів — для зв&apos;язку щодо
                замовлення
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Ім&apos;я
                  </label>
                  <input
                    name="firstName"
                    required
                    autoComplete="given-name"
                    placeholder="Олексій"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Прізвище
                  </label>
                  <input
                    name="lastName"
                    required
                    autoComplete="family-name"
                    placeholder="Шевченко"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Мобільний телефон
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+38 (0__) ___ __ __"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    E-mail
                  </label>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="example@ukr.net"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Доставка
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Обирають один спосіб — як на Rozetka, Comfy або інших маркетплейсах
              </p>

              <div className="space-y-3 mb-8">
                {deliveryOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                      deliveryId === opt.id
                        ? "border-black bg-gray-50 ring-1 ring-black"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={opt.id}
                      checked={deliveryId === opt.id}
                      onChange={() => setDeliveryId(opt.id)}
                      className="mt-1"
                    />
                    <div className="min-w-0">
                      <span className="font-medium text-gray-900 text-sm block">
                        {opt.label}
                      </span>
                      <span className="text-xs text-gray-500 mt-0.5 block">
                        {opt.hint}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Місто
                  </label>
                  <input
                    name="city"
                    required
                    autoComplete="address-level2"
                    placeholder="Київ / Львів / Одеса…"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Відділення / індекс
                  </label>
                  <input
                    name="branchOrZip"
                    placeholder="НП №42 / індекс 01001…"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Вулиця, будинок (для кур&apos;єра)
                  </label>
                  <input
                    name="street"
                    autoComplete="street-address"
                    placeholder={"просп. Перемоги 10, під'їзд 2"}
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Оплата
              </h2>
              <p className="text-xs text-gray-500 mb-4">
                Платіжний модуль не підключено — типовий варіант «на точці видачі»
              </p>
              <label className="flex cursor-pointer gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <input type="radio" name="payment" defaultChecked />
                <div>
                  <span className="font-medium text-sm text-gray-900">
                    Готівкою або карткою при отриманні
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    Підійде як для служби доставки, так для самовивозу (демо).
                  </p>
                </div>
              </label>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Коментар до замовлення
              </label>
              <textarea
                name="comment"
                rows={3}
                placeholder="Не дзвонити до 17:00, залишаю біля дверей…"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900 resize-none"
              />
            </section>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Ваше замовлення
                </h2>
                <ul className="space-y-3 max-h-64 overflow-y-auto mb-6">
                  {cart.map((item) => (
                    <li
                      key={`${item.id}-${item.size}`}
                      className="flex gap-3 text-sm border-b border-gray-100 pb-3 last:border-0"
                    >
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-900 line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-400">
                          EU {item.size} × {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold shrink-0 text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 text-sm text-gray-600 border-t border-gray-100 pt-4">
                  <div className="flex justify-between">
                    <span>Товарів</span>
                    <span>${itemsTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Доставка (орієнтовно)</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-gray-900 pt-2">
                    <span>Разом</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full bg-black text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition"
                >
                  Підтвердити замовлення
                </button>
                <p className="text-[11px] text-gray-400 text-center mt-3 leading-relaxed">
                  Натискаючи кнопку, ви погоджуєтесь з умовами (демо-сайт без
                  збереження даних і справжньої оплати).
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
