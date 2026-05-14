import { client } from "@/graphql/client";
import {
  GET_PRODUCTS,
  type GetProductsVariables,
} from "@/graphql/queries/getProducts";
import type { ProductsData } from "@/types/productsTypes";

/** Корень ключей запросов списков товаров для инвалидации после мутаций в админке. */
export const PRODUCTS_QUERY_ROOT = ["products"] as const;

/**
 * Идентификатор запроса списка: меняется только при смене серверных переменных.
 * Порядок полей стабилен для сравнения ключей.
 */
export function productsListQueryKey(variables: GetProductsVariables) {
  return [
    ...PRODUCTS_QUERY_ROOT,
    "list",
    {
      offset: variables.offset,
      limit: variables.limit,
      gender: variables.gender ?? null,
      search: variables.search ?? null,
      minPrice: variables.minPrice ?? null,
      maxPrice: variables.maxPrice ?? null,
      sort: variables.sort ?? null,
      category: variables.category ?? null,
      sizeEu: variables.sizeEu ?? null,
    },
  ] as const;
}

/** Apollo только как транспорт; кэш списка — TanStack Query. */
export async function fetchProductsList(
  variables: GetProductsVariables,
): Promise<ProductsData> {
  const result = await client.query<ProductsData>({
    query: GET_PRODUCTS,
    variables,
    fetchPolicy: "no-cache",
  });
  const data = result.data;
  if (!data?.products) {
    throw new Error("Не удалось загрузить список товаров");
  }
  return data;
}
