export type TodoStatus = "planned" | "in_progress" | "done";

export interface Todo {
  id: number;
  title: string;
  status: TodoStatus;
  created_at: string;
}

export interface TodoListResponse {
  todos: Todo[];
}

export interface CreateTodoRequest {
  title: string;
}

export interface UpdateTodoRequest {
  status: TodoStatus;
}

