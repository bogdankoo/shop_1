import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

function graphqlHttpUri(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GRAPHQL_URL?.trim();
  if (fromEnv) {
    return fromEnv;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/api/graphql`;
  }
  return "http://localhost:3000/api/graphql";
}

export const client = new ApolloClient({
  link: new HttpLink({
    uri: () => graphqlHttpUri(),
  }),
  cache: new InMemoryCache(),
});
