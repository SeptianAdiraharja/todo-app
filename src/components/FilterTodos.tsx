import type { TodoFilter } from "../types/todo";
import type { FilterTodosProps } from "../types/todo";

/**
 * Komponen untuk filter todo berdasarkan status
 * Best Practice: Gunakan button group untuk accessibility
 */
const FilterTodos: React.FC<FilterTodosProps> = ({
  currentFilter,
  onFilterChange,
}) => {
  const filters: { value: TodoFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <div className="flex space-x-2 mb-6" role="tablist">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`
            px-4 py-2 rounded-lg font-medium
            transition-colors
            ${
              currentFilter === filter.value
                ? "bg-blue-100 text-blue-700 border border-blue-300"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }
          `}
          role="tab"
          aria-selected={currentFilter === filter.value}
          aria-controls="todo-list"
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTodos;
