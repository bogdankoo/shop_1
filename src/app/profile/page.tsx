import { auth } from "@/auth";
import ProfilePhoneField from "@/components/profile/ProfilePhoneField";
import { ruOrdersPhrase } from "@/lib/orderHistoryUi";
import { countOrdersForUser } from "@/lib/orders";
import { getPrisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await auth();
  const userId = session?.user?.id;

  let dbUser: { phone: string | null } | null = null;
  let orderCount = 0;

  if (userId) {
    const prisma = getPrisma();
    [dbUser, orderCount] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { phone: true },
      }),
      countOrdersForUser(prisma, userId),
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

        <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            История заказов
          </h2>
          <p className="text-sm text-gray-500 mb-6 max-w-xl leading-relaxed">
            Полный список заказов вынесен на отдельную страницу — здесь только
            быстрый переход.
          </p>
          <Link
            href="/profile/orders"
            className="inline-flex items-center justify-center rounded-xl bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-gray-800 transition"
          >
            Открыть историю заказов
            <span className="ml-2 text-white/80 font-normal tabular-nums">
              ({ruOrdersPhrase(orderCount)})
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}
