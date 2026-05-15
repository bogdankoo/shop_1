import type { ProductsData } from "@/types/productsTypes";
import type { TypedDocumentNode } from "@apollo/client";
import { gql } from "@apollo/client";
import { client } from "../client";

/** Размер страницы каталога и админ-списка */
export const PRODUCTS_PAGE_SIZE = 12;

/** Блок «Хиты продаж» на главной — отдельный лимит */
export const FEATURED_PRODUCTS_LIMIT = 4;

export type ProductSortInput = "DEFAULT" | "PRICE_ASC" | "PRICE_DESC";

export type GetProductsVariables = {
  offset: number;
  limit: number;
  gender?: "MALE" | "FEMALE" | null;
  search?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  sort?: ProductSortInput | null;
  category?: string | null;
  sizeEu?: number | null;
};

export const GET_PRODUCTS: TypedDocumentNode<
  ProductsData,
  GetProductsVariables
> = gql`
  query GetProducts(
    $offset: Int!
    $limit: Int!
    $gender: ProductGender
    $search: String
    $minPrice: Float
    $maxPrice: Float
    $sort: ProductSort
    $category: String
    $sizeEu: Int
  ) {
    products(
      offset: $offset
      limit: $limit
      gender: $gender
      search: $search
      minPrice: $minPrice
      maxPrice: $maxPrice
      sort: $sort
      category: $category
      sizeEu: $sizeEu
    ) {
      totalCount
      nodes {
        id
        title
        price
        image
        description
        material
        category
        inStock
        gender
        sizes {
          size
          inStock
        }
      }
    }
  }
`;

export async function getProducts(variables: GetProductsVariables) {
  const { data } = await client.query<ProductsData>({
    query: GET_PRODUCTS,
    variables,
    fetchPolicy: "no-cache",
  });
  return data?.products ?? null;
}
