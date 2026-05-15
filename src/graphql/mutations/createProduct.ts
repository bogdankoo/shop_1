import { gql } from "@apollo/client";

export const CREATE_PRODUCT = gql`
  mutation CreateProductMutation($input: ProductInput!) {
    createProduct(input: $input) {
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
`;
