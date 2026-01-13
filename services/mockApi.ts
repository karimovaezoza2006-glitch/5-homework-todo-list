
import { Todo, CreateTodoInput, UpdateTodoInput } from '../types';

const STORAGE_KEY = 'zentask_todos';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getStoredTodos = (): Todo[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const setStoredTodos = (todos: Todo[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

export const mockApi = {
  fetchTodos: async (): Promise<Todo[]> => {
    await delay(400); // Simulate network latency
    return getStoredTodos().sort((a, b) => b.createdAt - a.createdAt);
  },

  createTodo: async (input: CreateTodoInput): Promise<Todo> => {
    await delay(300);
    const todos = getStoredTodos();
    const newTodo: Todo = {
      ...input,
      id: Math.random().toString(36).substring(2, 9),
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setStoredTodos([newTodo, ...todos]);
    return newTodo;
  },

  updateTodo: async (id: string, input: UpdateTodoInput): Promise<Todo> => {
    await delay(300);
    const todos = getStoredTodos();
    const index = todos.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Todo not found');

    const updatedTodo: Todo = {
      ...todos[index],
      ...input,
      updatedAt: Date.now(),
    };
    todos[index] = updatedTodo;
    setStoredTodos([...todos]);
    return updatedTodo;
  },

  deleteTodo: async (id: string): Promise<void> => {
    await delay(300);
    const todos = getStoredTodos();
    setStoredTodos(todos.filter(t => t.id !== id));
  },

  toggleTodo: async (id: string): Promise<Todo> => {
    await delay(200);
    const todos = getStoredTodos();
    const index = todos.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Todo not found');

    todos[index].completed = !todos[index].completed;
    todos[index].updatedAt = Date.now();
    setStoredTodos([...todos]);
    return todos[index];
  }
};
