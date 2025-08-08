export interface TodosResponse {
    todos: TodoResponse[];
    total: number;
    skip: number;
    limit: number;
}

export interface TodoResponse {
    id: number;
    todo: string;
    completed: boolean;
    userId: number
}