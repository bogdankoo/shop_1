import { resolveDeliveryLabel } from "@/constants/deliveryOptions";
import type { listOrdersForUser } from "@/lib/orders";
import { orderStatusLabel } from "@/lib/orderHistoryUi";
import Image from "next/image";
import Link from "next/link";

export type ProfileOrderRow = Awaited<
  ReturnType<typeof listOrdersForUser>
>[number];

export default function ProfileOrdersList({
  orders,
}: {
  orders: ProfileOrderRow[];
}) {
  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
        <p className="text-5xl mb-4" aria-hidden>
          📭
        </p>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Заказов пока нет
        </h3>
        <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto leading-relaxed">
          После оформления с доставкой «Новая почта», «Укрпочта» и т.д. здесь
          появятся суммы, статусы и состав заказов.
        </p>
        <Link
          href="/checkout"
          className="inline-block bg-black text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition"
        >
          Оформить заказ
        </Link>
      </div>
    );
  }

  return (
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
                  №{order.id}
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
  );
}
