"use server";

import { getPrisma } from "@/lib/prisma";
import { RegisterResult } from "@/types/nextAuthTypes/registrationTypes/regTypes";
import { hash } from "bcryptjs";

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Регистрация: та же нормализация email, что в auth.ts authorize.
 */

export async function registerUser(
  formData: FormData,
): Promise<RegisterResult> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();
  const confirm = String(formData.get("confirmPassword") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!firstName || !lastName) {
    return { ok: false, error: "Имя и фамилия обязательны" };
  }

  const normalizedEmail = normalizeEmail(email);

  if (!phone) {
    return { ok: false, error: "Укажите номер телефона" };
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (digitCount < 10) {
    return {
      ok: false,
      error: "В номере должно быть не меньше 10 цифр",
    };
  }

  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    return { ok: false, error: "Укажите корректный email" };
  }

  if (password.length < 8) {
    return { ok: false, error: "Пароль не короче 8 символов" };
  }

  if (password !== confirm) {
    return { ok: false, error: "Пароли не совпадают" };
  }

  const agreed =
    formData.get("agreed") == "on" || formData.get("agreed") == "true";
  if (!agreed) {
    return {
      ok: false,
      error: "Необходимо согласиться с условиями использования",
    };
  }

  const name = `${firstName} ${lastName}`.trim();
  const passwordHash = await hash(password, 12);

  try {
    await getPrisma().user.create({
      data: {
        email: normalizedEmail,
        name,
        phone,
        passwordHash,
      },
    });
    return { ok: true };
  } catch (e: unknown) {
    // Unique по email — Prisma P2002
    if (
      typeof e === "object" &&
      e !== null &&
      "code" in e &&
      (e as { code: string }).code === "P2002"
    ) {
      return {
        ok: false,
        error: "Пользователь с таким email уже зарегистрирован",
      };
    }
    console.error(e);
    return {
      ok: false,
      error: "Не удалось зарегистрировать пользователя. Попробуйте позже",
    };
  }
}
