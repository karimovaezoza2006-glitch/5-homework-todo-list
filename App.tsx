
import React, { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { mockApi } from './services/mockApi';
import { TodoForm } from './components/TodoForm';
import { TodoItem } from './components/TodoItem';
import { ProgressBar } from './components/ProgressBar';
import { EditModal } from './components/EditModal';
import { Todo, UpdateTodoInput } from './types';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: Infinity,
    },
  },
});

const TodoApp: React.FC = () => {
  const queryClientInstance = useQueryClient();
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  // Queries
  const { data: todos = [], isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: mockApi.fetchTodos,
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: mockApi.createTodo,
    onSuccess: () => queryClientInstance.invalidateQueries({ queryKey: ['todos'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTodoInput }) => mockApi.updateTodo(id, input),
    onSuccess: () => queryClientInstance.invalidateQueries({ queryKey: ['todos'] }),
  });

  const toggleMutation = useMutation({
    mutationFn: mockApi.toggleTodo,
    onSuccess: () => queryClientInstance.invalidateQueries({ queryKey: ['todos'] }),
  });

  const deleteMutation = useMutation({
    mutationFn: mockApi.deleteTodo,
    onSuccess: () => queryClientInstance.invalidateQueries({ queryKey: ['todos'] }),
  });

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center space-x-2 mb-3">
             <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-lg shadow-indigo-200">
               <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
               </svg>
             </div>
             <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">ZenTask</h1>
          </div>
          <p className="text-slate-500 text-lg">Organize your workflow with aesthetic precision.</p>
        </header>

        {/* Progress Section */}
        <ProgressBar total={todos.length} completed={completedCount} />

        {/* Input Section */}
        <TodoForm onSubmit={createMutation.mutate} isLoading={createMutation.isPending} />

        {/* List Section */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="h-10 w-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 animate-pulse font-medium">Calibrating your tasks...</p>
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-slate-50 mb-4 text-slate-300">
                <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Clean Slate</h3>
              <p className="text-slate-400">Your todo list is currently empty. Start by adding a task above.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {todos.map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo}
                  onToggle={toggleMutation.mutate}
                  onDelete={deleteMutation.mutate}
                  onEdit={setEditingTodo}
                />
              ))}
            </div>
          )}
        </div>

        {/* Modals */}
        <EditModal 
          isOpen={!!editingTodo} 
          todo={editingTodo} 
          onClose={() => setEditingTodo(null)} 
          onSave={(id, input) => updateMutation.mutate({ id, input })}
        />

        {/* Footer info */}
        <footer className="mt-12 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} ZenTask Premium Interface. Built with focus.</p>
        </footer>
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <TodoApp />
  </QueryClientProvider>
);

export default App;
