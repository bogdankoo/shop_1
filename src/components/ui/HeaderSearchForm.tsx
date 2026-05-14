"use client";

import useDebounce from "@/hooks/useDebounce";
import { usePathname, useRouter } from "next/navigation";
import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  inputClassName?: string;
  onAfterSubmit?: () => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  /** Совпадает с дебаунсом фильтров в каталоге */
  debounceMs?: number;
};

export default function HeaderSearchForm({
  className = "",
  inputClassName = "",
  onAfterSubmit,
  inputRef,
  debounceMs = 500,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, debounceMs);
  const prevDebouncedRef = useRef<string | null>(null);

  /** Без Enter: после паузы ввод обновляет `/products?q=…` как в каталоге */
  useEffect(() => {
    const q = debounced.trim();
    if (q) {
      router.replace(`/products?q=${encodeURIComponent(q)}`);
    } else if (
      prevDebouncedRef.current !== null &&
      prevDebouncedRef.current.trim() !== "" &&
      pathname === "/products"
    ) {
      router.replace("/products");
    }
    prevDebouncedRef.current = debounced;
  }, [debounced, pathname, router]);

  const navigateWithQuery = (raw: string) => {
    const q = raw.trim();
    if (q) {
      router.replace(`/products?q=${encodeURIComponent(q)}`);
    } else if (pathname === "/products") {
      router.replace("/products");
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateWithQuery(search);
    onAfterSubmit?.();
  };

  return (
    <form onSubmit={handleSearch} className={`relative ${className}`}>
      <input
        ref={inputRef}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Поиск..."
        className={inputClassName}
      />
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-row-reverse items-center gap-2">
        <button
          type="submit"
          className="flex shrink-0 touch-manipulation p-0 text-gray-400 transition hover:text-gray-700"
          aria-label="Искать"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden
          >
            <path d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        {search ? (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="flex shrink-0 touch-manipulation p-0 text-gray-400 transition hover:text-gray-700"
            aria-label="Очистить поле"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        ) : null}
      </div>
    </form>
  );
}
