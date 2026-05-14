import {
  CLOTHES_CATEGORY,
  catalogEuSizesForGender,
  type CatalogGender,
  PRODUCT_SIDEBAR_CATEGORIES,
} from "@/config/catalog";
import {
  PRODUCTS_PAGE_SIZE,
  type ProductSortInput,
  type GetProductsVariables,
} from "@/graphql/queries/getProducts";
import {
  fetchProductsList,
  productsListQueryKey,
} from "@/graphql/fetchProductsList";
import {
  mergeCatalogSearchParams,
  parseCatalogFacetParams,
  parseCatalogPagination,
} from "@/lib/catalogUrl";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useDebounce from "./useDebounce";

type UseCatalogProductsArgs = {
  gender: CatalogGender;
};

function parseOptionalPrice(raw: string): number | undefined {
  const t = raw.trim();
  if (t === "") return undefined;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return undefined;
  return n;
}

export function useCatalogProducts({ gender }: UseCatalogProductsArgs) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchParamsSerialized = searchParams.toString();

  const { page: urlPage, limit: urlLimit } = useMemo(
    () =>
      parseCatalogPagination(
        new URLSearchParams(searchParamsSerialized),
      ),
    [searchParamsSerialized],
  );

  const { category: facetCategory, sizeEu: facetSizeEu } = useMemo(
    () =>
      parseCatalogFacetParams(
        new URLSearchParams(searchParamsSerialized),
      ),
    [searchParamsSerialized],
  );

  const patchSearchParams = useCallback(
    (patch: Record<string, string | null>) => {
      const next = mergeCatalogSearchParams(
        new URLSearchParams(searchParamsSerialized),
        patch,
      );
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParamsSerialized],
  );

  /** Добавляем `page` и `limit` в адресную строку, если их ещё нет. */
  useEffect(() => {
    const hasPage = searchParams.has("page");
    const hasLimit = searchParams.has("limit");
    if (hasPage && hasLimit) return;

    patchSearchParams({
      page: hasPage ? searchParams.get("page")! : "1",
      limit: hasLimit ? searchParams.get("limit")! : String(PRODUCTS_PAGE_SIZE),
    });
  }, [patchSearchParams, searchParams]);

  const urlQ = gender === "all" ? (searchParams.get("q") ?? "") : "";

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [search, setSearch] = useState(
    () => (gender === "all" ? (searchParams.get("q") ?? "") : ""),
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "default">(
    "default",
  );

  const debouncedMinStr = useDebounce(minPrice, 500);
  const debouncedMaxStr = useDebounce(maxPrice, 500);
  const debouncedSearch = useDebounce(search, 500);

  /** Синхронизация поисковой строки с `?q=` (общий каталог). */
  useEffect(() => {
    if (gender !== "all") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync search box with router `?q=`
    setSearch(urlQ);
  }, [gender, urlQ]);

  const minPriceArg = parseOptionalPrice(debouncedMinStr);
  const maxPriceArg = parseOptionalPrice(debouncedMaxStr);

  const sortGql: ProductSortInput | null = useMemo(() => {
    if (sortOrder === "asc") return "PRICE_ASC";
    if (sortOrder === "desc") return "PRICE_DESC";
    return null;
  }, [sortOrder]);

  /** Сброс `page` при смене фильтров. */
  const filterSig = `${gender}|${debouncedSearch}|${debouncedMinStr}|${debouncedMaxStr}|${sortOrder}|${urlQ}|${facetCategory}|${facetSizeEu ?? ""}`;
  const prevFilterSig = useRef<string | null>(null);
  useEffect(() => {
    if (prevFilterSig.current === null) {
      prevFilterSig.current = filterSig;
      return;
    }
    if (prevFilterSig.current === filterSig) return;
    prevFilterSig.current = filterSig;
    if (urlPage <= 1) return;
    patchSearchParams({ page: "1" });
  }, [filterSig, patchSearchParams, urlPage]);

  const graphqlCategory =
    facetCategory.trim().slice(0, 48).length > 0
      ? facetCategory.trim().slice(0, 48)
      : null;

  const variables: GetProductsVariables = useMemo(() => {
    const base: GetProductsVariables = {
      offset: (urlPage - 1) * urlLimit,
      limit: urlLimit,
      search: debouncedSearch.trim().length ? debouncedSearch.trim() : null,
      minPrice: minPriceArg ?? null,
      maxPrice: maxPriceArg ?? null,
      sort: sortGql,
      category: graphqlCategory,
      sizeEu: facetSizeEu ?? null,
    };

    if (gender === "all") return { ...base, gender: null };
    return { ...base, gender };
  }, [
    urlPage,
    urlLimit,
    gender,
    debouncedSearch,
    minPriceArg,
    maxPriceArg,
    sortGql,
    graphqlCategory,
    facetSizeEu,
  ]);

  const catalogQueryKey = productsListQueryKey(variables);
  const { data, isPending, error } = useQuery({
    queryKey: catalogQueryKey,
    queryFn: () => fetchProductsList(variables),
  });

  const totalCount = data?.products.totalCount ?? 0;
  const nodes = data?.products.nodes ?? [];
  const totalPages =
    totalCount === 0 ? 1 : Math.ceil(totalCount / urlLimit);

  useEffect(() => {
    if (!data?.products) return;
    if (urlPage <= totalPages) return;
    patchSearchParams({ page: String(totalPages), limit: String(urlLimit) });
  }, [data, urlPage, totalPages, urlLimit, patchSearchParams]);

  const setCatalogPage = useCallback(
    (nextPage: number) => {
      const p = Math.max(1, Math.floor(nextPage));
      patchSearchParams({ page: String(p), limit: String(urlLimit) });
    },
    [patchSearchParams, urlLimit],
  );

  const categories = useMemo(() => {
    if (gender === "all") return PRODUCT_SIDEBAR_CATEGORIES;
    if (gender === "FEMALE") return CLOTHES_CATEGORY.female;
    return CLOTHES_CATEGORY.male;
  }, [gender]);

  const euSizes = useMemo(() => catalogEuSizesForGender(gender), [gender]);

  const setFacetCategory = useCallback(
    (value: string) => {
      patchSearchParams({
        cat: value.trim() !== "" ? encodeURIComponent(value.trim()) : null,
        page: "1",
      });
    },
    [patchSearchParams],
  );

  const setFacetSizeEuStr = useCallback(
    (value: string) => {
      const v = value.trim();
      patchSearchParams({
        eu: v !== "" ? v : null,
        page: "1",
      });
    },
    [patchSearchParams],
  );

  const categorySelectValue =
    facetCategory.trim() !== "" &&
    categories.some((c) => c === facetCategory.trim())
      ? facetCategory.trim()
      : "";

  const sizeSelectValue =
    facetSizeEu !== undefined &&
    euSizes.includes(String(facetSizeEu))
      ? String(facetSizeEu)
      : "";

  const activePriceFilter =
    minPriceArg !== undefined || maxPriceArg !== undefined;

  return {
    loading: isPending,
    error:
      error instanceof Error
        ? error
        : error
          ? new Error(String(error))
          : undefined,
    categories,
    euSizes,
    facetCategory,
    facetSizeEu,
    categorySelectValue,
    sizeSelectValue,
    setFacetCategory,
    setFacetSizeEuStr,
    products: nodes,
    totalCount,
    totalPages,
    page: urlPage,
    limit: urlLimit,
    setCatalogPage,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    search,
    setSearch,
    sortOrder,
    setSortOrder,
    debouncedSearch,
    activePriceFilter,
  };
}
