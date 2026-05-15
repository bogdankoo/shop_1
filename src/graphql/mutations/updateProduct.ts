import { gql } from "@apollo/client";

export const UPDATE_PRODUCT = gql`
  mutation UpdateProductMutation($id: ID!, $input: ProductInput!) {
    updateProduct(id: $id, input: $input) {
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
