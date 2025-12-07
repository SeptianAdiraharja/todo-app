import { useState, useEffect, useMemo, useCallback } from "react";
import type { Todo, TodoFilter } from "./types/todo";
import {
  getTodosFromStorage,
  saveTodosToStorage,
  generateId,
} from "./utils/storage";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import FilterTodos from "./components/FilterTodos";
import TodoStats from "./components/TodoStats";
import { Github } from "lucide-react";

/**
 * Komponen utama aplikasi
 * Mengelola semua state dan business logic
 */
function App() {
  // State management
  const [todos, setTodos] = useState<Todo[]>(() => getTodosFromStorage());
  const [filter, setFilter] = useState<TodoFilter>("all");

  // Save to localStorage setiap kali todos berubah
  useEffect(() => {
    saveTodosToStorage(todos);
  }, [todos]);

  /**
   * Memoized filtered todos untuk performance
   * Hanya re-compute ketika todos atau filter berubah
   */
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      switch (filter) {
        case "active":
          return !todo.completed;
        case "completed":
          return todo.completed;
        default:
          return true;
      }
    });
  }, [todos, filter]);

  /**
   * Calculate statistics
   */
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const remaining = total - completed;

    return { total, completed, remaining };
  }, [todos]);

  /**
   * Handler untuk menambahkan todo baru
   * useCallback untuk mencegah re-render tidak perlu
   */
  const handleAddTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: new Date(),
    };

    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  /**
   * Handler untuk toggle todo completion
   */
  const handleToggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  /**
   * Handler untuk menghapus todo
   */
  const handleDeleteTodo = useCallback((id: string) => {
    // Confirmation sebelum delete (optional)
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    }
  }, []);

  /**
   * Handler untuk mengedit todo text
   */
  const handleEditTodo = useCallback((id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  }, []);

  /**
   * Handler untuk clear semua completed todos
   */
  const handleClearCompleted = useCallback(() => {
    if (window.confirm("Clear all completed todos?")) {
      setTodos((prev) => prev.filter((todo) => !todo.completed));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            📝 Todo Master
          </h1>
          <p className="text-gray-600">
            A simple yet powerful todo app built with React + TypeScript
          </p>
        </header>

        {/* Main content */}
        <main className="space-y-8">
          {/* Add todo section */}
          <section aria-label="Add new todo">
            <AddTodo onAdd={handleAddTodo} />
          </section>

          {/* Stats section */}
          <section aria-label="Todo statistics">
            <TodoStats
              total={stats.total}
              completed={stats.completed}
              remaining={stats.remaining}
            />
          </section>

          {/* Controls section */}
          <section aria-label="Todo controls">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Your Todos ({filteredTodos.length})
                </h2>
                <p className="text-sm text-gray-500">Filtered by: {filter}</p>
              </div>

              {stats.completed > 0 && (
                <button
                  onClick={handleClearCompleted}
                  className="px-4 py-2 text-sm text-red-600
                           hover:bg-red-50 rounded-lg
                           transition-colors flex items-center gap-2"
                >
                  <span>Clear Completed</span>
                  <span
                    className="bg-red-100 text-red-600
                                 px-2 py-1 rounded text-xs"
                  >
                    {stats.completed}
                  </span>
                </button>
              )}
            </div>

            <FilterTodos currentFilter={filter} onFilterChange={setFilter} />
          </section>

          {/* Todo list section */}
          <section aria-label="Todo items list">
            <TodoList
              todos={filteredTodos}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              onEdit={handleEditTodo}
            />
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center">
          <div className="flex justify-center mb-4">
            <a
              href="https://github.com/SeptianAdiraharja/todots"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2
                      text-gray-600 hover:text-gray-900
                      hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Github size={18} />
              View on GitHub
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            Built with ❤️ using React, TypeScript & Tailwind CSS
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Todos are saved in your browser's local storage
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
