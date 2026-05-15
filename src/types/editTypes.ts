import type { ProductGender, SizeStock } from "@/types/productsTypes";

export type SizeRow = { size: string; inStock: boolean };

export type FormData = {
  title: string;
  price: string;
  image: string;
  description: string;
  material: string;
  category: string;
  inStock: boolean;
  gender: ProductGender;
  sizes: SizeRow[];
};

export function euShoePreset(): SizeRow[] {
  return [40, 41, 42, 43, 44, 45].map((n) => ({
    size: String(n),
    inStock: true,
  }));
}

export const emptyForm: FormData = {
  title: "",
  price: "",
  image: "",
  description: "",
  material: "",
  category: "Обувь",
  inStock: true,
  gender: "MALE",
  sizes: euShoePreset(),
};

export function normalizeSizesForSave(
  rows: SizeRow[],
): { size: number; inStock: boolean }[] {
  const map = new Map<number, boolean>();
  for (const row of rows) {
    const n = parseInt(row.size.trim(), 10);
    if (!Number.isNaN(n) && n > 0) {
      map.set(n, row.inStock);
    }
  }
  return [...map.entries()]
    .sort(([a], [b]) => a - b)
    .map(([size, inStock]) => ({ size, inStock }));
}

export function sizeRowsFromProduct(sizes: SizeStock[]): SizeRow[] {
  return sizes.map((s) => ({ size: String(s.size), inStock: s.inStock }));
}

export type EditableProduct = {
  id: string;
  title: string;
  price: number;
  image: string;
  inStock: boolean | null;
  gender: ProductGender;
  description?: string | null;
  material?: string | null;
  category?: string | null;
  sizes: SizeStock[];
};

export type AdminTab = "list" | "create";
