import { useState } from "react";
import { Plus } from "lucide-react";
import type { AddTodoProps } from "../types/todo";

/**
 * Komponen untuk menambahkan todo baru
 * Fitur: Input dengan validation, enter untuk submit
 */
const AddTodo: React.FC<AddTodoProps> = ({ onAdd }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  /**
   * Handle submit todo baru
   * Validasi: input tidak boleh kosong
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = input.trim();

    if (!trimmedText) {
      setError("Todo text cannot be empty");
      return;
    }

    if (trimmedText.length > 100) {
      setError("Todo text must be less than 100 characters");
      return;
    }

    onAdd(trimmedText);
    setInput("");
    setError("");
  };

  /**
   * Handle input change
   * Clear error saat user mulai mengetik
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (error) setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Apa yang harus diselesaikan?"
          className={`
            flex-1 px-4 py-3
            border rounded-lg
            focus:outline-none focus:ring-2
            focus:border-blue-300 focus:ring-blue-200
            transition-all
            ${error ? "border-red-300" : "border-gray-300"}
          `}
          aria-label="Add new todo"
          aria-invalid={!!error}
          aria-describedby={error ? "todo-error" : undefined}
        />

        <button
          type="submit"
          className="
            px-6 py-3
            bg-blue-600 text-white
            rounded-lg font-medium
            hover:bg-blue-700
            active:bg-blue-800
            transition-colors
            flex items-center gap-2
          "
          aria-label="Add todo"
        >
          <Plus size={20} />
          Add
        </button>
      </div>

      {/* Error message */}
      {error && (
        <p id="todo-error" className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      {/* Helper text */}
      <p className="mt-2 text-sm text-gray-500">
        Tekan Enter Untuk Menamabahkan atau Menyimpan
      </p>
    </form>
  );
};

export default AddTodo;
