export type FormData = {
  title: string;
  price: string;
  image: string;
  description: string;
  material: string;
  inStock: boolean;
};

export const emptyForm: FormData = {
  title: "",
  price: "",
  image: "",
  description: "",
  material: "",
  inStock: true,
};

export type EditableProduct = {
  id: string;
  title: string;
  price: number;
  image: string;
  inStock: boolean | null;
  description?: string | null;
  material?: string | null;
};

export type AdminTab = "list" | "create";
