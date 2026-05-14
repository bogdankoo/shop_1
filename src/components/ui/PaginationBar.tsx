"use client";

type PaginationBarProps = {
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  className?: string;
};

/** Тексты и кнопки пагинации; при `totalCount === 0` диапазон не показываем. */
export default function PaginationBar({
  page,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
  className = "",
}: PaginationBarProps) {
  const safeTotalPages = Math.max(1, totalPages);
  const currentPage = Math.min(Math.max(1, page), safeTotalPages);
  const from = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const to = totalCount === 0 ? 0 : Math.min(currentPage * pageSize, totalCount);

  const rangeText =
    totalCount === 0
      ? "Нет записей"
      : `Показано ${from}–${to} из ${totalCount}`;

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${className}`}
    >
      <p className="text-sm text-gray-600">{rangeText}</p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          aria-label="Предыдущая страница"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
        >
          Назад
        </button>
        <span className="text-sm text-gray-600 tabular-nums px-1">
          {currentPage} / {safeTotalPages}
        </span>
        <button
          type="button"
          aria-label="Следующая страница"
          disabled={currentPage >= safeTotalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
        >
          Вперёд
        </button>
      </div>
    </div>
  );
}
