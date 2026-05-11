import "dotenv/config";
import { getPrisma } from "../src/lib/prisma";

type SizeStock = { size: number; inStock: boolean };

function sizes(availability: boolean[]): string {
  const nums = [40, 41, 42, 43, 44, 45];
  return JSON.stringify(
    nums.map((size, i): SizeStock => ({ size, inStock: availability[i] })),
  );
}

async function main() {
  await getPrisma().product.deleteMany();

  await getPrisma().product.createMany({
    data: [
      {
        title: "Nike Air Max 270",
        price: 129.99,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop",
        description:
          "Nike Air Max 270 — это воплощение комфорта и современного стиля. Большой Air-блок в пятке обеспечивает непревзойдённую амортизацию при каждом шаге. Идеально подходит для повседневной носки и активного образа жизни.",
        material: "Верх из сетчатого текстиля и синтетических вставок",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Adidas Ultraboost 22",
        price: 179.99,
        image:
          "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop",
        description:
          "Adidas Ultraboost 22 созданы для тех, кто не останавливается. Технология BOOST обеспечивает максимальный возврат энергии, а подошва Continental™ гарантирует сцепление на любых поверхностях.",
        material: "Верх из Primeknit+ с адаптивной поддержкой",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "New Balance 574",
        price: 89.99,
        image:
          "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&auto=format&fit=crop",
        description:
          "New Balance 574 — классика, проверенная временем. Retro-силуэт с обновлёнными материалами и современной подошвой ENCAP. Универсальная модель для города и прогулок.",
        material: "Комбинация замши и сетчатого текстиля",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Puma RS-X3",
        price: 109.99,
        image:
          "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800&auto=format&fit=crop",
        description:
          "Puma RS-X3 — смелый дизайн в стиле chunky sneakers. Многослойная подошва с технологией RS обеспечивает отличную амортизацию, а яркие цветовые блоки делают эту модель настоящим заявлением.",
        material: "Текстиль и синтетические накладки",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Reebok Classic Leather",
        price: 74.99,
        image:
          "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop",
        description:
          "Reebok Classic Leather — иконическая модель с 1983 года. Мягкая кожа верха и мягкая стелька EVA делают эту модель незаменимой для ежедневного использования. Минималистичный дизайн подходит к любому образу.",
        material: "Натуральная кожа высшего качества",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Converse Chuck Taylor All Star",
        price: 64.99,
        image:
          "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=800&auto=format&fit=crop",
        description:
          "Converse Chuck Taylor All Star — культовые кеды, которые носят уже более 100 лет. Лёгкая парусиновая конструкция, резиновый мыс и классическая звезда на щиколотке. Вечная классика для любого стиля.",
        material: "Парусиновый текстиль с резиновой подошвой",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Vans Old Skool",
        price: 69.99,
        image:
          "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop",
        description:
          "Vans Old Skool — первая модель со знаменитой Jazz полосой. Низкий профиль, усиленный носок и классическая подошва Waffle делают их идеальными для скейтбординга и городской жизни.",
        material: "Парусина и замша с фирменной полосой",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Asics Gel-Nimbus 24",
        price: 149.99,
        image:
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&auto=format&fit=crop",
        description:
          "Asics Gel-Nimbus 24 — флагманская беговая модель для длинных дистанций. Двойная система GEL™ в передней и задней части обеспечивает плавную амортизацию, а технология FF BLAST PLUS делает каждый шаг пружинистым.",
        material: "Инженерный трикотаж с бесшовным верхом",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Jordan 1 Retro High OG",
        price: 219.99,
        image:
          "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&auto=format&fit=crop",
        description:
          "Jordan 1 Retro High OG — легенда баскетбола, ставшая иконой уличной моды. Высокий крой обеспечивает поддержку голеностопа, а классический кожаный верх со временем приобретает уникальный вид.",
        material: "Кожа и синтетические материалы премиум класса",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Saucony Ride 15",
        price: 119.99,
        image:
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&auto=format&fit=crop",
        description:
          "Saucony Ride 15 — универсальная беговая модель для тренировок любого уровня. Стек из пены PWRRUN обеспечивает мягкий и отзывчивый бег, а верх FORMFIT адаптируется к форме стопы.",
        material: "Вентилируемый инженерный трикотаж",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Hoka One One Clifton 8",
        price: 134.99,
        image:
          "https://images.unsplash.com/photo-1510771463146-e89e6e86560e?w=800&auto=format&fit=crop",
        description:
          "Hoka One One Clifton 8 — максимальная амортизация в лёгком весе. Обновлённая геометрия подошвы обеспечивает плавное перекатывание, а мягкая EVA-пена делает длинные дистанции комфортными.",
        material: "Лёгкий инженерный трикотаж с сетчатыми вставками",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
      {
        title: "Salomon Speedcross 5",
        price: 139.99,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop",
        description:
          "Salomon Speedcross 5 — созданы для покорения бездорожья. Агрессивные шипы Chevron обеспечивают сцепление на мокрой и рыхлой почве, а система быстрой шнуровки Quicklace позволяет подогнать посадку за секунды.",
        material: "Текстиль с защитным покрытием от влаги",
        inStock: true,
        sizesStock: sizes([true, true, true, true, true, true]),
      },
    ],
  });

  console.log("✅ 12 товаров с размерами успешно добавлено в БД");
}

main().finally(() => getPrisma().$disconnect());
