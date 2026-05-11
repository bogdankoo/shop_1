import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { buildResolvers, typeDefs } from "@/graphql/apollo/schema";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

const globalForApollo = globalThis as unknown as {
  apolloNextHandler?: ReturnType<typeof startServerAndCreateNextHandler>;
};

function getHandler() {
  if (!globalForApollo.apolloNextHandler) {
    const server = new ApolloServer({
      typeDefs,
      resolvers: buildResolvers(getPrisma()),
    });
    globalForApollo.apolloNextHandler = startServerAndCreateNextHandler(server);
  }
  return globalForApollo.apolloNextHandler;
}

export async function GET(request: Request) {
  return getHandler()(request);
}

export async function POST(request: Request) {
  return getHandler()(request);
}
