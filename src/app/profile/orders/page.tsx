import { auth } from "@/auth";
import ProfileOrdersList from "@/components/profile/ProfileOrdersList";
import { deliveryFeeDefault } from "@/constants/deliveryOptions";
import { listOrdersForUser } from "@/lib/orders";
import { ruOrdersPhrase } from "@/lib/orderHistoryUi";
import { getPrisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProfileOrdersPage() {
  const session = await auth();
  const userId = session!.user!.id;

  const prisma = getPrisma();
  const orders = await listOrdersForUser(prisma, userId);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <Link
            href="/profile"
            className="text-sm text-gray-500 hover:text-gray-900 underline-offset-4 hover:underline"
          >
            ← Назад в профиль
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
              Личный кабинет
            </p>
            <h1 className="text-3xl font-bold text-gray-900">
              История заказов
            </h1>
            <p className="text-sm text-gray-500 mt-2">{ruOrdersPhrase(orders.length)}</p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center justify-center text-sm font-medium text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline shrink-0"
          >
            Продолжить покупки
          </Link>
        </div>

        <ProfileOrdersList orders={orders} />

        <p className="text-center text-xs text-gray-400 mt-12">
          Доставка при оформлении по текущему тарифу: $
          {deliveryFeeDefault().toFixed(2)} — как на странице корзины.
        </p>
      </div>
    </main>
  );
}
