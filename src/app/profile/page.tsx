import { auth } from "@/auth";
import ProfilePhoneField from "@/components/profile/ProfilePhoneField";
import {
  deliveryFeeDefault,
  resolveDeliveryLabel,
} from "@/constants/deliveryOptions";
import { listOrdersForUser } from "@/lib/orders";
import { getPrisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

function orderStatusLabel(code: string) {
  switch (code.toUpperCase()) {
    case "PLACED":
      return "Принят в обработку";
    case "PAID":
      return "Оплачен";
    case "SHIPPED":
      return "Отправлен";
    case "DELIVERED":
      return "Получен";
    case "CANCELLED":
      return "Отменён";
    default:
      return code;
  }
}

function ruOrdersPhrase(n: number): string {
  const mod100 = Math.abs(n) % 100;
  const mod10 = mod100 % 10;
  if (mod100 > 10 && mod100 < 20) return `${n} заказов`;
  if (mod10 === 1) return `${n} заказ`;
  if (mod10 >= 2 && mod10 <= 4) return `${n} заказа`;
  return `${n} заказов`;
}

export default async function ProfilePage() {
  const session = await auth();
  const userId = session?.user?.id;

  let orders: Awaited<ReturnType<typeof listOrdersForUser>> = [];
  let dbUser: { phone: string | null } | null = null;

  if (userId) {
    const prisma = getPrisma();
    [orders, dbUser] = await Promise.all([
      listOrdersForUser(prisma, userId),
      prisma.user.findUnique({
        where: { id: userId },
        select: { phone: true },
      }),
    ]);
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
              Личный кабинет
            </p>
            <h1 className="text-3xl font-bold text-gray-900">Мои данные</h1>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center justify-center text-sm font-medium text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline"
          >
            Продолжить покупки
          </Link>
        </div>

        <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-10">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Контактные данные
          </h2>
          <dl className="grid grid-cols-1 gap-8 text-sm md:grid-cols-3 md:gap-10 md:items-start">
            <div className="min-w-0 md:border-r md:border-gray-100 md:pr-6">
              <dt className="text-xs font-medium text-gray-400">Имя</dt>
              <dd className="mt-1 text-gray-900 font-medium">
                {session?.user?.name ?? "—"}
              </dd>
            </div>
            <div className="space-y-4 min-w-0 md:border-r md:border-gray-100 md:pr-6">
              <div>
                <dt className="text-xs font-medium text-gray-400">
                  Электронная почта
                </dt>
                <dd className="mt-1 text-gray-900 font-medium break-all">
                  {session?.user?.email ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-400">Телефон</dt>
                <dd className="mt-1 text-gray-900 font-medium tabular-nums">
                  {dbUser?.phone?.trim() ? dbUser.phone.trim() : "—"}{" "}
                  <ProfilePhoneField initialPhone={dbUser?.phone ?? null} />
                </dd>
              </div>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-gray-400">Роль</dt>
              <dd className="mt-1 text-gray-900">
                {session?.user?.isAdmin ? "Администратор" : "Покупатель"}
              </dd>
            </div>
          </dl>

          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs font-medium text-gray-500 mb-3">
              Номер можно изменить без подтверждения по SMS — перед сохранением
              мы спросим, уверены ли вы.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-gray-900">История заказов</h2>
            <p className="text-sm text-gray-400">
              {ruOrdersPhrase(orders.length)}
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <p className="text-5xl mb-4" aria-hidden>
                📭
              </p>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Заказов пока нет
              </h3>
              <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
                После оформления с доставкой «Новая почта», «Укрпочта» и т.д.
                здесь появятся суммы, статусы и состав заказов — только реальные
                данные из базы, без тестовых заглушек.
              </p>
              <Link
                href="/checkout"
                className="inline-block bg-black text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition"
              >
                Оформить заказ
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm"
                >
                  <div className="p-6 md:flex md:flex-wrap md:items-center md:justify-between gap-4 border-b border-gray-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-xs text-gray-400">
                          #{order.id.slice(0, 8)}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 font-medium">
                          {orderStatusLabel(order.status)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Intl.DateTimeFormat("ru-RU", {
                          dateStyle: "long",
                          timeStyle: "short",
                        }).format(order.createdAt)}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0 md:text-right">
                      <p className="text-sm text-gray-500">
                        Итого{" "}
                        {typeof order.total === "number"
                          ? `$${order.total.toFixed(2)}`
                          : "—"}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Товары{" "}
                        {typeof order.subtotal === "number"
                          ? `$${order.subtotal.toFixed(2)}`
                          : "—"}{" "}
                        · доставка{" "}
                        {typeof order.deliveryFee === "number"
                          ? `$${order.deliveryFee.toFixed(2)}`
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="text-sm grid sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs font-medium text-gray-400 mb-1">
                          Способ доставки
                        </p>
                        <p className="text-gray-900 font-medium leading-snug">
                          {resolveDeliveryLabel(order.deliveryMethodId)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-400 mb-1">
                          Получатель
                        </p>
                        <p className="text-gray-900">{order.recipientName}</p>
                        <p className="text-gray-600">{order.recipientPhone}</p>
                        {order.recipientEmail ? (
                          <p className="text-gray-500 text-xs mt-1">
                            {order.recipientEmail}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400 mb-1">
                        Адрес и детали
                      </p>
                      <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                        {order.shippingSummary || "—"}
                      </pre>
                    </div>
                  </div>

                  <div className="bg-gray-50/80 px-6 py-4 border-t border-gray-100">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-3">
                      Состав заказа
                    </p>
                    <ul className="space-y-3">
                      {order.lines.map((line) => (
                        <li
                          key={line.id}
                          className="flex gap-3 text-sm bg-white rounded-xl border border-gray-100 p-3"
                        >
                          <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                            <Image
                              src={line.image}
                              alt={line.title}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 line-clamp-2">
                              {line.title}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              EU {line.size} × {line.quantity} · $
                              {(line.price * line.quantity).toFixed(2)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="text-center text-xs text-gray-400 mt-12">
          Доставка при оформлении по текущему тарифу: $
          {deliveryFeeDefault().toFixed(2)} — как на странице корзины.
        </p>
      </div>
    </main>
  );
}
