import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Мужская коллекция",
  description:
    "Мужские кроссовки и спортивная обувь: популярные модели и размеры EU 40–45.",
  openGraph: {
    title: "Мужская коллекция — кроссовки",
    description: "Каталог мужской обуви с фильтрами по категории и размеру.",
  },
};

export default function MaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
