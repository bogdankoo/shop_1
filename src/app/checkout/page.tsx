"use client";

import { deliveryFeeDefault, deliveryOptions } from "@/constants/deliveryOptions";
import useCart from "@/hooks/useCart";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import toast from "react-hot-toast";

const deliveryFee = deliveryFeeDefault();

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { cart, clearCart } = useCart();
  const [deliveryId, setDeliveryId] = useState(deliveryOptions[0]?.id ?? "np-branch");
  const [submitting, setSubmitting] = useState(false);

  const itemsTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const grandTotal = itemsTotal + deliveryFee;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "authenticated" || !session?.user) {
      toast.error("Войдите в аккаунт, чтобы сохранить заказ в истории");
      router.push("/login?callbackUrl=/checkout");
      return;
    }
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      cart: cart.map((i) => ({
        id: i.id,
        title: i.title,
        price: i.price,
        image: i.image,
        size: i.size,
        quantity: i.quantity,
      })),
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      deliveryId,
      city: fd.get("city"),
      branchOrZip: fd.get("branchOrZip"),
      street: fd.get("street"),
      comment: fd.get("comment"),
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        toast.error(
          typeof data.error === "string" ? data.error : "Ошибка оформления заказа",
        );
        setSubmitting(false);
        return;
      }

      clearCart();
      toast.success("Заказ создан — см. профиль");
      router.push("/profile");
    } catch {
      toast.error("Нет связи с сервером");
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="bg-white rounded-2xl border border-gray-200 p-12">
            <p className="text-5xl mb-4">📦</p>
            <h1 className="text-xl font-bold text-gray-900 mb-2">
              Корзина пуста
            </h1>
            <p className="text-sm text-gray-500 mb-8">
              Добавьте товары перед оформлением заказа
            </p>
            <Link
              href="/cart"
              className="inline-block bg-black text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition"
            >
              В корзину
            </Link>
            <Link
              href="/products"
              className="mt-4 block text-sm text-gray-400 hover:text-gray-900"
            >
              Продолжить покупки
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
              Шаги
            </p>
            <p className="text-sm text-gray-600">
              <Link href="/cart" className="hover:text-gray-900 underline-offset-2">
                Корзина
              </Link>
              <span className="mx-2 text-gray-300">/</span>
              <span className="font-semibold text-gray-900">Оформление</span>
            </p>
          </div>
          <Link
            href="/cart"
            className="text-sm text-gray-500 hover:text-gray-900 whitespace-nowrap"
          >
            ← Назад в корзину
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Оформление заказа
        </h1>

        {status === "unauthenticated" ? (
          <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Войдите в аккаунт, чтобы заказ сохранился в истории.{" "}
            <Link
              href="/login?callbackUrl=/checkout"
              className="font-semibold underline underline-offset-2 hover:text-black"
            >
              Войти
            </Link>
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1">
                Контактные данные
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Как в обычных интернет‑магазинах — для связи по заказу
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Имя
                  </label>
                  <input
                    name="firstName"
                    required
                    autoComplete="given-name"
                    placeholder="Алексей"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Фамилия
                  </label>
                  <input
                    name="lastName"
                    required
                    autoComplete="family-name"
                    placeholder="Иванов"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Мобильный телефон
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+7 (999) 000‑00‑00"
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
                    placeholder="you@example.com"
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
                Выберите один способ — как в крупных маркетплейсах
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
                    Город
                  </label>
                  <input
                    name="city"
                    required
                    autoComplete="address-level2"
                    placeholder="Москва / Санкт-Петербург…"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Отделение / индекс
                  </label>
                  <input
                    name="branchOrZip"
                    placeholder="Отделение №42 / индекс 101000…"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Улица, дом (для курьера)
                  </label>
                  <input
                    name="street"
                    autoComplete="street-address"
                    placeholder="пр-т Победы 10, подъезд 2"
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1">Оплата</h2>
              <p className="text-xs text-gray-500 mb-4">
                Платёжный модуль не подключён — типичный вариант «при получении»
              </p>
              <label className="flex cursor-pointer gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <input type="radio" name="payment" defaultChecked />
                <div>
                  <span className="font-medium text-sm text-gray-900">
                    Наличными или картой при получении
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    Подойдёт и для службы доставки, и для самовывоза.
                  </p>
                </div>
              </label>
            </section>

            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
              <label className="block text-xs font-medium text-gray-600 mb-1.5">
                Комментарий к заказу
              </label>
              <textarea
                name="comment"
                rows={3}
                placeholder="Не звонить до 17:00, оставить у двери…"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gray-900 resize-none"
              />
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Ваш заказ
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
                    <span>Товары</span>
                    <span>${itemsTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Доставка (ориентировочно)</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base text-gray-900 pt-2">
                    <span>Итого</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || status !== "authenticated"}
                  className="mt-6 w-full bg-black text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Создание…" : "Подтвердить заказ"}
                </button>
                <p className="text-[11px] text-gray-400 text-center mt-3 leading-relaxed">
                  Оплата на сайте не подключена — заказ сохраняется в личном кабинете
                  как заявка (наличные или карта при получении).
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
