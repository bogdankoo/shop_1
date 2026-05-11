import type { Product } from "@/types/productsTypes";

export function useFilters() {
  function filterBySearch(products: Product[], searchText: string): Product[] {
    if (!searchText.trim()) return products;
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchText.toLowerCase()),
    );
  }

  function sortByPrice(
    products: Product[],
    order: "asc" | "desc" = "asc",
  ): Product[] {
    return [...products].sort((a, b) =>
      order === "asc" ? a.price - b.price : b.price - a.price,
    );
  }

  function filterByPrice(
    products: Product[],
    minPrice: number,
    maxPrice: number,
  ): Product[] {
    if (!minPrice && !maxPrice) return products;
    return products.filter((product) => {
      const aboveMin = !minPrice || product.price >= minPrice;
      const belowMax = !maxPrice || product.price <= maxPrice;
      return aboveMin && belowMax;
    });
  }

  return { filterBySearch, sortByPrice, filterByPrice };
}
