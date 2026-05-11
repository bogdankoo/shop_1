import { gql } from "@apollo/client";

export const DELETE_PRODUCT = gql`
  mutation DeleteProductMutation($id: ID!) {
    deleteProduct(id: $id)
  }
`;
