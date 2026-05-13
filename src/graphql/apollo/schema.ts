import type { PrismaClient } from "@/generated/prisma/client";
import { gql } from "graphql-tag";
import { GraphQLError } from "graphql/error";

export const typeDefs = gql`
  type SizeStock {
    size: Int!
    inStock: Boolean!
  }

  type Product {
    id: ID!
    title: String!
    price: Float!
    image: String!
    description: String
    material: String
    inStock: Boolean
    sizes: [SizeStock!]!
  }

  type Query {
    products: [Product!]!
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
    inStock: Boolean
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
  inStock?: boolean | null;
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

function serializedSizesStock(
  inputSizes: SizeStockInputT[] | null | undefined,
): string {
  const list = inputSizes ?? [];
  return JSON.stringify(list);
}

export function buildResolvers(prisma: PrismaClient) {
  return {
    Query: {
      products: async () => {
        const products = await prisma.product.findMany();
        return products.map((p) => ({
          ...p,
          sizes: JSON.parse(p.sizesStock || "[]") as unknown[],
        }));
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
        const product = await prisma.product.create({
          data: {
            title: input.title,
            price: input.price,
            image: input.image,
            description: input.description ?? "",
            material: input.material ?? "",
            inStock: input.inStock ?? true,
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
        const product = await prisma.product.update({
          data: {
            title: input.title,
            price: input.price,
            image: input.image,
            description: input.description ?? undefined,
            material: input.material ?? undefined,
            inStock: input.inStock ?? undefined,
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
