import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
      <Link href="/about" className="hover:text-black transition">
        О нас
      </Link>
      <Link href="/" className="hover:text-black transition">
        Главная
      </Link>
      <Link href="/male" className="hover:text-black transition">
        Мужчинам
      </Link>
      <Link href="/female" className="hover:text-black transition">
        Женщинам
      </Link>
      <Link href="/products" className="hover:text-black transition">
        Каталог
      </Link>
      <Link href="/admin" className="hover:text-black transition">
        Админ панель
      </Link>
    </nav>
  );
}
