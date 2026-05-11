import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { buildResolvers, typeDefs } from "@/graphql/apollo/schema";
import { getPrisma } from "@/lib/prisma";

export const runtime = "nodejs";

const globalForApollo = globalThis as unknown as {
  apolloNextHandler?: ReturnType<typeof startServerAndCreateNextHandler>;
};

function createHandler() {
  const server = new ApolloServer({
    typeDefs,
    resolvers: buildResolvers(getPrisma()),
  });
  return startServerAndCreateNextHandler(server);
}

function getHandler() {
  // In dev, global caches the handler across HMR reloads — schema changes would
  // not apply until process restart without a fresh ApolloServer instance.
  if (process.env.NODE_ENV !== "production") {
    return createHandler();
  }
  if (!globalForApollo.apolloNextHandler) {
    globalForApollo.apolloNextHandler = createHandler();
  }
  return globalForApollo.apolloNextHandler;
}

export async function GET(request: Request) {
  return getHandler()(request);
}

export async function POST(request: Request) {
  return getHandler()(request);
}
