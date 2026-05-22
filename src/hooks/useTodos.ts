import { useState, useEffect } from 'react';
import type { Todo, FilterType, Priority } from '@/types';

const STORAGE_KEY = 'vite-todo-app-todos';

function loadFromStorage(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Todo[];
  } catch {
    return [];
  }
}

function saveToStorage(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadFromStorage);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    saveToStorage(todos);
  }, [todos]);

  function addTodo(text: string, priority: Priority): void {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id: string): void {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTodo(id: string): void {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function editTodo(id: string, newText: string): void {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
    );
  }

  function clearCompleted(): void {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  function reorderTodos(from: number, to: number): void {
    setTodos((prev) => {
      const filtered = getFiltered(prev);
      const item = filtered[from];
      const newFiltered = [...filtered];
      newFiltered.splice(from, 1);
      newFiltered.splice(to, 0, item);
      // Rebuild full list: replace filtered items in order
      const unfiltered = prev.filter((t) => !filtered.includes(t));
      return [...newFiltered, ...unfiltered];
    });
  }

  function getFiltered(list: Todo[]): Todo[] {
    switch (filter) {
      case 'active':
        return list.filter((t) => !t.completed);
      case 'completed':
        return list.filter((t) => t.completed);
      default:
        return list;
    }
  }

  const filteredTodos = getFiltered(todos);
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return {
    todos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    reorderTodos,
    activeCount,
    completedCount,
  };
}
