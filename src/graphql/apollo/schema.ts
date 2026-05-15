import type { Prisma, PrismaClient } from "@/generated/prisma/client";
import { ProductGender } from "@/generated/prisma/client";
import { gql } from "graphql-tag";
import { GraphQLError } from "graphql/error";

export const typeDefs = gql`
  enum ProductGender {
    MALE
    FEMALE
  }

  enum ProductSort {
    DEFAULT
    PRICE_ASC
    PRICE_DESC
  }

  type SizeStock {
    size: Int!
    inStock: Boolean!
  }

  type ProductConnection {
    nodes: [Product!]!
    totalCount: Int!
  }

  type Product {
    id: ID!
    title: String!
    price: Float!
    image: String!
    description: String
    material: String
    category: String
    inStock: Boolean
    gender: ProductGender!
    sizes: [SizeStock!]!
  }

  type Query {
    products(
      offset: Int
      limit: Int
      gender: ProductGender
      search: String
      minPrice: Float
      maxPrice: Float
      sort: ProductSort
      category: String
      sizeEu: Int
    ): ProductConnection!
    product(id: ID!): Product
  }

  input SizeStockInput {
    size: Int!
    inStock: Boolean!
  }

  input ProductInput {
    title: String!
    price: Float!
    image: String!
    description: String
    material: String
    category: String
    inStock: Boolean
    gender: ProductGender
    sizes: [SizeStockInput!]
  }

  type Mutation {
    deleteProduct(id: ID!): Boolean
    createProduct(input: ProductInput!): Product!
    updateProduct(id: ID!, input: ProductInput!): Product
  }
`;

type SizeStockInputT = {
  size: number;
  inStock: boolean;
};

type ProductInput = {
  title: string;
  price: number;
  image: string;
  description?: string | null;
  material?: string | null;
  category?: string | null;
  inStock?: boolean | null;
  gender?: "MALE" | "FEMALE" | null;
  sizes?: SizeStockInputT[] | null;
};

export type ShopGraphQLContext = {
  isAdmin: boolean;
};

function requireAdmin(ctx: ShopGraphQLContext) {
  if (!ctx.isAdmin) {
    throw new GraphQLError("Недостаточно прав", {
      extensions: { code: "FORBIDDEN" },
    });
  }
}

function resolveGender(
  value: "MALE" | "FEMALE" | null | undefined,
): ProductGender {
  return value === ProductGender.FEMALE
    ? ProductGender.FEMALE
    : ProductGender.MALE;
}

function serializedSizesStock(
  inputSizes: SizeStockInputT[] | null | undefined,
): string {
  const list = inputSizes ?? [];
  return JSON.stringify(list);
}

const DEFAULT_PRODUCT_LIMIT = 12;
const MAX_PRODUCT_LIMIT = 48;

function normalizeProductsArgs(raw: Record<string, unknown>): {
  offset: number;
  limit: number;
  where: Prisma.ProductWhereInput;
  orderBy: Prisma.ProductOrderByWithRelationInput[];
} {
  const offset = Math.max(0, (raw.offset as number | null | undefined) ?? 0);
  const limitRaw =
    typeof raw.limit === "number" && Number.isFinite(raw.limit)
      ? raw.limit
      : DEFAULT_PRODUCT_LIMIT;
  const limit = Math.min(Math.max(1, limitRaw), MAX_PRODUCT_LIMIT);

  const where: Prisma.ProductWhereInput = {};

  const search =
    typeof raw.search === "string" ? raw.search.trim().slice(0, 120) : "";
  const category =
    typeof raw.category === "string" ? raw.category.trim().slice(0, 48) : "";

  const sizeEuRaw = raw.sizeEu;
  let sizeEu: number | undefined;
  if (
    typeof sizeEuRaw === "number" &&
    Number.isFinite(sizeEuRaw) &&
    Math.floor(sizeEuRaw) === sizeEuRaw
  ) {
    const s = Math.floor(sizeEuRaw);
    if (s >= 28 && s <= 55) sizeEu = s;
  }

  const andParts: Prisma.ProductWhereInput[] = [];

  if (search.length > 0) {
    andParts.push({
      title: { contains: search, mode: "insensitive" },
    });
  }

  if (category.length > 0) {
    andParts.push({
      OR: [
        { category: { contains: category, mode: "insensitive" } },
        {
          AND: [
            { category: "" },
            {
              OR: [
                { title: { contains: category, mode: "insensitive" } },
                { description: { contains: category, mode: "insensitive" } },
                { material: { contains: category, mode: "insensitive" } },
              ],
            },
          ],
        },
      ],
    });
  }

  if (sizeEu !== undefined) {
    /** Поле хранится как JSON-текст; ищем вхождение `"size":<n>,` чтобы не смешать 4 и 41 */
    andParts.push({
      sizesStock: { contains: `"size":${sizeEu},` },
    });
  }

  if (andParts.length > 0) {
    where.AND = andParts;
  }

  const g = raw.gender as string | null | undefined | ProductGender;
  if (g === "FEMALE" || g === ProductGender.FEMALE) {
    where.gender = ProductGender.FEMALE;
  } else if (g === "MALE" || g === ProductGender.MALE) {
    where.gender = ProductGender.MALE;
  }

  const min =
    typeof raw.minPrice === "number" &&
    Number.isFinite(raw.minPrice) &&
    raw.minPrice >= 0
      ? raw.minPrice
      : undefined;
  const max =
    typeof raw.maxPrice === "number" &&
    Number.isFinite(raw.maxPrice) &&
    raw.maxPrice >= 0
      ? raw.maxPrice
      : undefined;
  if (min !== undefined || max !== undefined) {
    const priceBand: Record<string, number> = {};
    if (min !== undefined) priceBand.gte = min;
    if (max !== undefined) priceBand.lte = max;
    where.price = priceBand;
  }

  const sort = raw.sort as string | null | undefined;
  let orderBy: Prisma.ProductOrderByWithRelationInput[];
  if (sort === "PRICE_ASC") {
    orderBy = [{ price: "asc" }, { id: "asc" }];
  } else if (sort === "PRICE_DESC") {
    orderBy = [{ price: "desc" }, { id: "asc" }];
  } else {
    orderBy = [{ id: "asc" }];
  }

  return { offset, limit, where, orderBy };
}

