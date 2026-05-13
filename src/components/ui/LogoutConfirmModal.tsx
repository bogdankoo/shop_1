"use client";

import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Props = {
  open: boolean;
  onCloseAction: () => void;
};

/**
 * Портал на document.body + backdrop-blur, чтобы предыдущий экран оставался
 * «под» размытием (при открытии из текущей страницы без навигации).
 */
export default function LogoutConfirmModal({ open, onCloseAction }: Props) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      setIsMounted(true);
    }, 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseAction();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCloseAction]);

  if (!open || !isMounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/25 backdrop-blur-md"
        aria-label="Отмена"
        onClick={onCloseAction}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
        aria-describedby="logout-desc"
        className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl"
      >
        <h1
          id="logout-title"
          className="text-center text-xl font-bold text-gray-900"
        >
          Выход из аккаунта
        </h1>
        <p id="logout-desc" className="mt-3 text-center text-sm text-gray-600">
          Вы точно хотите выйти?
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row-reverse">
          <button
            type="button"
            className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-medium text-gray-800 transition hover:bg-gray-50"
            onClick={onCloseAction}
          >
            Нет
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl border border-gray-900 bg-gray-900 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
            onClick={() => signOut()}
          >
            Да
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
