
export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export type CreateTodoInput = Omit<Todo, 'id' | 'createdAt' | 'updatedAt' | 'completed'>;
export type UpdateTodoInput = Partial<Pick<Todo, 'title' | 'description' | 'completed'>>;