type ProductDbRow = Awaited<
  ReturnType<PrismaClient["product"]["findMany"]>
>[number];

function mapProductsConnectionRows(rows: ProductDbRow[]) {
  return rows.map((p) => ({
    ...p,
    sizes: JSON.parse(p.sizesStock || "[]") as unknown[],
  }));
}

export function buildResolvers(prisma: PrismaClient) {
  return {
    Query: {
      products: async (
        _: unknown,
        args: {
          offset?: number | null;
          limit?: number | null;
          gender?: keyof typeof ProductGender | null;
          search?: string | null;
          minPrice?: number | null;
          maxPrice?: number | null;
          sort?: string | null;
          category?: string | null;
          sizeEu?: number | null;
        },
      ) => {
        const { offset, limit, where, orderBy } = normalizeProductsArgs(
          args as unknown as Record<string, unknown>,
        );

        const [totalCount, products] = await prisma.$transaction([
          prisma.product.count({ where }),
          prisma.product.findMany({
            where,
            orderBy,
            skip: offset,
            take: limit,
          }),
        ]);

        return {
          totalCount,
          nodes: mapProductsConnectionRows(products),
        };
      },
      product: async (_: unknown, { id }: { id: string }) => {
        const p = await prisma.product.findUnique({
          where: { id: Number(id) },
        });
        if (!p) return null;
        const sizes = JSON.parse(p.sizesStock || "[]");
        return { ...p, sizes };
      },
    },
    Mutation: {
      deleteProduct: async (
        _: unknown,
        { id }: { id: string },
        context: ShopGraphQLContext,
      ) => {
        requireAdmin(context);
        try {
          await prisma.product.delete({ where: { id: Number(id) } });
          return true;
        } catch {
          return false;
        }
      },
      createProduct: async (
        _: unknown,
        { input }: { input: ProductInput },
        context: ShopGraphQLContext,
      ) => {
        requireAdmin(context);
        const sizesPayload = serializedSizesStock(input.sizes);
        const categoryRaw =
          typeof input.category === "string" ? input.category.trim() : "";
        const categoryNorm =
          categoryRaw.length > 0 ? categoryRaw.slice(0, 48) : "Обувь";

        const product = await prisma.product.create({
          data: {
            title: input.title,
            price: input.price,
            image: input.image,
            description: input.description ?? "",
            material: input.material ?? "",
            category: categoryNorm,
            inStock: input.inStock ?? true,
            gender: resolveGender(input.gender ?? null),
            sizesStock: sizesPayload,
          },
        });
        return { ...product, sizes: JSON.parse(product.sizesStock || "[]") };
      },
      updateProduct: async (
        _: unknown,
        { id, input }: { id: string; input: ProductInput },
        context: ShopGraphQLContext,
      ) => {
        requireAdmin(context);
        const categoryRaw =
          typeof input.category === "string" ? input.category.trim() : "";
        const categoryNorm =
          categoryRaw.length > 0 ? categoryRaw.slice(0, 48) : "Обувь";

        const product = await prisma.product.update({
          data: {
            title: input.title,
            price: input.price,
            image: input.image,
            description: input.description ?? undefined,
            material: input.material ?? undefined,
            category: categoryNorm,
            inStock: input.inStock ?? undefined,
            gender: resolveGender(input.gender ?? null),
            ...(input.sizes != null
              ? { sizesStock: serializedSizesStock(input.sizes) }
              : {}),
          },
          where: { id: Number(id) },
        });
        return { ...product, sizes: JSON.parse(product.sizesStock || "[]") };
      },
    },
  };
}
