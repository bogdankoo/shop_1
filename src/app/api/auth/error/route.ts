import { NextResponse } from "next/server";

/**
 * Раньше к редиректу попадали на /api/auth/error — там Auth.js кидает UnknownAction
 * (этот сегмент не является допустимым action). Отдаём 307 на /login с сохранением query.
 */
export async function GET(request: Request) {
  const reqUrl = new URL(request.url);
  const login = new URL("/login", reqUrl.origin);

  reqUrl.searchParams.forEach((value, key) => {
    login.searchParams.set(key, value);
  });

  if (!login.searchParams.has("error")) {
    login.searchParams.set("error", "BrokenAuthLink");
  }

  return NextResponse.redirect(login, 307);
}
