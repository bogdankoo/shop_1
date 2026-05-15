import { normalizeImageUrlInput } from "@/lib/normalizeImageUrl";
import { CREATE_PRODUCT } from "@/graphql/mutations/createProduct";
import { DELETE_PRODUCT } from "@/graphql/mutations/deleteProduct";
import { UPDATE_PRODUCT } from "@/graphql/mutations/updateProduct";
import {
  type AdminTab,
  type FormData,
  normalizeSizesForSave,
  sizeRowsFromProduct,
  emptyForm,
} from "@/types/editTypes";
import type { Product } from "@/types/productsTypes";
import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import toast from "react-hot-toast";

type UseAdminProductsOptions = {
  /** Обновить все списки товаров (каталог, админка, главная) после мутаций. */
  invalidateProductsLists: () => Promise<unknown>;
};

export function useAdminProducts({
  invalidateProductsLists,
}: UseAdminProductsOptions) {
  const [activeTab, setActiveTab] = useState<AdminTab>("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [deleteProduct] = useMutation(DELETE_PRODUCT);

  const [createProduct] = useMutation(CREATE_PRODUCT);

  const [updateProduct] = useMutation(UPDATE_PRODUCT);

  const handleEdit = (product: Product) => {
    const rows = sizeRowsFromProduct(product.sizes ?? []);
    setForm({
      title: product.title,
      price: String(product.price),
      image: product.image,
      description: product.description ?? "",
      material: product.material ?? "",
      category: product.category?.trim() ? product.category.trim() : "Обувь",
      inStock: product.inStock ?? true,
      gender: product.gender ?? "MALE",
      sizes: rows.length > 0 ? rows : [{ size: "", inStock: true }],
    });
    setEditingId(product.id.toString());
    setActiveTab("create");
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setActiveTab("list");
  };

  const handleSubmit = async () => {
    const sizes = normalizeSizesForSave(form.sizes);
    if (sizes.length === 0) {
      toast.error("Добавьте хотя бы один размер (EU)");
      return;
    }
    const input = {
      title: form.title,
      price: Number(form.price),
      image: normalizeImageUrlInput(form.image),
      description: form.description,
      material: form.material,
      category: form.category.trim() || "Обувь",
      inStock: form.inStock,
      gender: form.gender,
      sizes,
    };

    try {
      if (editingId) {
        await updateProduct({ variables: { id: editingId, input } });
        toast.success("Товар успешно обновлён");
      } else {
        await createProduct({ variables: { input } });
        toast.success("Товар успешно добавлен");
      }
      await invalidateProductsLists();
      setForm(emptyForm);
      setEditingId(null);
      setActiveTab("list");
    } catch {
      toast.error("Произошла ошибка. Попробуйте снова");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct({ variables: { id } });
      setDeleteConfirmId(null);
      toast.success("Товар удалён");
      await invalidateProductsLists();
    } catch {
      toast.error("Не удалось удалить товар");
    }
  };

  const handleNewProduct = () => {
    setForm(emptyForm);
    setEditingId(null);
    setActiveTab("create");
  };

  return {
    form,
    setForm,
    activeTab,
    setActiveTab,
    editingId,
    setEditingId,
    deleteConfirmId,
    setDeleteConfirmId,
    handleEdit,
    handleCancel,
    handleSubmit,
    handleNewProduct,
    handleDelete,
  };
}
