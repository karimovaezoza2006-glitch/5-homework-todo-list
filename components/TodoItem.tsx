
import React from 'react';
import { format } from 'date-fns';
import { Todo } from '../types';
import { Button } from './ui/Button';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const isEdited = todo.updatedAt > todo.createdAt;

  return (
    <div className={`group flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border p-4 transition-all duration-200 ${
      todo.completed 
        ? 'bg-slate-50/50 border-slate-200' 
        : 'bg-white border-slate-200 hover:border-indigo-200 hover:shadow-md'
    }`}>
      {/* Checkbox */}
      <div className="flex items-center h-full">
        <button
          onClick={() => onToggle(todo.id)}
          className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
            todo.completed 
              ? 'bg-indigo-600 border-indigo-600 text-white' 
              : 'border-slate-300 hover:border-indigo-400'
          }`}
        >
          {todo.completed && (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col">
          <h4 className={`text-base font-semibold transition-all truncate ${
            todo.completed ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}>
            {todo.title}
          </h4>
          {todo.description && (
            <p className={`mt-1 text-sm ${todo.completed ? 'text-slate-400' : 'text-slate-500'}`}>
              {todo.description}
            </p>
          )}
          
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-medium text-slate-400 uppercase tracking-tight">
            <span className="flex items-center gap-1">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Created: {format(todo.createdAt, 'MMM d, HH:mm')}
            </span>
            {isEdited && (
              <span className="flex items-center gap-1 text-indigo-400">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edited: {format(todo.updatedAt, 'HH:mm')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 w-full sm:w-auto justify-end sm:opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" onClick={() => onEdit(todo)} title="Edit">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onDelete(todo.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50" title="Delete">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </div>
    </div>
  );
};
