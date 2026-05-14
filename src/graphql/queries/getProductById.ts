import { gql } from "@apollo/client";

export const GET_PRODUCT_BY_ID = gql`
  query GetProductById($id: ID!) {
    product(id: $id) {
      id
      title
      price
      image
      description
      material
      inStock
      gender
      sizes {
        size
        inStock
      }
    }
  }
`;
