import { NextResponse } from "next/server";

type TelegramOrderBody = {
  id?: string;
  name?: string;
  phone?: string;
  email?: string;
  region?: string;
  city?: string;
  postalIndex?: string;
  branchNumber?: string;
  warehouseFullDescription?: string;
  street?: string;
  building?: string;
  apartment?: string;
  entrance?: string;
  floor?: string;
  comment?: string;
  /** Повна сума замовлення з доставкою */
  totalPrice?: number;
  subtotal?: number;
  deliveryFee?: number;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TelegramOrderBody;

    const {
      id,
      name,
      phone,
      email,
      region,
      city,
      postalIndex,
      branchNumber,
      warehouseFullDescription,
      street,
      building,
      apartment,
      entrance,
      floor,
      comment,
      totalPrice,
      subtotal,
      deliveryFee,
    } = body;

    const text = `
Новая заявка ID: ${id ?? "—"}

Имя и фамилия: ${name ?? "—"}
Телефон: ${phone ?? "—"}
Электронная почта: ${email?.trim() || "не указано"}
Область, район: ${region?.trim() || "не указано"}
Город: ${city ?? "—"}
Нова пошта (пункт): ${warehouseFullDescription?.trim() || "не указано"}
Почтовый индекс: ${postalIndex?.trim() || "не указано"}
Отделение / почтомат №: ${branchNumber?.trim() || "не указано"}
Улица: ${street?.trim() || "не указано"}
Дом, корпус: ${building?.trim() || "не указано"}
Квартира / офис: ${apartment?.trim() || "не указано"}
Подъезд: ${entrance?.trim() || "не указано"}
Этаж: ${floor?.trim() || "не указано"}
Комментарий: ${comment?.trim() || "не указано"}

Товары: ${typeof subtotal === "number" ? `$${subtotal.toFixed(2)}` : "—"}
Доставка: ${typeof deliveryFee === "number" ? `$${deliveryFee.toFixed(2)}` : "—"}

Итого: ${typeof totalPrice === "number" ? `$${totalPrice.toFixed(2)}` : "—"}
`;

    await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text,
        }),
      },
    );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("[telegram] POST error:", error);
    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      },
    );
  }
}
