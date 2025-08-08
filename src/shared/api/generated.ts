import { API_ENDPOINTS } from "../constants/endpoints";
import { createInstance } from "./api.instance";
import { TodoResponse, TodosResponse } from "./types";

export const getTodos = (limit: number, skip: number) => {
    return createInstance<TodosResponse>({
        url: API_ENDPOINTS.TODOS.GET(limit, skip),
        method: "get",
      });
}

export const getTodoById = (id: number) => {
    return createInstance<TodoResponse>({
        url: API_ENDPOINTS.TODOS.GET_BY_ID(id),
        method: "get",
      });
}

export const deleteTodo = (id: number) => {
    return createInstance<TodoResponse[]>({
        url: API_ENDPOINTS.TODOS.DELETE(id),
        method: "delete",
      });
}

export const createTodo = (todo: string) => {
    return createInstance<TodoResponse[]>({
        url: API_ENDPOINTS.TODOS.CREATE,
        method: "post",
        data: {
            todo
        }
      });
}

export const updateTodo = (id: number, todo: string) => {
    return createInstance<TodoResponse[]>({
        url: API_ENDPOINTS.TODOS.EDIT(id),
        method: "put",
        data: {
            todo
        }
    });
}
