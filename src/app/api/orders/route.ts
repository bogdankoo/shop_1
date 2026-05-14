import { auth } from "@/auth";
import { deliveryFeeDefault } from "@/constants/deliveryOptions";
import {
  createOrder,
  listOrdersForUser,
  parseProductId,
} from "@/lib/orders";
import { getPrisma } from "@/lib/prisma";
import type { CartItem } from "@/types/cartTypes";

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
  city?: string;
  branchOrZip?: string;
  street?: string;
  comment?: string;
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

  if (!firstName || !lastName || !phone) {
    return badRequest("Имя, фамилия и телефон обязательны");
  }
  if (!deliveryId) return badRequest("Выберите способ доставки");
  if (!city) return badRequest("Укажите город");

  const branchOrZip =
    typeof body.branchOrZip === "string" ? body.branchOrZip.trim() : "";
  const street = typeof body.street === "string" ? body.street.trim() : "";
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";

  const shippingSummary = [
    `Город: ${city}`,
    branchOrZip ? `Отделение / индекс / подробности: ${branchOrZip}` : "",
    street ? `Адрес: ${street}` : "",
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

    return Response.json({ ok: true, orderId: order.id });
  } catch (e) {
    console.error("[orders POST]", e);
    return Response.json(
      { error: "Не удалось создать заказ" },
      { status: 500 },
    );
  }
}
