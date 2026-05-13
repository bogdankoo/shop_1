"use client";

import AccountToolbar from "@/components/ui/AccountToolbar";
import HeaderSearchForm from "@/components/ui/HeaderSearchForm";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const searchToggleBtn =
  "relative inline-flex size-(--hdr-btn-h) min-w-(--hdr-btn-h) shrink-0 touch-manipulation items-center justify-center rounded-full border border-gray-900/14 bg-white/90 p-0 shadow-sm transition hover:border-gray-900/22 hover:bg-white box-border";

const searchGlyph =
  "size-[calc(0.52*var(--hdr-btn-h))] shrink-0 text-gray-900 md:text-gray-700";

/** Полоска поиска в хедере только при ширине строго больше 1120px */
const INLINE_SEARCH_MIN_PX = 1121;

export default function ProfileButtons() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!searchOpen) return;
    const id = window.requestAnimationFrame(() =>
      searchInputRef.current?.focus(),
    );
    return () => window.cancelAnimationFrame(id);
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${INLINE_SEARCH_MIN_PX}px)`);
    const onChange = () => {
      if (mq.matches) setSearchOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!searchOpen || !mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [searchOpen, mounted]);

  const closeSearch = () => setSearchOpen(false);

  const expandedOverlay =
    mounted &&
    searchOpen &&
    createPortal(
      <>
        <div
          role="presentation"
          className="fixed inset-0 z-118 bg-black/35 backdrop-blur-[2px] md:bg-black/25"
          onClick={closeSearch}
        />
        <div
          id="header-search-expand"
          role="dialog"
          aria-modal="true"
          aria-label="Поиск по каталогу"
          className="fixed left-3 right-3 z-119 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl sm:left-auto sm:right-4 sm:w-[min(100%,22rem)]"
          style={{
            top: "calc(var(--app-header-shift, 5rem) + 0.35rem)",
          }}
        >
          <HeaderSearchForm
            inputRef={searchInputRef}
            className="relative w-full"
            inputClassName="w-full rounded-xl border border-gray-200 bg-white py-3 pl-3 pr-14 text-base text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-gray-900/25 focus:ring-2 focus:ring-black/10"
            onAfterSubmit={closeSearch}
          />
        </div>
      </>,
      document.body,
    );

  return (
    <div className="relative flex min-w-0 shrink-0 flex-nowrap items-center gap-[calc(0.28rem+0.47rem*var(--hdr-compact-t))]">
      <div className="hidden min-w-0 min-[1121px]:block min-[1121px]:max-w-[20rem] min-[1121px]:shrink-0">
        <HeaderSearchForm
          className="relative min-w-0 w-full max-w-[20rem]"
          inputClassName="w-full min-w-0 rounded-full border border-gray-900/14 bg-white/90 py-0 pl-4 pr-14 text-sm leading-none text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:bg-white focus:border-gray-900/25 focus:ring-2 focus:ring-black/10 box-border h-(--hdr-btn-h) min-h-(--hdr-btn-h) max-h-(--hdr-btn-h)"
        />
      </div>

      <div className="relative shrink-0 block min-[1121px]:hidden">
        <button
          type="button"
          className={searchToggleBtn}
          aria-expanded={searchOpen}
          aria-controls="header-search-expand"
          aria-label={searchOpen ? "Закрыть поиск" : "Открыть поиск"}
          onClick={() => setSearchOpen((o) => !o)}
        >
          <svg
            className={searchGlyph}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>

      {expandedOverlay}

      <AccountToolbar />
    </div>
  );
}
