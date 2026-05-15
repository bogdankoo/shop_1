export const CLOTHES_CATEGORY: { male: string[]; female: string[] } = {
  male: ["Футболки", "Джинсы", "Куртки", "Обувь", "Аксессуары"],
  female: ["Платья", "Юбки", "Куртки", "Обувь", "Аксессуары", "Спорт"],
};

/** Сайдбар общего каталога*/
export const PRODUCT_SIDEBAR_CATEGORIES = [
  "Обувь",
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
    heroSection: "py-6 md:py-14",
    heroTitle:
      "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900",
    heroSubtitle: "mt-2 text-sm text-gray-600 md:mt-4 md:text-base",
    title: "Женская коллекция",
    subtitle: "Одежда, аксессуары и стиль для каждого дня",

    skeletonGrid:
      "grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 md:grid-cols-3 items-stretch",
    skeletonCard: "border rounded-lg p-2 md:rounded-xl md:p-4 animate-pulse",
    skeletonImage: "h-28 sm:h-36 md:h-40 bg-pink-100 rounded-lg mb-2 md:mb-3",
    skeletonBar: "h-2.5 md:h-3 bg-gray-200 rounded",

    toolbarCount: "text-sm text-gray-500 shrink-0",
    asideHeading: "font-semibold mb-1 text-xs md:mb-3 md:text-base",
    asideSection: "space-y-3 md:space-y-6",
    categoryWrap:
      "flex flex-wrap gap-x-1.5 gap-y-1 text-[11px] leading-snug text-gray-600 md:flex-col md:gap-x-0 md:gap-y-2 md:text-sm",
    categoryItem: "hover:text-gray-900 cursor-pointer break-words",

    productGrid:
      "grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 md:grid-cols-3 items-stretch",

    priceInput:
      "w-full border rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500",
    sortSelect: "border border-gray-300 rounded-lg px-3 py-2 text-sm",

    sizeSectionHeading: "Размер",
    sizeChip:
      "px-1 py-0.5 text-[10px] leading-none border rounded md:px-2 md:py-1 md:text-sm md:leading-normal hover:bg-gray-100 cursor-pointer",
    sizeLabels: ["36", "37", "38", "39", "40", "41"],
  },

  MALE: {
    main: "w-full bg-white text-black",
    heroSection: "py-6 border-b border-gray-300 md:py-16",
    heroTitle:
      "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900",
    heroSubtitle: "mt-2 text-sm text-gray-600 md:mt-4 md:text-base",
    title: "Мужская коллекция",
    subtitle: "Минимализм, стиль и функциональность в каждой детали",

    skeletonGrid:
      "grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch",
    skeletonCard:
      "bg-gray-50 border border-gray-300 rounded-lg p-2 md:rounded-xl md:p-4 shadow-sm animate-pulse",
    skeletonImage: "h-28 sm:h-36 md:h-40 bg-gray-200 rounded-lg mb-2 md:mb-3",
    skeletonBar: "h-2.5 md:h-3 bg-gray-200 rounded",

    toolbarCount: "text-sm text-gray-600 shrink-0",
    asideHeading: "font-semibold text-gray-900 mb-1 text-xs md:mb-3 md:text-base",
    asideSection: "space-y-3 md:space-y-6 text-black",
    categoryWrap:
      "flex flex-wrap gap-x-1.5 gap-y-1 text-[11px] leading-snug md:flex-col md:gap-x-0 md:gap-y-2 md:text-sm",
    categoryItem:
      "text-gray-600 hover:text-gray-900 cursor-pointer break-words",

    productGrid:
      "grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch",

    priceInput:
      "w-full bg-white border border-gray-300 text-gray-900 rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500",
    sortSelect:
      "bg-white border border-gray-300 text-gray-900 rounded-lg px-3 py-2 text-sm",

    sizeSectionHeading: "Размер (EU)",
    sizeChip:
      "px-1 py-0.5 text-[10px] leading-none border border-gray-300 text-gray-900 rounded md:px-2 md:py-1 md:text-sm md:leading-normal hover:bg-gray-100 cursor-pointer",
    sizeLabels: ["40", "41", "42", "43", "44", "45"],
  },

  all: {
    main: "w-full bg-white text-black",
    heroSection: "py-6 border-b border-gray-300 md:py-16",
    heroTitle:
      "text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900",
    heroSubtitle: "mt-2 text-sm text-gray-600 md:mt-4 md:text-base",
    title: "Каталог",
    subtitle: "Все модели в одном месте",

    skeletonGrid:
      "grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch",
    skeletonCard:
      "bg-gray-50 border border-gray-300 rounded-lg p-2 md:rounded-xl md:p-4 shadow-sm animate-pulse",
    skeletonImage: "h-28 sm:h-36 md:h-40 bg-gray-200 rounded-lg mb-2 md:mb-3",
    skeletonBar: "h-2.5 md:h-3 bg-gray-200 rounded",

    toolbarCount: "text-sm text-gray-600 shrink-0",
    asideHeading: "font-semibold text-gray-900 mb-1 text-xs md:mb-3 md:text-base",
    asideSection: "space-y-3 md:space-y-6 text-black",
    categoryWrap:
      "flex flex-wrap gap-x-1.5 gap-y-1 text-[11px] leading-snug md:flex-col md:gap-x-0 md:gap-y-2 md:text-sm",
    categoryItem:
      "text-gray-600 hover:text-gray-900 cursor-pointer break-words",

    productGrid:
      "grid grid-cols-2 gap-2 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch",

    priceInput:
      "w-full bg-white border border-gray-300 text-gray-900 rounded-lg pl-5 pr-2 py-1 text-sm placeholder-gray-500",
    sortSelect:
      "bg-white border border-gray-300 text-gray-900 rounded-lg px-3 py-2 text-sm",

    sizeSectionHeading: "Размер (EU)",
    sizeChip:
      "px-1 py-0.5 text-[10px] leading-none border border-gray-300 text-gray-900 rounded md:px-2 md:py-1 md:text-sm md:leading-normal hover:bg-gray-100 cursor-pointer",
    sizeLabels: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"],
  },
};

/** Отсортированные EU-подписи для селекта размера по разделу каталога. */
export function catalogEuSizesForGender(gender: CatalogGender): string[] {
  if (gender === "all") {
    const uniq = new Set<string>();
    for (const lbl of CATALOG_THEME.MALE.sizeLabels) uniq.add(lbl);
    for (const lbl of CATALOG_THEME.FEMALE.sizeLabels) uniq.add(lbl);
    return Array.from(uniq).sort((a, b) => Number(a) - Number(b));
  }
  return [...CATALOG_THEME[gender].sizeLabels];
}
