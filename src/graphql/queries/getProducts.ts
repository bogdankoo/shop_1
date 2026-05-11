import type { ProductsData } from "@/types/productsTypes";
import { gql } from "@apollo/client";
import { client } from "../client";

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      title
      price
      image
      description
      material
      inStock
      sizes {
        size
        inStock
      }
    }
  }
`;

export async function getProducts() {
  const { data } = await client.query<ProductsData>({
    query: GET_PRODUCTS,
    fetchPolicy: "no-cache",
  });

  return data?.products;
}
