"use client";

import CreateProductForm from "@/components/forms/CreateProductForm";
import AdminTabs from "@/components/tabs/AdminTabs";
import PaginationBar from "@/components/ui/PaginationBar";
import {
  PRODUCTS_QUERY_ROOT,
  fetchProductsList,
  productsListQueryKey,
} from "@/graphql/fetchProductsList";
import {
  type GetProductsVariables,
  PRODUCTS_PAGE_SIZE,
} from "@/graphql/queries/getProducts";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";

export default function AdminPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const skipScrollOnMount = useRef(true);

  /** Прокрутка наверх при смене страницы списка (не при первом открытии панели). */
  useEffect(() => {
    if (skipScrollOnMount.current) {
      skipScrollOnMount.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [page]);

  const variables = useMemo<GetProductsVariables>(
    () => ({
      offset: (page - 1) * PRODUCTS_PAGE_SIZE,
      limit: PRODUCTS_PAGE_SIZE,
      gender: null,
      search: null,
      minPrice: null,
      maxPrice: null,
      sort: null,
      category: null,
      sizeEu: null,
    }),
    [page],
  );

  const { data, isPending: loading, error } = useQuery({
    queryKey: productsListQueryKey(variables),
    queryFn: () => fetchProductsList(variables),
  });

  const nodes = data?.products?.nodes ?? [];
  const totalCount = data?.products?.totalCount ?? 0;
  const totalPages =
    totalCount === 0 ? 1 : Math.ceil(totalCount / PRODUCTS_PAGE_SIZE);

  const queryError =
    error instanceof Error
      ? error
      : error
        ? new Error(String(error))
        : null;

  /**
   * Без промежутка «нет данных»: при активном запросе `isPending` не даём ошибочного поджатия страницы.
   */
  useEffect(() => {
    if (loading) return;
    if (page <= totalPages) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- align page index with totalCount after list shrinks
    setPage(totalPages);
  }, [loading, page, totalPages]);

  const {
    form,
    setForm,
    activeTab,
    editingId,
    deleteConfirmId,
    setDeleteConfirmId,
    handleEdit,
    handleCancel,
    handleSubmit,
    handleNewProduct,
    handleDelete,
  } = useAdminProducts({
    invalidateProductsLists: () =>
      queryClient.invalidateQueries({ queryKey: [...PRODUCTS_QUERY_ROOT] }),
  });

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Панель администратора
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">Управление товарами</p>
          </div>
          <button
            onClick={handleNewProduct}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
          >
            <span className="text-lg leading-none">+</span>
            Добавить товар
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={handleCancel}
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              activeTab === "list"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Список товаров
            <span className="ml-2 bg-gray-200 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">
              {totalCount}
            </span>
          </button>
          <button
            onClick={handleNewProduct}
            className={`px-4 py-2 rounded-md text-sm font-medium transition ${
              activeTab === "create"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {editingId ? "Редактировать" : "Создать товар"}
          </button>
        </div>

        {/* LIST TAB */}

        <AdminTabs
          activeTab={activeTab}
          loading={loading}
          error={queryError}
          products={nodes}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          deleteConfirmId={deleteConfirmId}
          setDeleteConfirmId={setDeleteConfirmId}
        />

        {activeTab === "list" && totalCount > 0 ? (
          <div className="mt-4">
            <PaginationBar
              page={page}
              totalPages={totalPages}
              totalCount={totalCount}
              pageSize={PRODUCTS_PAGE_SIZE}
              onPageChange={setPage}
            />
          </div>
        ) : null}

        {/* CREATE / EDIT TAB */}
        <CreateProductForm
          activeTab={activeTab}
          editingId={editingId}
          form={form}
          setForm={setForm}
          handleCancel={handleCancel}
          handleSubmit={handleSubmit}
        />
      </div>
    </main>
  );
}
