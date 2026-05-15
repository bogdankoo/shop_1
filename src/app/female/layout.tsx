import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Женская коллекция",
  description:
    "Женские кроссовки и спортивная обувь: актуальные модели и размеры EU 36–41.",
  openGraph: {
    title: "Женская коллекция — кроссовки",
    description: "Каталог женской обуви с фильтрами по категории и размеру.",
  },
};

export default function FemaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
