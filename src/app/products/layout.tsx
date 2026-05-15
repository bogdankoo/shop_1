import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Весь каталог",
  description:
    "Все модели кроссовок в одном каталоге: фильтры по категории, размеру EU и цене.",
  openGraph: {
    title: "Весь каталог — спортивная обувь",
    description:
      "Полный ассортимент: мужские и женские модели с фильтрами и пагинацией.",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
