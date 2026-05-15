import "dotenv/config";
import { ProductGender } from "../src/generated/prisma/client";
import { getPrisma } from "../src/lib/prisma";

type SizeStock = { size: number; inStock: boolean };

function mensSizes(availability: boolean[]): string {
  const nums = [40, 41, 42, 43, 44, 45];
  return JSON.stringify(
    nums.map((size, i): SizeStock => ({ size, inStock: availability[i] })),
  );
}

function womensSizes(availability: boolean[]): string {
  const nums = [36, 37, 38, 39, 40, 41];
  return JSON.stringify(
    nums.map((size, i): SizeStock => ({ size, inStock: availability[i] })),
  );
}

async function main() {
  await getPrisma().product.deleteMany();

  const allIn = [true, true, true, true, true, true];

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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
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
        sizesStock: mensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.MALE,
      },
      {
        title: "Nike Air Max Verona W",
        price: 124.99,
        image:
          "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Кроссовки для женской коллекции: выразительный Air-блок, мягкая подкладка и посадка под более узкую пятку. Для прогулок и повседневного стиля.",
        material: "Текстильный верх с кожаными накладками",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Adidas Ultraboost 22 W",
        price: 174.99,
        image:
          "https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Женская версия Ultraboost: тот же BOOST, но с более гибким верхом и анатомической шнуровкой под среднюю ширину стопы. Отлично для бега и города.",
        material: "Primeknit с термосварными зонами поддержки",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "New Balance 327 W",
        price: 94.99,
        image:
          "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Ретро-силуэт 327 в женской линейке: низкий профиль, контрастные вставки и лёгкая подошва. Хорошо сочетаются с джинсами и платьями миди.",
        material: "Замша и синтетика",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Puma Cali Sport W",
        price: 99.99,
        image:
          "https://images.pexels.com/photos/786003/pexels-photo-786003.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Чистые линии Cali с платформенной подошвой: визуально удлиняют ногу, при этом остаются устойчивыми. Для урбан-лук и путешествий.",
        material: "Кожа и перфорированные вставки",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Reebok Club C Double Revenge W",
        price: 89.99,
        image:
          "https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Двойная подошва и мягкий кожаный верх в духе 80-х. Универсальная модель на каждый день с акцентом на комфорт стойки на ногах целый день.",
        material: "Натуральная и синтетическая кожа",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Converse Chuck Taylor All Star Move W",
        price: 74.99,
        image:
          "https://images.pexels.com/photos/674268/pexels-photo-674268.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Chuck с лёгкой платформой CX: мягче шаг, чуть больше высоты. Классический силуэт Converse в женской посадке.",
        material: "Парусина, резиновая подошва",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Vans Era Stacked W",
        price: 79.99,
        image:
          "https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Era с увеличенной подошвой: больше амортизации и характерный Vans-стиль. Подходит для скейт-парков и города.",
        material: "Парусина и замша",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Asics Gel-Kayano Lite 3 W",
        price: 154.99,
        image:
          "https://images.pexels.com/photos/5637773/pexels-photo-5637773.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Стабильная дорожная модель с гель-амортизацией для переката с пятки на носок. Разработана с учётом биомеханики женской стопы.",
        material: "Вентилируемый сеточный верх",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Saucony Endorphin Shift 3 W",
        price: 139.99,
        image:
          "https://images.pexels.com/photos/2889454/pexels-photo-2889454.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Мягкий темповый ежедневный тренинг: высокая подошва, плавный перекат Speedroll. Комфорт на длинных пробежках без лишней жёсткости.",
        material: "Облегчённый сеточный верх",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Hoka Clifton 9 W",
        price: 144.99,
        image:
          "https://images.pexels.com/photos/6311612/pexels-photo-6311612.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Девятое поколение Clifton — ещё легче подошва и сохранённый «ковровый» комфорт. Идеально для утренних пробежек и часовых прогулок.",
        material: "Сетка с мягким внутренним бортом",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "Brooks Ghost 15 W",
        price: 129.99,
        image:
          "https://images.pexels.com/photos/967286/pexels-photo-967286.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Нейтральный амортизационный кроссовок для мягкого контакта с асфальтом. Прогнозируемая дорожная геометрия без агрессивного вката.",
        material: "Инженерная сетка 3D Fit Print",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
      {
        title: "On Cloud 5 W",
        price: 149.99,
        image:
          "https://images.pexels.com/photos/1850363/pexels-photo-1850363.jpeg?auto=compress&cs=tinysrgb&w=800",
        description:
          "Швейцарская технология Speedboard® в городском силуэте: отзывчивый шаг и лёгкость для коммьютинга и лёгкого бега.",
        material: "Многослойный сетчатый верх",
        inStock: true,
        sizesStock: womensSizes(allIn),
        category: "Обувь",
        gender: ProductGender.FEMALE,
      },
    ],
  });

  console.log(
    "✅ Загружено 24 товара: 12 мужских (EU 40–45) и 12 женских (EU 36–41)",
  );
}

main().finally(() => getPrisma().$disconnect());
