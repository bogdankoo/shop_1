import { PRODUCTS_PAGE_SIZE } from "@/graphql/queries/getProducts";

/** Согласовано с резолвером `normalizeProductsArgs` (max clamp). */
export const MAX_CATALOG_PAGE_SIZE = 48;

/** Читает `page` и `limit` из query-параметров каталога. */
export function parseCatalogPagination(searchParams: URLSearchParams): {
  page: number;
  limit: number;
} {
  const pageRaw = searchParams.get("page");
  const pageNum = Number.parseInt(pageRaw ?? "1", 10);
  const page = Number.isFinite(pageNum) ? Math.max(1, Math.floor(pageNum)) : 1;

  const limitRaw = searchParams.get("limit");
  const limitNum = Number.parseInt(limitRaw ?? "", 10);
  const fallback = PRODUCTS_PAGE_SIZE;
  const limit =
    Number.isFinite(limitNum) && limitNum >= 1
      ? Math.min(MAX_CATALOG_PAGE_SIZE, Math.floor(limitNum))
      : fallback;

  return { page, limit };
}

/** `cat` и `eu` для фильтров каталога (синхрон с GraphQL category / sizeEu). */
export function parseCatalogFacetParams(searchParams: URLSearchParams): {
  category: string;
  sizeEu: number | undefined;
} {
  const rawCat = searchParams.get("cat");
  let category = "";
  if (rawCat !== null && rawCat !== "") {
    try {
      category = decodeURIComponent(rawCat.replace(/\+/g, " "));
    } catch {
      category = rawCat;
    }
    if (category.length > 120) category = category.slice(0, 120);
  }

  let sizeEu: number | undefined;
  const euRaw = searchParams.get("eu");
  if (euRaw !== null && euRaw !== "") {
    const n = Number.parseInt(euRaw, 10);
    if (Number.isFinite(n) && n >= 28 && n <= 55) sizeEu = n;
  }

  return { category, sizeEu };
}

export function mergeCatalogSearchParams(
  prev: URLSearchParams,
  patch: Record<string, string | null>,
): URLSearchParams {
  const next = new URLSearchParams(prev.toString());
  for (const [k, v] of Object.entries(patch)) {
    if (v == null || v === "") next.delete(k);
    else next.set(k, v);
  }
  return next;
}
