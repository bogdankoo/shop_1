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
  /** Полная сумма заказа с доставкой */
  totalPrice?: number;
  subtotal?: number;
  deliveryFee?: number;
};

/** Ответ Telegram Bot API на sendMessage (интересуют только ok и текст ошибки для лога). */
type TelegramSendMessageJson = {
  ok?: boolean;
  description?: string;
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

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
    if (!token || !chatId) {
      console.error(
        "[telegram] Отсутствует TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID в окружении",
      );
      return NextResponse.json(
        {
          success: false,
          error: "telegram_config",
        },
        { status: 503 },
      );
    }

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

    const tgRes = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      },
    );

    const rawText = await tgRes.text();
    let tgJson: TelegramSendMessageJson = {};
    try {
      tgJson = JSON.parse(rawText) as TelegramSendMessageJson;
    } catch {
      /* текст не JSON — залогируем как есть ниже */
    }

    const ok = tgRes.ok && tgJson.ok === true;
    if (!ok) {
      const snippet =
        rawText.length > 500 ? `${rawText.slice(0, 500)}…` : rawText;
      console.error(
        "[telegram] Ответ Bot API неуспешен:",
        `http=${tgRes.status}`,
        `api_ok=${String(tgJson.ok)}`,
        `description=${tgJson.description ?? "—"}`,
        `body=${snippet}`,
      );
      return NextResponse.json(
        {
          success: false,
          error: "telegram_send_failed",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("[telegram] POST error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "telegram_internal",
      },
      {
        status: 500,
      },
    );
  }
}
