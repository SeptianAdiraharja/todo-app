/**
 * Utility functions untuk handle localStorage
 * Best Practice: Pisahkan logic localStorage dari komponen
 */

import type { Todo } from '../types/todo'; // Import tipe Todo

const STORAGE_KEY = 'todos_app_data';

/**
 * Interface untuk data Todo yang disimpan di localStorage
 * createdAt disimpan sebagai string karena Date tidak bisa langsung di-parse oleh JSON
 */
interface StoredTodo extends Omit<Todo, 'createdAt'> {
  createdAt: string; // Disimpan sebagai string ISO
}

/**
 * Menyimpan todos ke localStorage
 * @param todos - Array of Todo untuk disimpan
 */
export const saveTodosToStorage = (todos: Todo[]): void => {
  try {
    // Konversi Date objects ke string untuk penyimpanan
    const todosForStorage: StoredTodo[] = todos.map(todo => ({
      ...todo,
      createdAt: todo.createdAt.toISOString() // Konversi Date ke string
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(todosForStorage));
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
  }
};

/**
 * Mengambil todos dari localStorage
 * @returns Array of Todo atau array kosong jika tidak ada data
 */
export const getTodosFromStorage = (): Todo[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed: StoredTodo[] = JSON.parse(stored);

      // Konversi string tanggal kembali ke Date object
      return parsed.map(todo => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
    }
  } catch (error) {
    console.error('Error loading todos from localStorage:', error);
  }
  return [];
};

/**
 * Helper function untuk generate unique ID
 * @returns Unique string ID
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};