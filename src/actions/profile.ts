"use server";

import { auth } from "@/auth";
import { getPrisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function countDigits(s: string): number {
  return s.replace(/\D/g, "").length;
}

export type UpdatePhoneResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * Обновление телефона без SMS: только для вошедшего пользователя.
 */
export async function updateProfilePhone(raw: string): Promise<UpdatePhoneResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "Необходимо войти в аккаунт" };
  }

  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Укажите номер телефона" };
  }

  if (countDigits(trimmed) < 10) {
    return {
      ok: false,
      error: "В номере должно быть не меньше 10 цифр",
    };
  }

  try {
    await getPrisma().user.update({
      where: { id: session.user.id },
      data: { phone: trimmed },
    });
    revalidatePath("/profile");
    revalidatePath("/profile/orders");
    return { ok: true };
  } catch {
    return { ok: false, error: "Не удалось сохранить номер" };
  }
}
