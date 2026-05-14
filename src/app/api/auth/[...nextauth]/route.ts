import { handlers } from "@/auth";

/** Auth.js GET session не должен кэшироваться edge/CDN — иначе на Vercel возможны UnknownAction и «битые» редиректы. */
export const dynamic = "force-dynamic";

export const runtime = "nodejs";

export const { GET, POST } = handlers;
