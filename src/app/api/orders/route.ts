import { auth } from "@/auth";
import { deliveryFeeDefault } from "@/constants/deliveryOptions";
import {
  createOrder,
  listOrdersForUser,
  parseProductId,
} from "@/lib/orders";
import { getPrisma } from "@/lib/prisma";
import type { CartItem } from "@/types/cartTypes";
import { revalidatePath } from "next/cache";

export const runtime = "nodejs";

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

function unauthorized() {
  return Response.json({ error: "Необходим вход в аккаунт" }, { status: 401 });
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return unauthorized();

  const prisma = getPrisma();
  const orders = await listOrdersForUser(prisma, session.user.id);
  return Response.json({ orders });
}

type PostBody = {
  cart?: CartItem[];
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  deliveryId?: string;
  /** Область, район */
  region?: string;
  city?: string;
  /** Почтовый индекс */
  postalIndex?: string;
  /** Номер отделения НП, почтомата и т.п. */
  branchNumber?: string;
  /** Улица (без дома) */
  street?: string;
  /** Дом, корпус */
  building?: string;
  /** Квартира, офис */
  apartment?: string;
  /** Подъезд */
  entrance?: string;
  /** Этаж */
  floor?: string;
  comment?: string;
  /** Полное название отделения / почтомата Новой почты из справочника */
  warehouseFullDescription?: string;
};

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return unauthorized();

  let body: PostBody;
  try {
    body = (await request.json()) as PostBody;
  } catch {
    return badRequest("Некорректный JSON");
  }

  const cart = body.cart;
  if (!Array.isArray(cart) || cart.length === 0) {
    return badRequest("Корзина пуста");
  }

  for (const line of cart) {
    if (
      typeof line?.id !== "string" ||
      typeof line.title !== "string" ||
      typeof line.price !== "number" ||
      typeof line.image !== "string" ||
      typeof line.size !== "number" ||
      typeof line.quantity !== "number"
    ) {
      return badRequest("Некорректные позиции корзины");
    }
    if (line.quantity < 1)
      return badRequest("Количество каждого товара должно быть не меньше 1");
  }

  const firstName =
    typeof body.firstName === "string" ? body.firstName.trim() : "";
  const lastName =
    typeof body.lastName === "string" ? body.lastName.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email =
    typeof body.email === "string" && body.email.trim().length > 0
      ? body.email.trim()
      : null;
  const deliveryId =
    typeof body.deliveryId === "string" && body.deliveryId.trim().length > 0
      ? body.deliveryId.trim()
      : "";
  const city = typeof body.city === "string" ? body.city.trim() : "";
  const region = typeof body.region === "string" ? body.region.trim() : "";
  const postalIndex =
    typeof body.postalIndex === "string" ? body.postalIndex.trim() : "";
  const branchNumber =
    typeof body.branchNumber === "string" ? body.branchNumber.trim() : "";
  const street = typeof body.street === "string" ? body.street.trim() : "";
  const building =
    typeof body.building === "string" ? body.building.trim() : "";
  const apartment =
    typeof body.apartment === "string" ? body.apartment.trim() : "";
  const entrance =
    typeof body.entrance === "string" ? body.entrance.trim() : "";
  const floor = typeof body.floor === "string" ? body.floor.trim() : "";
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";
  const warehouseFullDescription =
    typeof body.warehouseFullDescription === "string"
      ? body.warehouseFullDescription.trim()
      : "";

  if (!firstName || !lastName || !phone) {
    return badRequest("Имя, фамилия и телефон обязательны");
  }
  if (!deliveryId) return badRequest("Выберите способ доставки");
  if (!city && deliveryId !== "samovyviz") {
    return badRequest("Укажите населённый пункт");
  }

  const shippingSummary = [
    region ? `Область, район: ${region}` : "",
    city ? `Город: ${city}` : "",
    warehouseFullDescription
      ? `Нова пошта (пункт): ${warehouseFullDescription}`
      : "",
    postalIndex ? `Почтовый индекс: ${postalIndex}` : "",
    branchNumber ? `Номер отделения / почтомата: ${branchNumber}` : "",
    street ? `Улица: ${street}` : "",
    building ? `Дом, корпус: ${building}` : "",
    apartment ? `Квартира / офис: ${apartment}` : "",
    entrance ? `Подъезд: ${entrance}` : "",
    floor ? `Этаж: ${floor}` : "",
    comment ? `Комментарий: ${comment}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const fee = deliveryFeeDefault();
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const lines = cart.map((i) => ({
    productId: parseProductId(i.id),
    title: i.title,
    price: i.price,
    image: i.image,
    size: i.size,
    quantity: i.quantity,
  }));

  const prisma = getPrisma();

  try {
    const order = await createOrder(prisma, {
      userId: session.user.id,
      lines,
      subtotal,
      deliveryFee: fee,
      deliveryMethodId: deliveryId,
      recipientName: `${firstName} ${lastName}`.trim(),
      recipientPhone: phone,
      recipientEmail: email,
      shippingSummary,
    });

    revalidatePath("/profile");
    revalidatePath("/profile/orders");

    return Response.json({ ok: true, orderId: order.id });
  } catch (e) {
    console.error("[orders POST]", e);
    return Response.json(
      { error: "Не удалось создать заказ" },
      { status: 500 },
    );
  }
}
