export interface SizeStock {
  size: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  image: string;
  title: string;
  price: number;
  description: string | null;
  material: string | null;
  inStock: boolean | null;
  sizes: SizeStock[];
}

export interface ProductsData {
  products: Product[];
}

export interface ProductData {
  product: Product | null;
}

export type CardProduct = Pick<
  Product,
  "id" | "title" | "price" | "image" | "inStock" | "sizes"
>;
