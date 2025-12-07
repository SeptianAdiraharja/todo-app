import { useState, useRef, useEffect } from 'react';
import type { TodoItemProps } from '../types/todo';
import { Check, Trash2, Edit2, Save, X } from 'lucide-react';

/**
 * Komponen untuk menampilkan satu todo item
 * Fitur: Toggle completion, edit inline, delete
 */
const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
  onEdit
}) => {
  // State untuk mode edit
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus ke input saat masuk mode edit
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  /**
   * Handle save edit
   * Validasi: text tidak boleh kosong
   */
  const handleSaveEdit = () => {
    const trimmedText = editText.trim();
    if (trimmedText && trimmedText !== todo.text) {
      onEdit(todo.id, trimmedText);
    }
    setIsEditing(false);
  };

  /**
   * Handle cancel edit
   * Reset ke text semula
   */
  const handleCancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  /**
   * Handle key press di input edit
   * Enter: save, Escape: cancel
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <div className={`
      flex items-center justify-between p-4
      border-b border-gray-200
      transition-all duration-200
      hover:bg-gray-50
      ${todo.completed ? 'opacity-75' : 'opacity-100'}
    `}>
      {/* Left section: Checkbox dan text */}
      <div className="flex items-center flex-1">
        {/* Checkbox untuk toggle completion */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`
            flex items-center justify-center
            w-6 h-6 rounded-full border-2
            mr-3 transition-all
            ${todo.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-400'
            }
          `}
          aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {todo.completed && <Check size={14} />}
        </button>

        {/* Todo text atau input edit */}
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-2 py-1 border border-blue-300 rounded"
            aria-label="Edit todo text"
          />
        ) : (
          <span
            className={`
              flex-1 cursor-pointer
              ${todo.completed
                ? 'line-through text-gray-500'
                : 'text-gray-800'
              }
            `}
            onClick={() => setIsEditing(true)}
            title="Click to edit"
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Right section: Action buttons */}
      <div className="flex items-center space-x-2 ml-4">
        {isEditing ? (
          <>
            {/* Save button */}
            <button
              onClick={handleSaveEdit}
              className="p-2 text-green-600 hover:bg-green-50 rounded"
              aria-label="Save changes"
            >
              <Save size={18} />
            </button>
            {/* Cancel button */}
            <button
              onClick={handleCancelEdit}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded"
              aria-label="Cancel edit"
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            {/* Edit button */}
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded"
              aria-label="Edit todo"
            >
              <Edit2 size={18} />
            </button>
            {/* Delete button */}
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded"
              aria-label="Delete todo"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;