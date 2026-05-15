import {
  euShoePreset,
  type AdminTab,
  type FormData as ProductFormData,
} from "@/types/editTypes";
import { normalizeImageUrlInput } from "@/lib/normalizeImageUrl";
import Image from "next/image";

export default function CreateProductForm({
  activeTab,
  editingId,
  form,
  setForm,
  handleCancel,
  handleSubmit,
}: {
  activeTab: AdminTab;
  editingId: string | null;
  form: ProductFormData;
  setForm: (form: ProductFormData) => void;
  handleCancel: () => void;
  handleSubmit: () => void;
}) {
  return (
    <div>
      {activeTab === "create" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            {editingId ? "Редактирование товара" : "Новый товар"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Название */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Название <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Nike Air Max 270"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
              />
            </div>

            {/* Цена */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Цена ($) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  $
                </span>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="129.99"
                  className="w-full border border-gray-300 rounded-lg pl-7 pr-3 py-2 text-sm focus:outline-none focus:border-gray-500"
                />
              </div>
            </div>

            {/* Наличие */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Наличие
              </label>
              <div className="flex gap-3 mt-1">
                <button
                  onClick={() => setForm({ ...form, inStock: true })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border transition ${
                    form.inStock
                      ? "bg-green-50 border-green-400 text-green-700"
                      : "border-gray-300 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  В наличии
                </button>
                <button
                  onClick={() => setForm({ ...form, inStock: false })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border transition ${
                    !form.inStock
                      ? "bg-red-50 border-red-400 text-red-600"
                      : "border-gray-300 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  Нет в наличии
                </button>
              </div>
            </div>

            {/* Пол коллекции */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Пол каталога
              </label>
              <div className="flex gap-3 mt-1">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, gender: "MALE" })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border transition ${
                    form.gender === "MALE"
                      ? "bg-slate-900 border-slate-900 text-white"
                      : "border-gray-300 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  Мужская линия (EU 40–45)
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, gender: "FEMALE" })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border transition ${
                    form.gender === "FEMALE"
                      ? "bg-pink-600 border-pink-600 text-white"
                      : "border-gray-300 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  Женская линия (EU 36–41)
                </button>
              </div>
            </div>

            {/* Ссылка на картинку */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ссылка на картинку <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                onBlur={() => {
                  const n = normalizeImageUrlInput(form.image);
                  if (n !== form.image) setForm({ ...form, image: n });
                }}
                placeholder="https://images.unsplash.com/..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
              />
              {form.image && (
                <div className="relative mt-2 w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
                  <Image
                    src={form.image}
                    alt="preview"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            {/* Описание */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Описание
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Краткое описание товара..."
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-500 resize-none"
              />
            </div>

            {/* Материал */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Материал
              </label>
              <input
                type="text"
                value={form.material}
                onChange={(e) => setForm({ ...form, material: e.target.value })}
                placeholder="Верх из сетчатого текстиля и синтетических вставок"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
              />
            </div>

            {/* Категория (фильтр в каталоге) */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Категория для фильтра
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                placeholder="Обувь"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gray-500"
              />
              <p className="mt-1 text-xs text-gray-500">
                Совпадает с пунктами в боковой панели каталога (например «Обувь»).
              </p>
            </div>

            {/* Размеры EU */}
            <div className="md:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Размеры (EU)
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        sizes: [...form.sizes, { size: "", inStock: true }],
                      })
                    }
                    className="text-xs font-medium text-gray-700 border border-gray-300 rounded-lg px-2 py-1.5 hover:bg-gray-50 transition"
                  >
                    + Размер
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, sizes: euShoePreset() })
                    }
                    className="text-xs font-medium text-gray-600 underline-offset-2 hover:underline"
                  >
                    Подставить 40–45
                  </button>
                </div>
              </div>
              <div className="rounded-lg border border-gray-200 p-3 bg-gray-50/50 space-y-2">
                {form.sizes.length === 0 ? (
                  <p className="text-xs text-gray-500">
                    Нет строк размеров — нажми «+ Размер»
                  </p>
                ) : (
                  form.sizes.map((row, i) => (
                    <div
                      key={i}
                      className="flex flex-wrap items-center gap-2 sm:gap-3"
                    >
                      <input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        value={row.size}
                        onChange={(e) => {
                          const next = [...form.sizes];
                          next[i] = { ...next[i], size: e.target.value };
                          setForm({ ...form, sizes: next });
                        }}
                        placeholder="42"
                        className="w-24 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:border-gray-500"
                      />
                      <label className="flex items-center gap-1.5 text-sm text-gray-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={row.inStock}
                          onChange={(e) => {
                            const next = [...form.sizes];
                            next[i] = {
                              ...next[i],
                              inStock: e.target.checked,
                            };
                            setForm({ ...form, sizes: next });
                          }}
                          className="rounded border-gray-300"
                        />
                        в наличии
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            sizes: form.sizes.filter((_, j) => j !== i),
                          })
                        }
                        className="text-xs text-red-600 hover:text-red-700 sm:ml-auto"
                      >
                        Удалить
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={handleCancel}
              className="px-5 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Отмена
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-gray-800 transition"
            >
              {editingId ? "Сохранить изменения" : "Создать товар"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
