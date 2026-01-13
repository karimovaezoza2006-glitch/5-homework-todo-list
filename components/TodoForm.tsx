
import React, { useState } from 'react';
import { Button } from './ui/Button';
import { CreateTodoInput } from '../types';

interface TodoFormProps {
  onSubmit: (input: CreateTodoInput) => void;
  isLoading: boolean;
}

export const TodoForm: React.FC<TodoFormProps> = ({ onSubmit, isLoading }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit({ title: title.trim() });
      setTitle('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-8">
      <div className="relative group">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Type your next task..."
          className="w-full rounded-2xl border-2 border-slate-200 bg-white py-4 pl-12 pr-28 text-lg font-medium shadow-sm transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 group-hover:border-slate-300"
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <Button 
            type="submit" 
            loading={isLoading} 
            disabled={!title.trim()}
            className="rounded-xl"
          >
            Add Task
          </Button>
        </div>
      </div>
    </form>
  );
};
