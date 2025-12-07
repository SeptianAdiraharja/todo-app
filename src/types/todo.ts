/**
 * Interface untuk representasi satu todo item
 * @property {string} id - Unique identifier untuk todo
 * @property {string} text - Konten dari todo
 * @property {boolean} completed - Status apakah todo sudah selesai
 * @property {Date} createdAt - Timestamp ketika todo dibuat
 */
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

/**
 * Type untuk filter status todo
 * - 'all': Menampilkan semua todo
 * - 'active': Hanya todo yang belum selesai
 * - 'completed': Hanya todo yang sudah selesai
 */
export type TodoFilter = "all" | "active" | "completed";

/**
 * Props untuk komponen TodoItem
 * @property {Todo} todo - Data todo yang akan ditampilkan
 * @property {(id: string) => void} onToggle - Function untuk toggle status completed
 * @property {(id: string) => void} onDelete - Function untuk menghapus todo
 * @property {(id: string, newText: string) => void} onEdit - Function untuk mengedit todo
 */
export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

/**
 * Props untuk komponen AddTodo
 * @property {(text: string) => void} onAdd - Function untuk menambahkan todo baru
 */
export interface AddTodoProps {
  onAdd: (text: string) => void;
}

/**
 * Props untuk komponen FilterTodos
 * @property {TodoFilter} currentFilter - Filter yang sedang aktif
 * @property {(filter: TodoFilter) => void} onFilterChange - Function untuk mengubah filter
 */
export interface FilterTodosProps {
  currentFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
}

/**
 * Props untuk komponen TodoStats
 * @property {number} total - Total semua todo
 * @property {number} completed - Jumlah todo yang sudah selesai
 * @property {number} remaining - Jumlah todo yang belum selesai
 */
export interface TodoStatsProps {
  total: number;
  completed: number;
  remaining: number;
}
