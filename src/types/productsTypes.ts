export interface SizeStock {
  size: number;
  inStock: boolean;
}

/** Пол коллекции: мужские / женские позиции в каталоге */
export type ProductGender = "MALE" | "FEMALE";

export interface Product {
  id: string;
  image: string;
  title: string;
  price: number;
  description: string | null;
  material: string | null;
  category: string | null;
  inStock: boolean | null;
  gender: ProductGender;
  sizes: SizeStock[];
}

export interface ProductConnection {
  nodes: Product[];
  totalCount: number;
}

export interface ProductsData {
  products: ProductConnection;
}

export interface ProductData {
  product: Product | null;
}

export type CardProduct = Pick<
  Product,
  "id" | "title" | "price" | "image" | "inStock" | "sizes" | "gender"
>;
