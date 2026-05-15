import type { Metadata } from "next";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Товар · ${slug}`,
    description:
      `Карточка товара в каталоге. Идентификатор страницы: ${slug}.`,
  };
}

export default function ProductSlugLayout({ children }: Props) {
  return children;
}
