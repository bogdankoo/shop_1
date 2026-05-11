"use client";

import CreateProductForm from "@/components/forms/CreateProductForm";
import AdminTabs from "@/components/tabs/AdminTabs";
import { GET_PRODUCTS } from "@/graphql/queries/getProducts";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import type { ProductsData } from "@/types/productsTypes";
import { useQuery } from "@apollo/client/react";

export default function AdminPage() {
  const { data, loading, error } = useQuery<ProductsData>(GET_PRODUCTS, {
    fetchPolicy: "network-only",
  });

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
  } = useAdminProducts();

  const products = data?.products ?? [];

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
              {products.length}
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
          error={error ?? null}
          products={products}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          deleteConfirmId={deleteConfirmId}
          setDeleteConfirmId={setDeleteConfirmId}
        />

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
