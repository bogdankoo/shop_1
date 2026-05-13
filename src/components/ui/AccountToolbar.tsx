"use client";

import LogoutConfirmModal from "@/components/ui/LogoutConfirmModal";
import useCart from "@/hooks/useCart";
import useFavorites from "@/hooks/useFavorites";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

type Props = {
  compact?: boolean;
};

export default function AccountToolbar({ compact }: Props) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const { cart } = useCart();
  const { favorites } = useFavorites();
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  const iconBtn = compact
    ? "relative p-2 rounded-lg hover:bg-black/5 transition touch-manipulation"
    : "relative p-2 rounded-lg hover:bg-gray-100 transition";

  return (
    <div
      className={
        compact
          ? "flex items-center gap-0.5 shrink-0"
          : "flex items-center gap-4 shrink-0"
      }
    >
      <Link
        href="/cart"
        aria-label={`Корзина, позиций: ${cartCount}`}
        className={iconBtn}
      >
        <svg
          className="w-6 h-6 text-gray-900 md:text-gray-700"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M6 6h15l-1.5 9h-13L4 3H2" />
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>

        <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] min-w-4.5 h-4.5 px-0.5 flex items-center justify-center rounded-full md:text-xs md:w-5 md:h-5 md:-top-1 md:-right-1">
          {cartCount}
        </span>
      </Link>

      <Link
        href="/favorites"
        aria-label={`Избранное, позиций: ${favorites.length}`}
        className={iconBtn}
      >
        <svg
          className="w-6 h-6 text-gray-900 md:text-gray-700"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M20.8 4.6c-1.8-1.7-4.6-1.7-6.4 0L12 7l-2.4-2.4c-1.8-1.7-4.6-1.7-6.4 0-1.8 1.8-1.8 4.6 0 6.4L12 21l8.8-9.4c1.8-1.8 1.8-4.6 0-6.4z" />
        </svg>

        <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] min-w-4.5 h-4.5 px-0.5 flex items-center justify-center rounded-full md:text-xs md:w-5 md:h-5 md:-top-1 md:-right-1">
          {favorites.length}
        </span>
      </Link>

      <div className="relative">
        <button
          type="button"
          onClick={() => setProfileOpen((v) => !v)}
          className={`${iconBtn} touch-manipulation`}
          aria-expanded={profileOpen}
          aria-label="Профиль"
        >
          <svg
            className="w-6 h-6 text-gray-900 md:text-gray-700"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-7 8-7s8 3 8 7" />
          </svg>
        </button>

        {profileOpen && (
          <>
            <div
              role="presentation"
              className="fixed inset-0 z-95 md:z-40 bg-black/20 md:bg-transparent"
              onClick={() => setProfileOpen(false)}
            />
            <div className="absolute right-0 top-full mt-1.5 md:mt-2 w-44 md:w-44 bg-white border border-gray-200 rounded-xl shadow-lg z-100 overflow-hidden">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    Профиль
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setLogoutOpen(true);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    Выйти
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                      <polyline points="10 17 15 12 10 7" />
                      <line x1="15" y1="12" x2="3" y2="12" />
                    </svg>
                    Войти
                  </Link>
                  <div className="border-t border-gray-100" />
                  <Link
                    href="/registration"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition"
                  >
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <line x1="19" y1="8" x2="19" y2="14" />
                      <line x1="22" y1="11" x2="16" y2="11" />
                    </svg>
                    Регистрация
                  </Link>
                </>
              )}
            </div>
          </>
        )}
      </div>

      <LogoutConfirmModal
        open={logoutOpen}
        onCloseAction={() => setLogoutOpen(false)}
      />
    </div>
  );
}
