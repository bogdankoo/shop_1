export const CLOTHES_CATEGORY: { male: string[]; female: string[] } = {
  male: ["Футболки", "Джинсы", "Куртки", "Обувь", "Аксессуары"],
  female: ["Платья", "Юбки", "Куртки", "Обувь", "Аксессуары", "Спорт"],
};

/** Сайдбар общего каталога*/
export const PRODUCT_SIDEBAR_CATEGORIES = [
  "Кроссовки",
  "Беговые",
  "Баскетбол",
  "Повседневные",
  "Лимитированные",
];

export type CatalogGender = "MALE" | "FEMALE" | "all";

export type CatalogTheme = {
  main: string;
  heroSection: string;
  heroTitle: string;
  heroSubtitle: string;
  title: string;
  subtitle: string;
  skeletonGrid: string;
  skeletonCard: string;
  skeletonImage: string;
  skeletonBar: string;
  toolbarCount: string;
  asideHeading: string;
  asideSection: string;
  categoryWrap: string;
  categoryItem: string;
  productGrid: string;
  priceInput: string;
  sortSelect: string;
  sizeSectionHeading: string;
  sizeChip: string;
  /** Декоративные фильтры по размеру в сайдбаре */
  sizeLabels: readonly string[];
};

export const CATALOG_THEME: Record<CatalogGender, CatalogTheme> = {
  FEMALE: {
    main: "w-full bg-pink-50 text-black",
    heroSection: "py-16",
    heroTitle: "text-4xl md:text-5xl font-bold text-gray-900",
    heroSubtitle: "mt-4 text-gray-600",
    title: "Женская коллекция",
    subtitle: "Одежда, аксессуары и стиль для каждого дня",

    skeletonGrid:
      "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch",
    skeletonCard: "border rounded-xl p-4 animate-pulse",
    skeletonImage: "h-40 bg-pink-100 rounded-lg mb-3",
    skeletonBar: "h-3 bg-gray-200 rounded",

    toolbarCount: "text-sm text-gray-500 shrink-0",
    asideHeading: "font-semibold mb-3",
    asideSection: "space-y-6",
    categoryWrap: "space-y-2 text-sm text-gray-600",
    categoryItem: "hover:text-gray-900 cursor-pointer",

    productGrid:
      "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch",

    priceInput:
      "w-full border rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500",
    sortSelect: "border border-gray-300 rounded-lg px-3 py-2 text-sm",

    sizeSectionHeading: "Размер",
    sizeChip: "px-2 py-1 border rounded hover:bg-gray-100 cursor-pointer",
    sizeLabels: ["36", "37", "38", "39", "40", "41"],
  },

  MALE: {
    main: "w-full bg-white text-black",
    heroSection: "py-16 border-b border-gray-300",
    heroTitle: "text-4xl md:text-5xl font-bold text-gray-900",
    heroSubtitle: "mt-4 text-gray-600",
    title: "Мужская коллекция",
    subtitle: "Минимализм, стиль и функциональность в каждой детали",

    skeletonGrid:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch",
    skeletonCard:
      "bg-gray-50 border border-gray-300 rounded-xl p-4 shadow-sm animate-pulse",
    skeletonImage: "h-40 bg-gray-200 rounded-lg mb-3",
    skeletonBar: "h-3 bg-gray-200 rounded",

    toolbarCount: "text-sm text-gray-600 shrink-0",
    asideHeading: "font-semibold text-gray-900 mb-3",
    asideSection: "space-y-6 text-black",
    categoryWrap: "space-y-2 text-sm",
    categoryItem: "text-gray-600 hover:text-gray-900 cursor-pointer",

    productGrid:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch",

    priceInput:
      "w-full bg-white border border-gray-300 text-gray-900 rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500",
    sortSelect:
      "bg-white border border-gray-300 text-gray-900 rounded-lg px-3 py-2 text-sm",

    sizeSectionHeading: "Размер (EU)",
    sizeChip:
      "px-2 py-1 border border-gray-300 text-gray-900 rounded hover:bg-gray-100 cursor-pointer",
    sizeLabels: ["40", "41", "42", "43", "44", "45"],
  },

  all: {
    main: "w-full bg-white text-black",
    heroSection: "py-16 border-b border-gray-300",
    heroTitle: "text-4xl md:text-5xl font-bold text-gray-900",
    heroSubtitle: "mt-4 text-gray-600",
    title: "Каталог",
    subtitle: "Все модели в одном месте",

    skeletonGrid:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch",
    skeletonCard:
      "bg-gray-50 border border-gray-300 rounded-xl p-4 shadow-sm animate-pulse",
    skeletonImage: "h-40 bg-gray-200 rounded-lg mb-3",
    skeletonBar: "h-3 bg-gray-200 rounded",

    toolbarCount: "text-sm text-gray-600 shrink-0",
    asideHeading: "font-semibold text-gray-900 mb-3",
    asideSection: "space-y-6 text-black",
    categoryWrap: "space-y-2 text-sm",
    categoryItem: "text-gray-600 hover:text-gray-900 cursor-pointer",

    productGrid:
      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch",

    priceInput:
      "w-full bg-white border border-gray-300 text-gray-900 rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500",
    sortSelect:
      "bg-white border border-gray-300 text-gray-900 rounded-lg px-3 py-2 text-sm",

    sizeSectionHeading: "Размер (EU)",
    sizeChip:
      "px-2 py-1 border border-gray-300 text-gray-900 rounded hover:bg-gray-100 cursor-pointer",
    sizeLabels: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
  },
};
