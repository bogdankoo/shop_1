import type { NavProps } from "@/types/navTypes";
import Link from "next/link";

export const MAIN_NAV_LINKS = [
  { href: "/about", label: "О нас" },
  { href: "/", label: "Главная" },
  { href: "/male", label: "Мужчинам" },
  { href: "/female", label: "Женщинам" },
  { href: "/products", label: "Каталог" },
  { href: "/admin", label: "Админ панель" },
] as const;

export default function Navbar({ links }: NavProps) {
  const items = links ?? MAIN_NAV_LINKS;

  const pill =
    "inline-flex h-(--hdr-btn-h) max-h-(--hdr-btn-h) min-h-(--hdr-btn-h) shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-gray-900/14 bg-white/90 px-[calc(0.3125rem+0.5625rem*var(--hdr-compact-t))] py-0 text-[calc(0.625rem+0.1875rem*var(--hdr-compact-t))] font-medium leading-none text-gray-800 shadow-sm transition box-border hover:bg-white hover:border-gray-900/22 hover:text-gray-950";

  return (
    <nav
      className="flex w-max max-w-none flex-nowrap items-center gap-[calc(0.125rem+0.375rem*var(--hdr-compact-t))] pr-1 md:w-max"
      aria-label="Разделы сайта"
    >
      {items.map(({ href, label }) => (
        <Link key={href} href={href} className={pill}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
