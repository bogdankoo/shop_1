"use client";

import AccountToolbar from "@/components/ui/AccountToolbar";
import HeaderSearchForm from "@/components/ui/HeaderSearchForm";
import Logo from "@/components/ui/Logo";
import Navbar, { MAIN_NAV_LINKS } from "@/components/ui/Navbar";
import ProfileButtons from "@/components/ui/ProfileButtons";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: session } = useSession();

  const visibleNavLinks = useMemo(
    () =>
      MAIN_NAV_LINKS.filter(
        (link) => link.href !== "/admin" || session?.user?.isAdmin === true,
      ),
    [session?.user?.isAdmin],
  );

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent">
      <div className="mx-auto flex w-full max-w-[min(100%,90rem)] px-3 sm:px-4 lg:px-6">
        <div className="flex min-h-13 w-full min-w-0 flex-nowrap items-center justify-between gap-[clamp(0.25rem,calc(0.15rem+1.45vw),0.75rem)] py-[clamp(0.25rem,calc(0.15rem+1.05vw),0.5rem)] sm:min-h-16 md:justify-start md:gap-[calc(0.28rem+0.72rem*var(--hdr-compact-t))]">
          <Logo onNavigate={closeMenu} />

          {/* Десктоп: навигация сжимается/скроллится — блок поиска+иконок не пропадает */}
          <div className="hidden min-h-(--hdr-btn-h) min-w-0 flex-1 items-center md:flex md:gap-[calc(0.28rem+0.7825rem*var(--hdr-compact-t))]">
            <div className="flex min-h-(--hdr-btn-h) min-w-0 flex-1 items-center overflow-x-auto overscroll-x-contain overflow-y-visible [-ms-overflow-style:none] [scrollbar-width:none] md:mr-0 xl:mr-1 [&::-webkit-scrollbar]:hidden touch-pan-x">
              <Navbar links={visibleNavLinks} />
            </div>

            <div className="min-w-0 shrink-0">
              <ProfileButtons />
            </div>
          </div>

          {/* Мобильные: логотип слева, действия справа */}
          <div className="flex shrink-0 items-center gap-[clamp(0.2rem,calc(0.1rem+1.65vw),0.5625rem)] md:hidden">
            <AccountToolbar compact />
            <button
              type="button"
              className="inline-flex size-(--hdr-btn-h) min-w-(--hdr-btn-h) shrink-0 touch-manipulation items-center justify-center rounded-full border border-gray-900/14 bg-white/90 p-0 shadow-sm transition hover:bg-white hover:border-gray-900/22 box-border"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? (
                <svg
                  className="size-[calc(0.48*var(--hdr-btn-h))] shrink-0 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="size-[calc(0.48*var(--hdr-btn-h))] shrink-0 text-gray-900"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Мобильное меню: выезд 700ms; остаётся в DOM для transition при закрытии */}
      <div
        role="presentation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-60 bg-black/40 md:hidden transition-opacity duration-700 ease-out ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      />
      <div
        role="dialog"
        aria-modal={menuOpen}
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 right-0 z-70 w-full max-w-sm bg-white shadow-xl flex flex-col md:hidden border-l border-gray-100 transition-transform duration-700 ease-out motion-reduce:transition-none ${
          menuOpen
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100 bg-gray-50/80 shrink-0">
          <span className="font-semibold text-gray-900">Меню</span>
          <button
            type="button"
            onClick={closeMenu}
            className="p-2 rounded-lg hover:bg-gray-200/80 transition text-gray-600 touch-manipulation"
            aria-label="Закрыть"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-6">
          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Поиск
            </p>
            <HeaderSearchForm
              inputClassName="w-full pl-3 pr-14 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/15"
              onAfterSubmit={closeMenu}
            />
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
              Разделы
            </p>
            <nav className="flex flex-col divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
              {visibleNavLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="px-4 py-3.5 text-sm font-medium text-gray-800 hover:bg-gray-50 active:bg-gray-100 transition"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
