import { auth } from "@/auth";
import { buildResolvers, typeDefs } from "@/graphql/apollo/schema";
import { getPrisma } from "@/lib/prisma";
import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";

export const runtime = "nodejs";

const globalForApollo = globalThis as unknown as {
  apolloNextHandler?: ReturnType<typeof startServerAndCreateNextHandler>;
};

function createHandler() {
  const prisma = getPrisma();
  const server = new ApolloServer({
    typeDefs,
    resolvers: buildResolvers(prisma),
  });
  return startServerAndCreateNextHandler(server, {
    context: async () => {
      const session = await auth();
      return {
        isAdmin: session?.user?.isAdmin ?? false,
      };
    },
  });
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
