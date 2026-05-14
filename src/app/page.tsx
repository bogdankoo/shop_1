"use client";

import ProductCard from "@/components/product/ProductCard";
import {
  FEATURED_PRODUCTS_LIMIT,
  type GetProductsVariables,
} from "@/graphql/queries/getProducts";
import {
  fetchProductsList,
  productsListQueryKey,
} from "@/graphql/fetchProductsList";
import type { Product } from "@/types/productsTypes";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

export default function Home() {
  const featuredVars = useMemo<GetProductsVariables>(
    () => ({
      offset: 0,
      limit: FEATURED_PRODUCTS_LIMIT,
      gender: null,
      search: null,
      minPrice: null,
      maxPrice: null,
      sort: null,
      category: null,
      sizeEu: null,
    }),
    [],
  );

  const { data } = useQuery({
    queryKey: productsListQueryKey(featuredVars),
    queryFn: () => fetchProductsList(featuredVars),
  });

  const featured = data?.products?.nodes ?? [];

  return (
    <>
      <section
        className="home-hero relative isolate w-full shrink-0 flex items-center justify-center overflow-hidden bg-neutral-950"
        aria-label="Главный баннер"
      >
        <Image
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&auto=format&fit=crop"
          alt="Кроссовки"
          fill
          sizes="100vw"
          className="pointer-events-none select-none scale-[1.02] object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Shoply
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 mb-8">
            Кроссовки мирового класса — у тебя на ногах
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition text-lg"
          >
            Перейти в каталог
          </Link>
        </div>
      </section>

      {/* КАТЕГОРИИ */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
          Выбери свой стиль
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Men */}
          <Link
            href="/male"
            className="group relative h-72 rounded-2xl overflow-hidden block"
          >
            <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop"
                alt="Мужчинам"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-2xl font-bold mb-3">Мужчинам</span>
              <span className="border border-white px-5 py-2 rounded-lg text-sm hover:bg-white hover:text-black transition">
                Смотреть
              </span>
            </div>
          </Link>

          {/* Women */}
          <Link
            href="/female"
            className="group relative h-72 rounded-2xl overflow-hidden block"
          >
            <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
              <Image
                src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop"
                alt="Женщинам"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-2xl font-bold mb-3">Женщинам</span>
              <span className="border border-white px-5 py-2 rounded-lg text-sm hover:bg-white hover:text-black transition">
                Смотреть
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* НОВИНКИ */}
      {featured.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold text-gray-900">Хиты продаж</h2>
              <Link
                href="/products"
                className="text-sm text-gray-500 hover:text-black transition"
              >
                Все товары →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {featured.map((p: Product) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ПРЕИМУЩЕСТВА */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Почему Shoply
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 border rounded-2xl hover:shadow-md transition">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="font-semibold text-lg mb-2">Быстрая доставка</h3>
            <p className="text-gray-500 text-sm">
              Доставляем по всей Украине за 1–2 рабочих дня
            </p>
          </div>
          <div className="p-8 border rounded-2xl hover:shadow-md transition">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="font-semibold text-lg mb-2">Оригинальные товары</h3>
            <p className="text-gray-500 text-sm">
              Только сертифицированная продукция от официальных поставщиков
            </p>
          </div>
          <div className="p-8 border rounded-2xl hover:shadow-md transition">
            <div className="text-4xl mb-4">🔄</div>
            <h3 className="font-semibold text-lg mb-2">Возврат 14 дней</h3>
            <p className="text-gray-500 text-sm">
              Не подошло — вернём деньги без лишних вопросов
            </p>
          </div>
        </div>
      </section>

      {/* БАННЕР-АКЦИЯ */}
      <section className="bg-black text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">
            Специальное предложение
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Скидка 20% на первый заказ
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Используй промокод{" "}
            <span className="font-bold text-white">SHOPLY20</span> при
            оформлении
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Купить со скидкой
          </Link>
        </div>
      </section>

      {/* ОТЗЫВЫ */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Что говорят покупатели
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Олександр М.",
              text: "Заказывал Nike Air Max — пришли быстро, упакованы отлично. Качество как в оригинальном магазине.",
              rating: 5,
            },
            {
              name: "Катерина В.",
              text: "Очень удобный сайт, нашла нужный размер сразу. Кроссовки Vans пришли за день. Буду заказывать ещё!",
              rating: 5,
            },
            {
              name: "Дмитро К.",
              text: "Взял Jordan 1 — всё чётко, оригинал подтверждён. Доставка быстрая, менеджер помог с выбором.",
              rating: 4,
            },
          ].map((review) => (
            <div
              key={review.name}
              className="p-6 border rounded-2xl hover:shadow-md transition"
            >
              <div className="flex mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < review.rating ? "text-yellow-400" : "text-gray-200"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                «{review.text}»
              </p>
              <p className="font-semibold text-sm text-gray-900">
                {review.name}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
