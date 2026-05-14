import { PrismaAdapter } from "@auth/prisma-adapter";
import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { getPrisma } from "./lib/prisma";

const prisma = getPrisma();

export const { handlers, auth, signIn, signOut } = NextAuth({
  /**
   * Обязательно для Next.js: маршрут лежит в `app/api/auth/[...nextauth]`.
   * Иначе при AUTH_URL с лишним pathname (например `/login`) env-подстановка
   * перезапишет basePath → парсинг `/api/auth/session` падает → 400 Bad Request.
   */
  basePath: "/api/auth",

  /** На Vercel за прокси — чтобы корректно понимался хост (редиректы, callbacks). */

  trustHost: true,

  /** Пишет/читает User, Account, Session… в Postgres через Prisma (нужно для OAuth позже). */

  adapter: PrismaAdapter(prisma),

  /** Для Credentials обычно JWT в cookie, а не строка в таблице Session на каждый заход. */

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, //30 days
  },

  /** Куда слать, если Auth.js сам редиректит на «войти». */

  pages: {
    signIn: "/login",
    /** Не /api/auth/error — там UnknownAction при GET; ошибки показываем на /login. */
    error: "/login",
  },

  providers: [
    Credentials({
      id: "credentials",
      name: "Email и пароль",

      // Описание полей (для встроенных страниц Auth);

      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Пароль", type: "password" },
      },

      /**
       * Здесь вся «магия» логина: ты сам решаешь, пускать или нет.
       * null = неверный логин/пароль (без деталей наружу).
       */

      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;
        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }

        const normalized = email.trim().toLowerCase();
        if (!normalized || !password) return null;

        const user = await prisma.user.findUnique({
          where: { email: normalized },
        });

        if (!user?.passwordHash) return null;

        const ok = await compare(password, user.passwordHash);
        if (!ok) return null;

        const isAdmin =
          !!adminEmail &&
          (user.email?.trim().toLowerCase() ?? "") === adminEmail;

        return {
          id: user.id,
          email: user.email ?? undefined,
          name: user.name ?? undefined,
          isAdmin: isAdmin,
        };
      },
    }),
  ],

  callbacks: {
    /**
     * JWT — то, что реально лежит в зашифрованном виде в cookie.
     * Кладём id пользователя в token.sub (стандартное место для «кто это»).
     */

    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.isAdmin = Boolean((user as { isAdmin: boolean }).isAdmin);
      }
      return token;
    },

    /**
     * session — то, что удобно читать в приложении как await auth().
     * Дублируем id в session.user.id (нужно расширить типы TS — см. ниже).
     */

    async session({ session, token }) {
      if (session.user) {
        if (token.sub) session.user.id = token.sub;
        session.user.isAdmin = Boolean(token.isAdmin);
      }
      return session;
    },
  },
});
