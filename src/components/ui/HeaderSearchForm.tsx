"use client";

import { useRouter } from "next/navigation";
import type { RefObject } from "react";
import { useState } from "react";

type Props = {
  className?: string;
  inputClassName?: string;
  onAfterSubmit?: () => void;
  inputRef?: RefObject<HTMLInputElement | null>;
};

export default function HeaderSearchForm({
  className = "",
  inputClassName = "",
  onAfterSubmit,
  inputRef,
}: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    if (q) {
      router.push(`/products?q=${encodeURIComponent(q)}`);
      onAfterSubmit?.();
    }
  };

  return (
    <form onSubmit={handleSearch} className={`relative ${className}`}>
      <input
        ref={inputRef}
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Поиск..."
        className={inputClassName}
      />
      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
        >
          ×
        </button>
      )}
      <button
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2"
        aria-label="Искать"
      >
        <svg
          className="w-4 h-4 text-gray-400 hover:text-gray-700 transition"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </form>
  );
}
