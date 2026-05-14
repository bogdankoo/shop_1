"use client";

import { GUEST_SESSION_KEY, useShopStore } from "@/store/useShopStore";
import { useSession } from "next-auth/react";
import { useEffect, useRef } from "react";

/**
 * Синхронизирует activeKey стора с текущей Next Auth сессией:
 * залогинен → id пользователя, иначе полка гостя.
 */
export default function ShopSessionSync() {
  const { data: session, status } = useSession();
  const setActiveSessionKey = useShopStore((s) => s.setActiveSessionKey);
  const lastKey = useRef<string | null>(null);

  useEffect(() => {
    if (status === "loading") return;

    const nextKey = session?.user?.id ?? GUEST_SESSION_KEY;
    if (lastKey.current === nextKey) return;
    lastKey.current = nextKey;
    setActiveSessionKey(nextKey);
  }, [session?.user?.id, status, setActiveSessionKey]);

  return null;
}
