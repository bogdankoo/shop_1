import type { PrismaClient } from "@/generated/prisma/client";

const STATUS_PLACED = "PLACED";

export type CreateOrderLineInput = {
  productId: number | null;
  title: string;
  price: number;
  image: string;
  size: number;
  quantity: number;
};

export type CreateOrderInput = {
  userId: string;
  lines: CreateOrderLineInput[];
  subtotal: number;
  deliveryFee: number;
  deliveryMethodId: string;
  recipientName: string;
  recipientPhone: string;
  recipientEmail: string | null;
  shippingSummary: string;
};

export async function createOrder(
  prisma: PrismaClient,
  input: CreateOrderInput,
) {
  const total = input.subtotal + input.deliveryFee;
  return prisma.order.create({
    data: {
      userId: input.userId,
      status: STATUS_PLACED,
      subtotal: input.subtotal,
      deliveryFee: input.deliveryFee,
      total,
      deliveryMethodId: input.deliveryMethodId,
      recipientName: input.recipientName,
      recipientPhone: input.recipientPhone,
      recipientEmail: input.recipientEmail,
      shippingSummary: input.shippingSummary,
      lines: {
        createMany: {
          data: input.lines.map((l) => ({
            productId: l.productId,
            title: l.title,
            price: l.price,
            image: l.image,
            size: l.size,
            quantity: l.quantity,
          })),
        },
      },
    },
    include: { lines: true },
  });
}

export async function listOrdersForUser(prisma: PrismaClient, userId: string) {
  return prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      lines: {
        orderBy: { title: "asc" },
      },
    },
  });
}

export async function countOrdersForUser(
  prisma: PrismaClient,
  userId: string,
): Promise<number> {
  return prisma.order.count({ where: { userId } });
}

export function parseProductId(productIdRaw: string): number | null {
  const n = Number.parseInt(productIdRaw, 10);
  return Number.isFinite(n) ? n : null;
}
