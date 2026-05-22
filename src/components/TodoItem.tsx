import { useState, useRef } from 'react';
import clsx from 'clsx';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
};

const PRIORITY_STYLES: Record<string, string> = {
  low: 'bg-emerald-50 border-l-4 border-emerald-300',
  medium: 'bg-amber-50 border-l-4 border-amber-300',
  high: 'bg-rose-50 border-l-4 border-rose-300',
};

const PRIORITY_BADGE: Record<string, string> = {
  low: 'bg-emerald-100 text-emerald-600',
  medium: 'bg-amber-100 text-amber-600',
  high: 'bg-rose-100 text-rose-600',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  function startEdit() {
    setEditText(todo.text);
    setEditing(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  function confirmEdit() {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    }
    setEditing(false);
  }

  function cancelEdit() {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') confirmEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 rounded-xl px-4 py-3 shadow-sm transition-all',
        todo.completed ? 'bg-gray-50 border-l-4 border-gray-200 opacity-70' : PRIORITY_STYLES[todo.priority]
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
          todo.completed
            ? 'bg-indigo-500 border-indigo-500 text-white'
            : 'border-gray-300 hover:border-indigo-400'
        )}
        aria-label="Toggle complete"
      >
        {todo.completed && <Check size={11} strokeWidth={3} />}
      </button>

      {/* Text / Edit input */}
      {editing ? (
        <input
          ref={inputRef}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-white border border-indigo-300 rounded-lg px-2 py-1 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      ) : (
        <span
          className={clsx(
            'flex-1 text-sm',
            todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
          )}
        >
          {todo.text}
        </span>
      )}

      {/* Priority badge (hidden when editing) */}
      {!editing && !todo.completed && (
        <span
          className={clsx(
            'hidden sm:inline text-xs font-medium px-2 py-0.5 rounded-full',
            PRIORITY_BADGE[todo.priority]
          )}
        >
          {todo.priority}
        </span>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1">
        {editing ? (
          <>
            <button
              onClick={confirmEdit}
              className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-100 transition-colors"
              aria-label="Confirm edit"
            >
              <Check size={14} />
            </button>
            <button
              onClick={cancelEdit}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors"
              aria-label="Cancel edit"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={startEdit}
              className="p-1.5 rounded-lg text-gray-300 hover:text-indigo-500 hover:bg-indigo-50 opacity-0 group-hover:opacity-100 transition-all"
              aria-label="Edit task"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg text-gray-300 hover:text-rose-500 hover:bg-rose-50 opacity-0 group-hover:opacity-100 transition-all"
              aria-label="Delete task"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
