import { NavProps } from "@/types/navTypes";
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

  return (
    <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
      {items.map(({ href, label }) => (
        <Link key={href} href={href} className="hover:text-black transition">
          {label}
        </Link>
      ))}
    </nav>
  );
}
