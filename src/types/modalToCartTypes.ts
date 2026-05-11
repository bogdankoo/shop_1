export type ModalProductLine = {
  id: string;
  title: string;
  price: number;
  image: string;
  sizes: { size: number; inStock: boolean }[];
};

export type AddToCartModalProps = {
  open: boolean;
  onCloseAction: () => void;
  product: ModalProductLine;
};
