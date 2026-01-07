import axios from "axios";
import type { Todo, TodoListResponse, CreateTodoRequest, UpdateTodoRequest } from "../types/todo";

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const todoApi = {
  getTodos: async (): Promise<TodoListResponse> => {
    const response = await api.get<TodoListResponse>("/todos");
    return response.data;
  },

  createTodo: async (data: CreateTodoRequest): Promise<Todo> => {
    const response = await api.post<Todo>("/todos", data);
    return response.data;
  },

  updateTodo: async (id: number, data: UpdateTodoRequest): Promise<Todo> => {
    const response = await api.patch<Todo>(`/todos/${id}`, data);
    return response.data;
  },

  deleteTodo: async (id: number): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },
};

